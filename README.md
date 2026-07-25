# liborcupal.cz

Personal website for Libor Cupal.

## Stack

- [TanStack Start](https://tanstack.com/start) (React)
- [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- Deploy: [Cloudflare Workers](https://developers.cloudflare.com/workers/) via Wrangler

## Quick start

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000

## Scripts

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Local dev server |
| `pnpm build` | Production build |
| `pnpm deploy` | Build + deploy to Cloudflare Workers |
| `pnpm check` | Biome lint/format check |

## Content

Edit `src/data/profile.ts` for name, headline, about, experience, and links.

## Agent / continue docs

- `AGENTS.md` — stack decisions + TanStack Intent map
- `docs/CONTINUE.md` — how to resume in a fresh Cursor chat

## Domain

Target domain: `liborcupal.cz` (Cloudflare DNS). Worker name: `liborcupal-cz`.
