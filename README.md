# Portfolio

Astro site for aggelos-platikostas.gr.

- `npm install`, then `npm run dev` to work locally or `npm run build` to build into `dist/`.
- Home page text, contact details and project cards: `src/data/home.ts`
- Project pages: `src/pages/`
- Images: `src/assets/images/`
- Interactive demos on `/reminders` and `/test-ai-agent`: `src/demos/`
- Hosting: Cloudflare Workers, set up in `wrangler.jsonc`. Build with `npm run build`, deploy with `npx wrangler deploy`.
