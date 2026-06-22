# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Drifter Sidebar is a browser-only companion app for the solo tabletop games Drifter, Star Drifter,
and Adventurer. It replaces the physical reference sheet and provides a digital notepad for tracking
points of interest. See `docs/design.md` for full product requirements.

## Tech stack

- **Language:** TypeScript
- **Framework:** Vue.js
- **Package manager:** pnpm
- **Formatter:** Prettier (config in `.prettierrc`)
- No backend — browser-only, with local storage for persistence

## Commands

```bash
pnpm dev              # start dev server (Vite)
pnpm build            # type-check + production build
pnpm preview          # preview production build
pnpm test:unit        # run Vitest unit tests
pnpm lint             # oxlint + eslint (with --fix)
pnpm format           # prettier over src/
pnpm type-check       # vue-tsc only
```

## App architecture

Three vertically stacked sections (see `docs/design.md` for details):

1. **Event Generator** — sets player status (bounty/notoriety/aura shield), has a "roll" button,
   and displays the result (e.g. `E001`). Replaces the Event Table by doing the dice roll and
   cross-reference in code.

2. **Tables** — tabbed view of the remaining reference tables (combat, skill, treasure). These are
   read-only reference displays.

3. **Points of Interest** — five slots, each with name (free text), hex number (`02-34` format),
   and event number. Each slot has a clear button. State persisted to local storage.

## Dev server

Never start the dev server (`pnpm dev`) yourself — the user will always have one running already.
If you need to verify something in the browser, ask the user to check it.

## Code style

Prettier is enforced on save (VS Code config in `.vscode/settings.json`). Key settings: no
semicolons, single quotes, 2-space indent, 100-char line width, trailing commas everywhere.
