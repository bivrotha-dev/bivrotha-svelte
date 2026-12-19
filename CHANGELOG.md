# Changelog

All notable changes to this SDK. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [semver](https://semver.org/) (see STABILITY.md).

## [Unreleased]

### Added

- `bivrotha(...).flag(key)` checks its key against `Register["flags"]` of `@bivrotha/sdk`
  (`bivrotha generate flags`); `FlagKey` is re-exported. Without a flags file any key compiles.

## [0.4.0] - 2026-12-18

### Added

- `bv.lookalike(context, options)` / `lookalikeStore` and `bv.lookalikeScore(seed, options)` /
  `lookalikeScoreStore`: stores of the lookalike answer and seed score, null until loaded.
- Re-exports `BivrothaError` and the `RecItems` / `RemovedItem` types.

## [0.3.0] - 2026-12-18

### Changed

- Version aligned to 0.3.0 with every other Bivrotha SDK.

## [0.1.0] - 2026-12-17

### Added

- Svelte bindings for `@bivrotha/sdk`: `bivrotha(options | instance)` and the `flagStore`, `profileStore`, `recommendationsStore`, `consentStore` and `trackPageViews` stores (Svelte 4 and 5, SvelteKit).
