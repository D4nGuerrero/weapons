# weapons

Interactive 3D weapons, live at [dannyg.dev/weapons](https://dannyg.dev/weapons/).

Every push builds and deploys the site through GitHub Actions.

## Add a weapon

Create `weapons/<id>/` with:

- `index.html` and its assets, using relative (`./`) paths. For the back button, copy the
  `back.css` link and `<a class="back">` from `weapons/ak47-christmas/index.html`.
- `weapon.json` with `name`, `order` (position on the splash page) and `tint` (hover color).
- `cover.webp`, 1280x720.

It appears on the splash page at the next push, at `/weapons/<id>/`.

## Build locally

`node build.mjs` writes the site to `dist/`. Serve that folder with any static server.
