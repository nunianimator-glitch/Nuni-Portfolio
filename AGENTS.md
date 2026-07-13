# Project Rules

## Scope

- This repository contains the Nuni Portfolio website built with Astro.
- Keep changes inside `D:\Portfolio\Nuni-Portfolio`.
- Do not create another nested `Nuni-Portfolio` directory.
- Do not deploy or publish the website unless the user explicitly requests it.

## Tooling

- Use `npm.cmd` for every npm command on Windows because PowerShell blocks `npm.ps1`.
- Keep npm as the package manager and commit `package-lock.json`.
- Keep TypeScript in strict mode through `astro/tsconfigs/strict`.
- Do not add a framework, integration, or dependency unless it is needed for the requested feature.

## Development

- Keep Astro pages in `src/pages/` and reusable components in `src/components/` when needed.
- Prefer semantic HTML, accessible controls, responsive layouts, and simple maintainable CSS.
- Store public assets in `public/`.
- Never commit secrets or local `.env` files; document required variables in `.env.example`.

## Verification

- Run `npm.cmd run build` after code changes.
- Fix build errors before handing work back.
- Use `npm.cmd run dev` for local development and report the exact Local URL.
