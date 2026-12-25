# Rashid Mega Mart

Mobile-first grocery ordering platform serving Ghoghar, Rewa, Madhya Pradesh.

## Tech Stack
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- GSAP
- Lenis
- Lucide React

## Getting Started
```bash
npm install
npm run dev
```

Open http://localhost:3000

## Commands
| Command | Purpose |
|---|---|
| npm run dev | Development server |
| npm run build | Production build |
| npm run start | Production server |
| npm run lint | ESLint |

## Project Structure
- src/app/(store): Store pages
- src/app/admin: Admin pages
- src/components/home: Homepage sections
- src/components/layout: Navbar, footer and loader
- src/components/kits: Kit components
- src/components/providers: Existing providers
- src/context: Shared state
- src/data: Application data
- public: Static assets
- docs: Project documentation and references

## Important
- Preserve existing public assets.
- Check imports before moving components.
- Do not initialize a second Lenis instance.
- Keep environment secrets in .env.local.
- Run npm run build after code changes.
