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

## Hosting later

Serve `index.html`, `style.css`, `app.js`, and `geometry.js` using any static web host at its root. `server.mjs` is a development convenience and is not required for static hosting. Local storage is scoped to each browser and origin; it does not synchronize between devices. No deployment has been configured.
