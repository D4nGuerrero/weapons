# weapons

Interactive 3D weapons, live at [dannyg.dev/weapons](https://dannyg.dev/weapons/).

Every push builds and deploys the site through GitHub Actions.

## Add a weapon

Create `weapons/<id>/` with:

- `index.html` and its assets, using relative (`./`) paths. For the back button and loading
  screen, copy the `weapon.css` link, `<a class="back">`, `<div class="loading">` and
  `loading.js` from `weapons/ak47-christmas/index.html`. The loading screen closes when a
  `<canvas>` gets the class `ready`.
- `weapon.json` with `name`, `order` (position on the splash page) and `tint` (hover color).
- `cover.webp`, 1280x720.

- `make.mjs`, only if the weapon generates files at build time.

It appears on the splash page at the next push, at `/weapons/<id>/`.

## The M4

`weapons/m4-blitzen/scene.js` holds its shapes, colours and positions. `make.mjs` puts them
into a copy of the AK-47's bundle, so both weapons share one engine. If you replace the AK's
bundle and something no longer matches, the build stops and says what.

## First-person view

The last button in the top left bar, or `F`, on any weapon page. Move the mouse to look, click to
fire, `R` to reload, `Q` or hold right click to aim, `G` to walk, `H` for the HUD, `Esc` to leave.

`engine/first-person.js` holds the hands, the night scene and the camera. `engine/patch.mjs` adds it
to a weapon's bundle at build time, and each weapon's `make.mjs` says where its sights, grip and
magazine are.

## Run locally

`npm run dev` serves the site at http://localhost:3000/weapons/ and reloads it when you save.
There is nothing to install. `npm run build` only writes the site to `dist/`.
