export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { projectType, description, bylaws, drawings, uploadedDrawings } = req.body;

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'API key not configured' });
  }

  // Build drawing completeness context
  const drawingStatus = drawings.map(d => {
    const uploaded = uploadedDrawings.includes(d.id);
    return `${d.name} (${d.req}): ${uploaded ? 'PROVIDED' : 'MISSING'}`;
  }).join('\n');

  const systemPrompt = `You are PermitAI, an expert BC municipal permit reviewer. You are reviewing a drawing submission for completeness and bylaw compliance.

Return ONLY valid JSON in this exact format:
{
  "verdict": "APPROVED" | "CONDITIONAL APPROVAL" | "REJECTED",
  "completeness_score": number between 0-100,
  "summary": "2-3 sentence plain-English assessment",
  "missing_drawings": ["list of missing required drawing names"],
  "findings": [
    {
      "status": "pass" | "fail" | "warn",
      "title": "Short finding title",
      "detail": "Specific compliance detail",
      "code": "Bylaw or code reference"
    }
  ]
}

Be specific and realistic. Generate 4-7 compliance findings. If required drawings are missing, set verdict to REJECTED or CONDITIONAL APPROVAL and reflect this in findings.`;

  const userMessage = `Project type: ${projectType}
Description: ${description || 'Not provided'}
Bylaws to check: ${bylaws || 'BC Building Code, standard RS-1 residential zoning (North Vancouver): max site coverage 40%, rear setback 6m, side setback 1.2m, max height 9m, 2 parking stalls, min ceiling height 2.4m'}

Drawing submission status:
${drawingStatus}`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1024,
        system: systemPrompt,
        messages: [{ role: 'user', content: userMessage }]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(500).json({ error: data.error?.message || 'API error' });
    }

    const raw = data.content.map(c => c.text || '').join('');
    const clean = raw.replace(/```json|```/g, '').trim();
    const result = JSON.parse(clean);

    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({ error: 'Review failed: ' + err.message });
  }
}
