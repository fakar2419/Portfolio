# Portfolio workspace guidance

- This is a React + TypeScript + Vite portfolio. Keep reusable content in `src/data/portfolio.ts` and interface styling in `src/App.css` and `src/index.css`.
- Use the existing Lucide React icons and Framer Motion dependencies where they improve clarity or interaction; keep motion lightweight and honor reduced-motion preferences.
- Never invent profile facts, project URLs, metrics, credentials, awards, or experience dates. Preserve editable placeholders until verified details are supplied.
- The contact form can POST to an explicitly configured `VITE_FORMSPREE_ENDPOINT`; show success only after an OK response. The optional `VITE_CONTACT_EMAIL` fallback opens a mail app and is not server delivery.
- Keep navigation keyboard-accessible, responsive, and consistent with the dark/light CSS custom properties.
- Validate changes with `npm run build` and `npm run lint` when tooling allows.
