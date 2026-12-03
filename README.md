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

- `/virtual-pagibig/demo`: the redesigned site itself, one responsive app with its own header and footer. It has the pages from the reference screenshots: the home, five service menus, update records, log in, create account, and a "not in this demo" page for everything past them. Its forms send nothing.
- `/virtual-pagibig/design-system`: colours (with contrast ratios), spacing and radius
- `/virtual-pagibig/typography`: the type scale and rules
- `/virtual-pagibig/components`: every component and its states

The demo opens a disclaimer saying it is not a government site, and its header keeps an "Unofficial concept" label. Don't remove either. The docs pages use a plain layout without the Pag-IBIG header and footer.

The real Pag-IBIG logo is not in the repo. To see it locally, put it in `src/concepts/virtual-pagibig/assets/` as `logo.svg`, `logo.png` or `logo.webp` (git-ignored). Without it the header shows a plain square and the name.

The picture beside the content is a free stock photo, not the real site's: [Tran Nhu Tuan on Pexels](https://www.pexels.com/photo/professional-woman-smiling-in-blue-business-suit-29995644/), used under the [Pexels licence](https://www.pexels.com/license/). It was cut out of its background with macOS subject lifting and mirrored, then saved as `stock-hero.jpg` with its outline in `stock-hero-mask.png`. The blue wall behind her is drawn by the page, so a taller page shows more wall instead of a bigger photo. The demo's footer credits the photographer.

The components are built on [Base UI](https://base-ui.com) and styled with Tailwind CSS; classes are merged with [`cn`](https://github.com/shadcn-ui/cn).

Design notes: `docs/superpowers/specs/2026-12-03-virtual-pagibig-design-system-design.md`.
