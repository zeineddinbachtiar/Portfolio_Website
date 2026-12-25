# Known Issues

## P2

- ESLint reports nine `@next/next/no-img-element` warnings. Images remain intentionally rendered as plain elements for existing editorial layouts and modal behavior.
- The build reports a Turbopack/styled-jsx `styled-jsx/style.js` resolution warning even though the production build completes successfully.
- Vercel build/deployment logs require authenticated dashboard or CLI access; they were not inspectable in this environment.
- Lighthouse scores were not run because no Lighthouse tooling was available in the QA environment.
