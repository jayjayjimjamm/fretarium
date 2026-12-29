# Changelog

All notable changes to Fretarium are documented here. The project follows
[Semantic Versioning](https://semver.org/).

## [1.1.1] - 2026-12-29

### Changed

- Deploy the production Pages site only when a GitHub release is published, or
  when an authorized maintainer explicitly dispatches the deployment workflow
- Check out the published release tag before building and validating the
  production-root export
- Update Next.js, ESLint, Prettier, React types, Vite, and GitHub Actions
  dependencies
- Stabilize the WebKit keyboard-focus regression check for the trainer

[1.1.1]: https://github.com/jayjayjimjamm/fretarium/releases/tag/v1.1.1

## [1.1.0] - 2026-12-22

### Added

- Side-by-side review of saved progression chord voicings
- Sharp and flat controls for progression chord spelling without changing the
  stored progression
- Contextual note-spelling controls in the circle of fifths
- Native sharing for validated scale links, with copy-link fallback and visible
  failure states

### Changed

- Correct pentatonic position windows and clarify major-scale and modal
  position systems
- Improve selected-key and fretboard action readability for visual and keyboard
  users
- Add the required No Merge check and consolidate repository hygiene validation
- Add nested base-path and custom-tuning regression fixtures

[1.1.0]: https://github.com/jayjayjimjamm/fretarium/releases/tag/v1.1.0

## [1.0.1] - 2026-12-13

### Added

- Search-ready page titles, descriptions, canonical URLs, Open Graph and X
  preview metadata, and homepage site-name structured data
- Static `robots.txt` and `sitemap.xml`, with utility routes excluded from
  indexing
- Static-export assertions for canonical metadata, crawler files, and
  structured data

### Changed

- Serve the production app from the root of `https://fretarium.com/` while
  retaining explicit `/fretarium` sub-path build support

[1.0.1]: https://github.com/Snuggless/fretarium/releases/tag/v1.0.1

## [1.0.0] - 2026-12-10

### Added

- Pure pitch, tuning, chord-voicing, scale-position, and key-theory engines
- Generated chord voicings with filters, fingering, progression CRUD, Roman
  numerals, and supported templates
- Whole-neck and numbered scale positions with validated share links
- Three no-audio trainer modes with isolated local statistics
- Interactive circle of fifths with progression and scale destinations
- Global tuning, capo, handedness, accidental, theme, import, and export tools
- Installable, update-aware Workbox PWA with offline route precache
- WCAG 2.2 AA-oriented shared fretboard and responsive workbench shell
- Static Next.js GitHub Pages delivery below `/fretarium`
- Reproducible Node 26.15.0 and npm 12.2.3 quality toolchain
- Approved specifications, governance, release, privacy, and contributor docs

### Validation

- 230 Vitest unit/component tests; 94.38% statements and 90.25% branches across
  the covered theory/storage boundary
- 140 Playwright matrix checks plus focused PWA update and INP performance
  checks
- No automated Axe WCAG 2.2 AA violations in tested light and dark routes
- Initial home JavaScript below the 250 KiB compressed budget
- Lighthouse Performance 100, Accessibility 100, Best Practices 96, and SEO 100

Automated theory fixtures received an agent-side musical/technical review.
This release does not claim human guitarist signoff or physical-device review.

[1.0.0]: https://github.com/Snuggless/fretarium/releases/tag/v1.0.0
