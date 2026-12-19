// @bivrotha/svelte: Svelte and SvelteKit bindings (WEB-11). The stores follow the Svelte store
// contract, so `$flag` works in Svelte 4 and in Svelte 5 runes mode, with no Svelte dependency.
import {
  createInstance,
  type FlagKey,
  type FlagOptions,
  type FullOptions,
  type Instance,
  type LookalikeContext,
  type LookalikeOpts,
  type RecommendOpts,
} from "@bivrotha/sdk";
import {
  consentStore,
  flagResultStore,
  flagStore,
  flagValueStore,
  lookalikeScoreStore,
  lookalikeStore,
  messagesStore,
  preferencesStore,
  profileResultStore,
  profileStore,
  type Readable,
  recommendationsResultStore,
  recommendationsStore,
  trackPageViews,
} from "@bivrotha/sdk/svelte";

export {
  type AnyEvents,
  BivrothaError,
  createInstance,
  type EventMap,
  type FeatureMap,
  type FlagKey,
  type FlagOptions,
  type FlagsDocument,
  type FullOptions,
  type InAppMessage,
  type Instance,
  type LookalikeContext,
  type LookalikeOpts,
  type RecItem,
  type RecItems,
  type RecommendOpts,
  type RemovedItem,
} from "@bivrotha/sdk";
export {
  consentStore,
  flagResultStore,
  flagStore,
  flagValueStore,
  lookalikeScoreStore,
  lookalikeStore,
  messagesStore,
  preferencesStore,
  profileResultStore,
  profileStore,
  type Readable,
  type Result,
  type ResultStatus,
  type ResultStore,
  readable,
  recommendationsResultStore,
  recommendationsStore,
  resultStore,
  trackPageViews,
} from "@bivrotha/sdk/svelte";

type Location = Parameters<typeof trackPageViews>[1];

/**
 * One instance and its stores: `const bv = bivrotha({ propertyKey, consent })` (or pass an
 * instance you made), then `const checkout = bv.flag("checkout")` and `$checkout` in markup.
 * Create it in the browser (`onMount` or a `browser` guard); on the server it is inert.
 */
export function bivrotha(o: FullOptions | Instance) {
  const i = "track" in o ? (o as Instance) : createInstance(o as FullOptions);
  return {
    instance: i,
    flag: (key: FlagKey, fallback?: string): Readable<string> => flagStore(i, key, fallback),
    /** `{ data, status, error }` form of `flag`. */
    flagResult: (key: FlagKey, fallback?: string) => flagResultStore(i, key, fallback),
    /** Typed flag value (boolean, number, string or JSON); `fallback` until known and without consent. */
    flagValue: <T>(key: string, fallback: T, o?: FlagOptions): Readable<T> => {
      const store = flagValueStore<T>(i, key, fallback, o);
      return { subscribe: (run) => store.subscribe((r) => run(r.data)) };
    },
    /** Typed flag value as `{ data, status, error }`; `data` is `fallback` until `ready`. */
    flagValueResult: <T>(key: string, fallback: T, o?: FlagOptions) =>
      flagValueStore<T>(i, key, fallback, o),
    profile: (patterns?: string[]) => profileStore(i, patterns),
    profileResult: (patterns?: string[]) => profileResultStore(i, patterns),
    recommendationsResult: (r: RecommendOpts) => recommendationsResultStore(i, r),
    /** In-app messages as `{ data, status, error }`; `markRead(ids)` writes then reads again. */
    messages: (o?: { limit?: number }) => messagesStore(i, o),
    /** Stated preferences as `{ data, status, error }`; `set`, `clear`, `notInterested`, `hideBrand`. */
    preferences: () => preferencesStore(i),
    recommendations: (r: RecommendOpts) => recommendationsStore(i, r),
    lookalike: (context?: LookalikeContext, o?: LookalikeOpts) => lookalikeStore(i, context, o),
    lookalikeScore: (seed: string, o?: Parameters<Instance["lookalikeScore"]>[1]) =>
      lookalikeScoreStore(i, seed, o),
    consent: () => consentStore(i),
    /** `page_view` per path change from `page` (`$app/stores`); turn `autocapture.pageView` off. */
    trackPageViews: (location: Location) => trackPageViews(i, location),
    destroy: () => i.destroy(),
  };
}
