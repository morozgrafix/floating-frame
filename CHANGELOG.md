# Changelog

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
