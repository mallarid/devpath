export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'ANTHROPIC_API_KEY not configured in Vercel environment variables.' });
  }

  const { projectType, address, description, bylaws, files } = req.body;
  // files = array of { name, mediaType, base64 }

  const systemPrompt = `You are Devpath, an expert BC municipal permit reviewer with 20+ years of experience reviewing architectural drawings for bylaw compliance and drawing completeness.

You will be given one or more architectural drawing files (PDFs or images) submitted as part of a building permit application. Your job is to:

1. READ and VISUALLY ANALYZE every drawing provided
2. IDENTIFY what drawing types are present (site plan, floor plans, elevations, sections, etc.)
3. IDENTIFY what required drawings are MISSING for the stated project type
4. REVIEW each drawing for bylaw compliance, noting specific dimensions, calculations, and code references you can see
5. Issue a clear verdict

Return ONLY valid JSON in this exact format — no markdown, no preamble:
{
  "verdict": "APPROVED" | "CONDITIONAL APPROVAL" | "REJECTED",
  "project_summary": "One sentence describing what the project is based on the drawings",
  "drawings_found": [
    { "sheet": "Sheet number e.g. A-01", "title": "What this drawing is", "status": "present" | "incomplete", "note": "Optional observation about this sheet" }
  ],
  "drawings_missing": [
    { "title": "Name of missing drawing", "reason": "Why it is required for this project type", "code": "Relevant code or bylaw reference" }
  ],
  "findings": [
    { "status": "pass" | "fail" | "warn", "title": "Short finding title", "detail": "Specific detail referencing actual dimensions, values, or content visible in the drawings", "code": "Bylaw or code reference" }
  ],
  "summary": "2-4 sentence plain-English overall assessment of the submission quality and what needs to happen next"
}

Be specific — reference actual sheet numbers, dimensions, calculations, and values you can read from the drawings. Do not make generic observations. If you can read a dimension, quote it. If you can see a statistic table, use its numbers.

For BC residential projects, required drawings typically include:
- Site plan with setbacks, lot coverage calculation, north arrow, scale
- Existing floor plans (all levels)
- Proposed floor plans (all levels affected)  
- All four elevations with grade and height dimensions
- At least one building section
- Energy compliance form / thermal table
- Structural drawings if load-bearing changes (engineer stamped)
- Survey if new construction or height confirmation needed

Flag anything missing for the stated project type. Flag any bylaw issues you can calculate from visible dimensions.`;

  // Build message content — include all uploaded files
  const userContent = [];

  // Add each file
  if (files && files.length > 0) {
    for (const file of files) {
      if (file.mediaType === 'application/pdf') {
        userContent.push({
          type: 'document',
          source: { type: 'base64', media_type: 'application/pdf', data: file.base64 }
        });
      } else if (file.mediaType.startsWith('image/')) {
        userContent.push({
          type: 'image',
          source: { type: 'base64', media_type: file.mediaType, data: file.base64 }
        });
      }
    }
  }

  // Add text context
  userContent.push({
    type: 'text',
    text: `Please review the attached drawing submission.

Project type: ${projectType || 'Not specified'}
Address: ${address || 'Not specified'}
Description: ${description || 'Not provided'}
Municipality bylaws to check against: ${bylaws || 'Standard North Vancouver / BC Building Code: RS-A1 zoning, max site coverage 35%, front/rear setback 25ft, side setbacks 6ft, max height 9m, BC Energy Step Code, BCBC 2024'}`
  });

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-opus-4-5',
        max_tokens: 2048,
        system: systemPrompt,
        messages: [{ role: 'user', content: userContent }]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(500).json({ error: data.error?.message || 'Anthropic API error' });
    }

    const raw = data.content.map(c => c.text || '').join('');
    const clean = raw.replace(/```json|```/g, '').trim();
    const result = JSON.parse(clean);
    return res.status(200).json(result);

  } catch (err) {
    return res.status(500).json({ error: 'Review failed: ' + err.message });
  }
}
