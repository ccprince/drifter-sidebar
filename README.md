# Drifter Sidebar

A browser-based companion app for the solo tabletop games **Drifter**, **Star Drifter**, and
**Adventurer**. It replaces the physical reference sheet and provides a digital notepad, designed to
sit alongside your PDF rulebook on a widescreen monitor.

## Features

- **Event Generator** — rolls events automatically by cross-referencing your current status (bounty /
  notoriety / aura shield) with the event table for your variant
- **Reference Tables** — tabbed view of combat, skill, and treasure tables
- **Points of Interest / Sectors of Interest** — five named slots with hex number and event number,
  persisted across sessions
- **Equipment / Auxiliary / Items** — five slots for tracking gear, also persisted
- **Multi-variant** — supports all three game variants; switching variant starts a fresh game

## Tech stack

- TypeScript + Vue 3
- Pinia for state management
- Vite build tooling
- Vitest for unit tests
- Browser-only, no backend — state persisted to `localStorage`
- PWA-ready (installable, offline support)

## Getting started

```sh
pnpm install
pnpm dev        # start dev server at http://localhost:5173
```

## Commands

```sh
pnpm dev          # start dev server (Vite)
pnpm build        # type-check + production build
pnpm preview      # preview production build
pnpm test:unit    # run Vitest unit tests
pnpm lint         # oxlint + eslint (with --fix)
pnpm format       # prettier over src/
pnpm type-check   # vue-tsc only
```

## IDE setup

[VS Code](https://code.visualstudio.com/) with the
[Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) extension.
Vetur should be disabled if installed.
