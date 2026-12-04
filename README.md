# Floating Frame

A local, responsive woodworking planner for an eight-piece floating painting frame: four mitered outer rails and four mitered strainer rails seated in a rear rabbet.

## Run

Requires Node.js 20 or later. No dependency installation is needed.

```sh
npm run dev
```

Open http://127.0.0.1:5173. Run calculation checks with `npm test`.

The app uses native JavaScript modules and SVG drawings. It has no external libraries, font requests, accounts, or server-side data storage. Settings are saved in this browser's local storage when available. Reset restores the initial design.

## Features

- Common inch and metric canvas presets, plus custom width, height, and depth.
- Adjustable visible frame thickness, uniform side gap, canvas face inset, strainer width and thickness.
- Quarter-, three-eighths-, and half-inch frame thickness presets.
- Millimeters and fractional inches displayed to the nearest 1/16 inch. Fractional inch inputs accept `1/2`, `1 3/8`, and decimal values.
- Live front drawing and side cross-section.
- Finished cut list with quantities, long and short points, and actual stock dimensions.
- Print / Save PDF produces a workshop sheet and a separate drawing page. Select paper size and Save as PDF in the browser print dialog.
- Responsive layout, including phone-width controls and horizontally scrollable cut list.

## Save and load configurations

Enter an optional configuration name and select **Save JSON** to download a file. Select **Load JSON** to restore a previously exported configuration. Files stay on your device; no upload or account is required. Loading replaces the current settings only after the file passes validation. Save the current design first if you want to keep it.

The JSON format records `format: "floating-frame"` and `schemaVersion: 1`, all eight input dimensions in millimeters at full precision, the display unit, orientation, drawing view, part visibility, and configuration name. The rabbet and cut list are recalculated when loading. Invalid files, unsupported versions, and files larger than 64 KB are rejected.

## Construction model

All internal calculations use millimeters without rounding. Let `W`, `H`, `C` be canvas width, height, and depth; `F` the outer frame thickness visible from the front; `G` the uniform gap per side; `I` the canvas face inset; `S` the strainer strip width; `T` the strainer thickness; and `R` the rabbet overlap.

- Opening: `W + 2G` by `H + 2G`.
- Outer frame long-point dimensions: `W + 2G + 2F` by `H + 2G + 2F`.
- Outer frame short-point dimensions equal the opening.
- Frame front-to-back depth: `I + C + T`.
- Rear inside rabbet: overlap `R`, depth `T`.
- `R = min(3.175 mm, F / 3)`, except a 6.35 mm (1/4 inch) frame uses 3.175 mm (1/8 inch).
- Strainer outside long-point dimensions: `W + 2G + 2R` by `H + 2G + 2R`.
- Strainer short-point dimensions: respective long-point dimension minus `2S`.

The outer frame's rear rabbet allows the flat strainer's outside edge to extend into the upright outer frame. The canvas rests directly against the front of the strainer. The strainer rear and outer frame rear are flush. The default strainer strip width is an adjustable 1 1/2 inches; thickness is an adjustable 1/2 inch. The cross-section shows this assumed construction for review.

All eight pieces have opposing 45-degree miters. Cut list widths for the outer rails are their full front-to-back stock depth; for the strainer they are the flat strip width. Cut sizes are finished dimensions. No kerf, rough stock allowance, board optimization, hardware sizing, or structural load calculation is included. Inch display rounding can affect fit where dimensions lie between sixteenths; use millimeter mode for the unrounded design dimensions (displayed to 0.01 mm). Drawings are dimensioned illustrations, not full-size cutting templates.

## Project structure

```text
public/                  Website files; the only directory published
  index.html             Page layout and assembly instructions
  css/style.css          Screen and print styles
  js/app.js              Controls, local settings, and 2D drawings
  js/configuration.js    JSON configuration validation and serialization
  js/geometry.js         Dimensions, unit handling, and cut calculations
  js/isometric.js        Isometric geometry, visibility, and SVG rendering
  .nojekyll              Disable Jekyll processing on static hosts
tests/                  Geometry and renderer tests
scripts/server.mjs      Local development server
.github/workflows/      Test and GitHub Pages deployment workflow
```

## Hosting

Serve the contents of `public/` using any static web host. Asset paths are relative, so the app works at a domain root or under a repository path such as `/floating-frame/`. The local Node server is only a development convenience and is not needed online.

The workflow in `.github/workflows/deploy.yml` runs tests before publishing only `public/` to GitHub Pages. It runs on pushes to `main` and can also be started manually. To enable it, select **Settings → Pages → Source → GitHub Actions** in the repository, then push the workflow or start it from the Actions tab. No dependencies need to be installed before running tests.

This workflow follows the [GitHub Pages custom workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages). It has been prepared locally; this reorganization does not itself enable or deploy the hosted site.

Settings are stored per browser and origin and do not synchronize between devices. The hosted app will start with its own saved settings, separate from localhost.

## License

Copyright (c) 2026 Sergey Morozov - morozgrafix.

Licensed under the [MIT License](LICENSE). You may use, modify, share, and use this software commercially, provided copies or substantial portions retain the copyright and license notices. The software is provided without warranty.

Original source: https://github.com/morozgrafix/floating-frame

A copy of the license is also included in `public/LICENSE` so the hosted application carries its license notice.
