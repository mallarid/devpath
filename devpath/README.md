# Devpath — Permit & Compliance Review

AI-powered drawing completeness check and bylaw compliance review for BC municipalities.

---

## Deploy to Vercel in 5 minutes

### Step 1 — Add your Anthropic API key to Vercel

1. Go to your project in the Vercel dashboard
2. Click **Settings → Environment Variables**
3. Add a new variable:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** your Anthropic API key (starts with `sk-ant-...`)
4. Click **Save**

### Step 2 — Deploy

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repository
4. Leave all settings as default — Vercel auto-detects the config
5. Click **Deploy**

Your app will be live at `https://your-project.vercel.app` in about 30 seconds.

### Step 3 — Custom domain (optional)

1. Buy `devpath.ca` from Namecheap (~$15/year)
2. In Vercel: **Settings → Domains → Add domain**
3. Follow the DNS instructions — live in minutes

---

## Project structure

```
devpath/
├── vercel.json          # Routing config
├── api/
│   └── review.js        # AI compliance review (serverless function)
└── public/
    ├── index.html       # Start page
    ├── submit.html      # Drawing upload + AI review
    ├── status.html      # Project status
    ├── css/
    │   └── main.css     # All styles
    └── js/
        └── drawings.js  # Drawing requirement templates
```

---

## How it works

1. **Applicant** selects project type and checks off uploaded drawings
2. **Drawing completeness check** flags any missing required drawings instantly
3. **AI compliance review** sends the drawing checklist + project description to Claude
4. **Results** show a verdict (Approved / Conditional / Rejected) with specific bylaw findings
5. **Reviewer** is notified of any missing drawings automatically

---

## Customising bylaws

In `api/review.js`, edit the default bylaw text in the `systemPrompt` to match your municipality's actual rules. For a full bylaw library, replace with a database lookup by municipality ID.

---

## Get your Anthropic API key

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up or log in
3. Click **API Keys → Create Key**
4. Copy the key and add it to Vercel as described above
