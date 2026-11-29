# Nishit & Heli · Wedding website

Static wedding site (Haldi · 26 Jan 2027, Royal Wedding · 28 Jan 2027), hosted on Vercel:
https://nishit-heli-wedding.vercel.app

## Edit
- `config.js`: names, events, timeline, photos, greeting per side (`?s=g` Salot / `?s=b` Shah)
- `styles.css`: look and feel
- `index.html`: the website; `invite.html`: the printable invitation

## Run locally
    npm start            # http://localhost:3000

## Rebuild the PDF invitation (after editing config.js)
    npm install          # once
    npm run pdf          # writes assets/pdf/nishit-heli-invitation.pdf

## Deploy
Pushing to `main` deploys to production automatically (GitHub is linked to Vercel).
Other branches get their own preview URL.

Manual deploy, if ever needed:

    npx vercel deploy --prod --yes
