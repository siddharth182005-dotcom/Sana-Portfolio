# Sana Bhatt — Personal Portfolio

A responsive cinematic portfolio for **Sana Bhatt — Intelligence in Motion**, built with React, Vite, Tailwind CSS, Framer Motion, Three.js, and Lucide React. The hero combines an interactive 3D molecular scene, animated introduction, a compact profile dashboard, and Sana's supplied portrait.

## Requirements
- Node.js 18+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```

## Resume
Until the actual resume PDF is supplied, the portfolio uses a “Request resume” action that opens an email addressed to Sana.
To enable direct PDF download later, add the verified resume at `public/Sana-Bhatt-Resume.pdf` and update the hero button in `src/App.jsx`.

## Enable genuine contact-form delivery
The form uses Formspree's hosted submission endpoint. It does not fake a success state.
1. Create a form at https://formspree.io.
2. Copy its endpoint (for example `https://formspree.io/f/xxxxxxxx`).
3. Create `.env` from `.env.example`.
4. Set `VITE_FORMSPREE_ENDPOINT` to your endpoint.
5. Restart the dev server and test with a real submission.

Without this setting, the form clearly explains that delivery is not configured and provides the email address as an alternative.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Add `VITE_FORMSPREE_ENDPOINT` under Project Settings → Environment Variables.
7. Ensure `public/Sana-Bhatt-Resume.pdf` is committed, then deploy.

## Content and verification notes
- Portfolio content is based on the supplied portfolio brief. Confirm every metric, certification title, internship date, and profile URL against the latest resume/profile before publishing.
- No live demo buttons are shown because no verified demo URLs were supplied.
- The hero scene uses an interactive Three.js planet with CSS effects and the supplied portrait; it does not depend on third-party stock imagery.
- Test the mobile menu, section anchors, social links, project repository links, resume download, and a real contact-form submission after configuration.
