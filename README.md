# Roam UI

A quiet, typographic interface for Pi Roam.

Roam UI is a plugin for Pi Roam. It turns the volume down: Flexoki's paper and ink palette, a measured column in Niphra Serif, and chrome that stays out of the way. It changes Pi Roam's semantic tokens, so the built-in apps and other plugins' screens follow too, in the System, Light and Dark choices already in Pi.

![Roam UI's start screen in light mode](docs/roam-ui-light.png)

![Roam UI's start screen in dark mode](docs/roam-ui-dark.png)

## Install

Needs Pi Roam 1.12 or newer.

```sh
pi-roam plugin install git:github.com/dean-yates/pi-roam-ui
```

Or from a clone:

```sh
git clone https://github.com/dean-yates/pi-roam-ui
pi-roam plugin install ./pi-roam-ui
```

Turn it off and on from the Plugins page, or with `pi-roam plugin off dean.roamui` and `pi-roam plugin on dean.roamui`. Off, Pi Roam's own look returns.

## What it changes

- Colour: Flexoki's paper and ink mapped onto Pi Roam's semantic colour tokens, light and dark. Text, links, borders, focus rings, fills, code colours and sender colours follow the same palette.
- Reading: answers and documents in Niphra Serif at 17px on a 1.6 line height, in a 38rem text column.
- Home and the start screen: the greeting, the monogram, Home's panel headings and the start screen's question are set in the serif, and the app tile names drop to a calmer weight.
- Composer: a sheet of paper with a hairline edge, 12px corners, and an accent edge while you write.
- Rail: a little more air at Pi's own width: 36px rows on a desktop, a small gap between the pinned rows, the sessions and the places, and quieter icons. Dragging it still sets your own width.
- Selected text: a warm grey instead of the browser's blue.

It adds no fields, stores nothing and hides no control.

## How it works

A page hold sets `data-roam-ui` on the page's root, and the stylesheet keys every rule on that attribute. Tokens come in a light block, a dark block for a device in dark mode (`prefers-color-scheme`), and a dark block for Pi's own Dark choice, with a small set of type, width and shape rules on top.

## Develop

```sh
npm install --ignore-scripts
npm run format
npm run check
npm test
```

`npm test` opens a real page of Pi Roam in Chromium (`CHROMIUM_BIN` names one it does not find by itself). `npm run check` runs TypeScript, Biome and `pi-roam plugin check`.

## Credits

Flexoki is by Steph Ango: [stephango.com/flexoki](https://stephango.com/flexoki). Its licence is in `LICENSE-Flexoki`.

## Licence

MIT. See `LICENSE`.
