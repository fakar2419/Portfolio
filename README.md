# Fakar Uddin — Portfolio

A responsive React + TypeScript portfolio built with Vite, Framer Motion, and Lucide icons. The design is dark-first with a persistent light/dark toggle, accessible navigation, project detail dialogs, and print-ready resume download.

## Live site

https://fakar2419.github.io/Portfolio/

The GitHub Actions workflow deploys the site on pushes to `main`. For the first deployment, set **Repository Settings → Pages → Build and deployment → Source** to **GitHub Actions**.

## Run locally

1. Install Node.js 20+ and npm.
2. Install dependencies with `npm install`.
3. Copy `.env.example` to `.env.local`. To enable direct form submission, create a Formspree form and set `VITE_FORMSPREE_ENDPOINT` to its endpoint. Optionally set `VITE_CONTACT_EMAIL` for the email-app fallback and visible contact link.
4. Start the development server with `npm run dev`.
5. Create a production build with `npm run build`; preview it with `npm run preview`.

When a Formspree endpoint is configured, the form posts the message and reports success only after the service returns an OK response. Without that endpoint, a configured email address enables a `mailto:` handoff; the visitor must send the prepared email in their own email app. If neither is configured, the form explains that delivery is unavailable. No success is shown for an unconfigured or failed submission.

## Personalize before publishing

- The supplied email and phone are displayed on the site and resume; update them in `src/data/portfolio.ts` and `public/fakar-uddin-resume.html` if they change.
- Replace internship date placeholders in `src/data/portfolio.ts`.
- Add verified repository/demo URLs and credentials in `src/data/portfolio.ts` only when available.
- Update the academic period or any portfolio details if needed.
- The resume button downloads an editable HTML resume; open it and use **Print / Save as PDF** to produce a PDF.

All project details, skills, internship descriptions, and education details are based on the provided information. No repository metrics, certifications, or awards are fabricated.
