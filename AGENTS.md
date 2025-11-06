# Repository Guidelines

## Project Structure & Module Organization

```
/               Root (landing HTML for development)
├── index.html  Main page shell
├── src/        Source modules (ESM)
│   └── app.js  App entry (Twisty + cubejs)
├── dist/       Build output (bundled ESM)
├── offline/    Self‑contained offline bundle
│   ├── index.html
│   └── dist/app.js
└── package.json, node_modules
```

- Authoritative sources live in `src/` and `index.html`; `dist/` is generated.
- `offline/` is the distribution folder to share/use without network.

## Build, Test, and Development Commands

- Build: `npm run build`
  - Bundles `src/app.js` with esbuild to `dist/app.js`.
- Run (no server needed): open `offline/index.html` directly.
- Local server (optional): `python3 -m http.server 5500` then visit `http://localhost:5500/index.html`.

## Coding Style & Naming Conventions

- JavaScript: ES modules, 2‑space indentation, semicolons, single quotes or backticks for strings.
- Naming: `lowerCamelCase` for variables/functions, `PascalCase` for classes; files in `src/` use `kebab-case.js`.
- HTML/CSS: keep inline styles minimal; prefer utility CSS already present.
- Do not introduce CDN imports; use local modules and rebuild.

## Testing Guidelines

- No formal test suite yet. Perform manual smoke tests:
  - Open page, click “打乱/复位/求解/自动执行”，确认 3D 交互正常。
- If adding tests, prefer Playwright (E2E) or Vitest (unit) under `tests/`; name as `*.spec.ts`/`*.spec.js`.

## Commit & Pull Request Guidelines

- Commits: follow Conventional Commits where possible:
  - `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `build:`
- PRs should include:
  - Purpose and scope, linked issues, before/after notes, and a short video/GIF of interaction.
  - Build output updated (`npm run build`) if source changes affect `dist/` or `offline/`.

## Security & Configuration Tips

- Keep the app fully offline: avoid new network calls.
- Do not commit `node_modules/`; do commit `offline/` for easy distribution.
- Large dependencies: verify license and bundle size before adding.

## Agent‑Specific Notes

- Keep changes minimal and focused; prefer editing `src/app.js` and rebuilding.
- Do not rename existing public paths in `offline/` without updating references.
