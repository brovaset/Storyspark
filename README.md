# ✨ StorySpark

Nonprofits have amazing stories but no time to tell them. StorySpark turns one sentence into ready-to-post updates for Instagram, Facebook, and LinkedIn, each with a real donate link from Every.org.

Built at the Season of Giving Mini Hackathon (Dec 16, 2026).

## Run it locally

```bash
npm install
cp .env.example .env   # then add your keys
npm run dev
```
Open http://localhost:3001

## Who owns what

| Person | Files |
|---|---|
| 1. Backend + AI | `app.js` (`/api/generate`) |
| 2. Frontend | `public/index.html`, `public/script.js` |
| 3. Every.org + prompt | `app.js` (`/api/lookup`), `prompt.js` |
| 4. Lead, styling, deploy | `public/style.css`, Vercel |

## Deploy

Import the repo on Vercel and add `ANTHROPIC_API_KEY` and `EVERY_ORG_KEY` as environment variables.
