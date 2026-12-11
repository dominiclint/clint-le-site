# Clint-Le-Site — Multi-page Next.js Portfolio

Next.js 14 (App Router), React, TypeScript, Three.js (3D hero) and Lucide icons.

## Run locally
1. `npm install`
2. `npm run dev` then open http://localhost:3000
3. `npm run build && npm start` for the production build

## Pages
- `/` Home: 3D hero, featured work, services, principles, process
- `/work` and `/work/[slug]`: project index and full case studies (nova, morrow, form)
- `/services`: six detailed services, packages, FAQ
- `/process`: four-step process with illustrations
- `/about`, `/contact` (form sends via WhatsApp or email)

## Edit your content
- `lib/site.ts`: WhatsApp number (replace 2340000000000), email, social links
- `lib/data.ts`: projects, services, packages (prices say "Quote on request"; add yours), process, FAQ
- `components/Illustrations.tsx`: SVG illustrations
- `components/Hero3D.tsx`: the 3D shape (colours, speed, geometry)
- `app/globals.css`: all styling

Fonts are self-hosted via Fontsource: Bricolage Grotesque (headings), Instrument Serif (italic accents), Space Grotesk (body), DM Mono.

Keep concept work labelled as concept until you have real client projects.
