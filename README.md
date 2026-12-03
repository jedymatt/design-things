# design-things

A home for redesign concept demos. React + TypeScript on [Vite+](https://viteplus.dev).

## Setup

Needs [mise](https://mise.jdx.dev). It installs the Node and pnpm versions pinned in `mise.toml`.

```sh
mise install
pnpm install
```

## Commands

```sh
pnpm dev             # dev server
pnpm check           # format, lint and type-check
pnpm build           # production build
pnpm preview         # serve the build
```

## Concepts

Every concept here is unofficial: a hobby redesign, not affiliated with the organisation it redesigns.

### Virtual Pag-IBIG

A redesign of the public pages of [Virtual Pag-IBIG](https://www.pagibigfundservices.com/virtualpagibig/): a smaller UI and a simpler path to each task.

- `/virtual-pagibig/demo`: the redesigned site itself, with its own header and footer
- `/virtual-pagibig/design-system`: colours (with contrast ratios), spacing and radius
- `/virtual-pagibig/typography`: the type scale and rules
- `/virtual-pagibig/components`: every component and its states

The demo opens a disclaimer saying it is not a government site, and its header keeps an "Unofficial concept" label. Don't remove either. The docs pages use a plain layout without the Pag-IBIG header and footer.

The real Pag-IBIG logo is not in the repo. To see it locally, put it in `src/concepts/virtual-pagibig/assets/` as `logo.svg`, `logo.png` or `logo.webp` (git-ignored); without it the header shows a plain square and the name.

Design notes: `docs/superpowers/specs/2026-12-03-virtual-pagibig-design-system-design.md`.
