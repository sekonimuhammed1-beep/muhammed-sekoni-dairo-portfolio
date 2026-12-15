# Muhammed Sekoni-Dairo: Portfolio

React 18 + Vite 5, plain CSS, one Vercel serverless function for the contact form (Resend). No other dependencies.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173 (the contact form needs the API, see below)
npm run build     # production build into /dist
npm run preview   # serve the production build
```

To test the contact form locally, use the Vercel CLI (`npx vercel dev`) so `/api/contact` runs too.

## Edit content

Almost everything is in **`src/config/site.js`**: profile text, links, skills, projects, timeline, education, FAGGIN section, philosophy.

- Add a project: copy an object in `projects`. Leave `link`, `repo` empty until real URLs exist; the buttons then simply do not render.
- Add screenshots: put images in `public/screenshots/` and set `cover: "./screenshots/name.png"`.
- Add a timeline milestone: append to `journey` (verified dates only).
- Show the "Visit FAGGIN" button: set `founder.website`.
- Photo: `public/images/muhammed.jpg`. FAGGIN logo: `public/images/faggin-logo.jpg`.

## Contact form (Resend)

The browser posts to `/api/contact` (`api/contact.js`). The key stays on the server.

| Variable | Required | Notes |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | From resend.com > API Keys |
| `CONTACT_EMAIL` | yes | Where messages arrive: `sekonimuhammed1@gmail.com` |
| `CONTACT_FROM` | no | Default `Portfolio Contact <onboarding@resend.dev>`. Use your own domain once verified in Resend |
| `ALLOWED_ORIGINS` | no | Extra allowed origins, comma separated (custom domain) |
| `SITE_URL` | no | Override canonical/OG URL for a custom domain |

Set them in Vercel: Project > Settings > Environment Variables, then redeploy. See `.env.example`.

Note: with the default `onboarding@resend.dev` sender, Resend only delivers to the email address of your own Resend account. Sign up to Resend with `CONTACT_EMAIL`, or verify a domain.

Spam protection: hidden honeypot field, minimum fill time, per-IP rate limit, origin check, server-side validation.

## Deploy

Push to GitHub; Vercel builds automatically (`vercel.json`). Confirm the build passes on a preview deployment before promoting.
