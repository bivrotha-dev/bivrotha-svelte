# Changelog

All notable changes to this SDK. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [semver](https://semver.org/) (see STABILITY.md).

## [Unreleased]

### Removed

- **Breaking.** Feature flags and experiments are gone: `flag`, `flagResult`, `flagValue`, `flagValueResult` of `bivrotha()`, the stores `flagStore`, `flagResultStore`, `flagValueStore` and the flag types.

### Migration

- Use a feature flag product (any OpenFeature provider, for example) for flags and experiments.

## [0.5.0] - 2026-12-22

The deprecation-notice period and the release-candidate week were waived for this pre-1.0 release; see Migration.

### Added

- `bivrotha(...)` gains `flagResult`, `flagValue` (typed value), `flagValueResult`, `profileResult`,
  `recommendationsResult`, `messages` (`markRead`) and `preferences` (`set`, `clear`,
  `notInterested`, `hideBrand`): stores of `{ data, status, error }` with `refresh()`. Exports
  `resultStore`, `flagResultStore`, `flagValueStore`, `messagesStore`, `preferencesStore` and the
  types `Result`, `ResultStatus`, `ResultStore`.

- `bivrotha(...).flag(key)` checks its key against `Register["flags"]` of `@bivrotha/sdk`
  (`bivrotha generate flags`); `FlagKey` is re-exported. Without a flags file any key compiles.

### Changed

- Breaking install: `@bivrotha/sdk` is now a peer dependency (`>=0.4.0 <1`), no longer a dependency, so your app and
  `@bivrotha/svelte` resolve one copy of the SDK (two copies keep separate queues and consent state; the SDK
  now throws `two copies of @bivrotha/sdk are loaded` when it finds a second one). Install
  it next to the binding: `npm i @bivrotha/sdk @bivrotha/svelte`.
- Source maps (with sources) ship in the package.

### Migration

- Add `@bivrotha/sdk` to your own dependencies if it is not there yet; with pnpm, `pnpm why @bivrotha/sdk` must show one version (`pnpm.overrides` forces it).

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
