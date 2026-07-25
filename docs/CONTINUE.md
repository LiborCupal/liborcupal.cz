# Continue this project (fresh context)

## Open

```text
C:\Users\Admin\Projects\liborcupal.cz
```

GitHub: create/push as `LiborCupal/liborcupal.cz` (public).

## First message to paste

> Continue the personal site at `C:\Users\Admin\Projects\liborcupal.cz`. Read `AGENTS.md` and `docs/CONTINUE.md`. Stack is TanStack Start + Cloudflare Workers + Tailwind + shadcn. Content lives in `src/data/profile.ts`. Do not look at any old website repos.

## Current status (as of scaffold)

- [x] TanStack Start + Cloudflare Workers scaffold
- [x] Tailwind v4 + shadcn/ui (`button`, `badge`, `separator`)
- [x] Placeholder homepage (LinkedIn scrape blocked by auth wall)
- [x] `AGENTS.md` + this continue doc + Cursor rules
- [ ] Real profile/CV content + photos
- [ ] `wrangler login` + first deploy
- [ ] Custom domain `liborcupal.cz` on the Worker
- [ ] Optional GitHub → Workers Builds CI

## Useful commands

```powershell
pnpm install
pnpm dev
pnpm build
pnpm deploy
pnpm dlx wrangler login
pnpm dlx wrangler whoami
```

## Content editing

1. Edit `src/data/profile.ts`
2. Drop images under `public/` (create folder if missing)
3. Keep hero simple: brand name + one line + CTAs

## Deploy + domain

1. `pnpm deploy` → get `*.workers.dev` URL
2. Cloudflare Dashboard → Workers → `liborcupal-cz` → Custom Domains → add `liborcupal.cz` and optionally `www`
3. Wait for nameserver propagation if still pending
