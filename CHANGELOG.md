# Changelog

## 0.1.2 — 2026-12-04

- Request the full text keyboard for inch measurement fields on mobile, allowing fractions and mixed numbers such as `1/2` and `1 3/8`.
- Keep the decimal keypad for millimeter fields.

Validation: all 18 automated tests and the app JavaScript syntax check pass. On-device keyboard verification remains pending.

## 0.1.1 — 2026-12-03

- Add a footer copyright notice for Sergey Morozov - morozgrafix with an automatically updated year.
- Add named JSON configuration export and import, preserving full-precision dimensions, display units, orientation, drawing view, and part visibility.
- Validate imported files before replacing current settings; reject malformed files, unsupported format versions, invalid dimensions, and files larger than 64 KB.
- Recalculate the rabbet and cut list when a configuration loads, and remember the configuration name locally.
- Document the JSON format and serve the new configuration module locally.

Validation: all 18 automated tests pass. Local HTTP checks confirm configuration controls and module routes. Browser verification remains pending.

## 0.1.0-beta.3 — 2026-12-03

- Adopt the MIT License with copyright attributed to Sergey Morozov - morozgrafix.
- Include the license in both the repository and hosted website, document its terms, and declare it in package metadata.
- Serve the hosted license as plain text from the local development server.
- Restore `contents: read` in the Pages deploy job so checkout can access a private repository.

Validation: all eight automated tests and the server syntax check pass. Repository and hosted license files match. The GitHub Actions deployment must be verified after pushing.

## 0.1.0-beta.2 — 2026-12-03

- Separate website assets into `public/`, tests into `tests/`, and the local server into `scripts/`.
- Extract isometric rendering into its own module and import it directly in tests.
- Use relative asset paths for GitHub Pages and update local server routes.
- Add a workflow that runs tests before publishing only `public/` to GitHub Pages.
- Document the project structure, hosting setup, and automatic release versioning rules.

Validation: all eight tests pass; 64 renderer outputs match the previous version exactly. Local HTTP routes and asset paths at the domain root and repository subpath were checked. Browser visual and PDF layout verification remain pending.

## 0.1.0-beta.1 — 2026-12-03

First beta of the local floating-frame woodworking planner.

- Custom canvas sizes, unit-specific presets, and portrait/landscape orientation.
- Millimeter and fractional-inch measurements, frame and gap presets, and adjustable canvas inset.
- Front, cross-section, and fixed isometric drawings with enlarged corner details.
- Independent isometric visibility controls for the outer frame, strainer, and canvas.
- Calculated rear rabbet, eight-piece mitered cut list, and ordered assembly instructions.
- Printable workshop sheets, local settings storage, and dimension reset.
- Responsive layout and a dependency-free local server.

Validation: eight automated tests cover geometry, fractional units, isometric occlusion, part visibility, and unwanted seams. Browser visual and PDF layout verification remain pending.
