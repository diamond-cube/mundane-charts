# Changelog

# [1.6.0](https://github.com/diamond-cube/mundane-charts/compare/v1.5.0...v1.6.0) (2026-04-12)


### Features

* add RadialProgress component ([b27b025](https://github.com/diamond-cube/mundane-charts/commit/b27b025f2b60af6ee151321af291d73976d3d99d))

# [1.5.0](https://github.com/diamond-cube/mundane-charts/compare/v1.4.1...v1.5.0) (2026-04-11)

### Features

* add `Sparkline` component with optional filled area support ([d2a2411](https://github.com/diamond-cube/mundane-charts/commit/d2a24113ef23dc306a7e5e354e6fcc79a55d7a0d))

### Bug Fixes

* allow semantic-release to commit `package-lock.json` ([e676ba9](https://github.com/diamond-cube/mundane-charts/commit/e676ba9e6f5361babce7f64fca22d4eb4e4cb1a3))
* wire `GH_PAT` into checkout for semantic-release git push ([2eee8a5](https://github.com/diamond-cube/mundane-charts/commit/2eee8a5099fc6869d4e08000c398eaf5003da793))


### Features

* add Sparkline component ([d2a2411](https://github.com/diamond-cube/mundane-charts/commit/d2a24113ef23dc306a7e5e354e6fcc79a55d7a0d))

## [1.4.1](https://github.com/diamond-cube/mundane-charts/compare/v1.4.0...v1.4.1) (2026-03-21)

### Bug Fixes

- remove redundant default value for `title` prop ([41e5831](https://github.com/diamond-cube/mundane-charts/commit/41e5831d2a473f8e42c3f11b20b75651999ba7b1))

# [1.4.0](https://github.com/diamond-cube/mundane-charts/compare/v1.3.5...v1.4.0) (2026-03-19)

### Features

- add `DonutChart` component ([8e49f34](https://github.com/diamond-cube/mundane-charts/commit/8e49f340ca0496f48e8e3e2ceb4e7c1a071853e0))

## [1.3.5](https://github.com/diamond-cube/mundane-charts/compare/v1.3.4...v1.3.5) (2026-03-19)

### Bug Fixes

- add `git pull` before publishing to npm ([310f2af](https://github.com/diamond-cube/mundane-charts/commit/310f2af922dd61085ccd4116d97727222488bd34))

## [1.3.4](https://github.com/diamond-cube/mundane-charts/compare/v1.3.3...v1.3.4) (2026-03-19)

### Bug Fixes

- trigger release ([f3f4dfd](https://github.com/diamond-cube/mundane-charts/commit/f3f4dfd5cc1105100acb2f13e487c1957c2f7b86))

## [1.3.3](https://github.com/diamond-cube/mundane-charts/compare/v1.3.2...v1.3.3) (2026-03-19)

### Bug Fixes

- trigger release ([086aedd](https://github.com/diamond-cube/mundane-charts/commit/086aeddd9b877e66c17a019ab80fd0dd61d0367a))

## [1.3.2](https://github.com/diamond-cube/mundane-charts/compare/v1.3.1...v1.3.2) (2026-03-19)

### Bug Fixes

- removed `registy-url` ([0720f4e](https://github.com/diamond-cube/mundane-charts/commit/0720f4e3b3bc0a014bcc7daf517c7fdebba9520f))

## [1.3.1](https://github.com/diamond-cube/mundane-charts/compare/v1.3.0...v1.3.1) (2026-03-16)

### Bug Fixes

- trigger npm publish ([b15d0a8](https://github.com/diamond-cube/mundane-charts/commit/b15d0a89a7fc18982cb42af9091bac54a666b27c))

# [1.3.0](https://github.com/diamond-cube/mundane-charts/compare/v1.2.2...v1.3.0) (2026-03-16)

### Bug Fixes

- retry npm publish ([77eb28f](https://github.com/diamond-cube/mundane-charts/commit/77eb28f88cca6074bff0ae24b2b5ef5cf2cb8a38))
- trigger npm publish ([4e92aa1](https://github.com/diamond-cube/mundane-charts/commit/4e92aa1bafe23a528ac701ad6191272c06948785))

### Features

- convert `BarChart` to SVG and add tooltips ([351ce87](https://github.com/diamond-cube/mundane-charts/commit/351ce8734603e0f8df9b3023b4933506882083c4))

## [1.2.2](https://github.com/diamond-cube/mundane-charts/compare/v1.2.1...v1.2.2) (2026-03-16)

### Bug Fixes

- **ci:** allow github actions to push releases ([caec690](https://github.com/diamond-cube/mundane-charts/commit/caec69092c5769ade33f6ca1aa8b146fe2df43d9))

## [1.2.1] - 2025-11-06

### Fixed

- Restored default color palette when `colors={null}` is passed.
- Improved fallback logic for partial or empty color arrays.

---

## [1.2.0] - 2025-11-06

### Added

- Introduced the `PieChart` component with interactive tooltips.
- Supports custom colors, labels, and title.
- Added smooth tooltip animation and improved hover positioning.

---

## [1.1.0] - 2025-10-21

### Added

- Introduced the `BarChart` component
- Added customizable options for bar color, labels, title, and height.
- Improved default styling and responsiveness.

### Changed

- Project build configuration cleaned up (ESM/CJS exports fixed).

---

## [1.0.0] - 2025-10-20

### Added

- Initial placeholder release to reserve the `mundane-charts` package name.
