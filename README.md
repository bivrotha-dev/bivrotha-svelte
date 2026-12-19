# @bivrotha/svelte

Svelte and SvelteKit bindings for the Bivrotha browser SDK (`@bivrotha/sdk`). The stores follow the
Svelte store contract, so `$store` works in Svelte 4 and in Svelte 5 runes mode. No Svelte dependency.

```
npm install @bivrotha/sdk @bivrotha/svelte
```

`@bivrotha/sdk` is a peer dependency: install it next to this package and keep one copy (`npm ls @bivrotha/sdk`). Formats: ESM only; source maps ship with the package. Jest needs `transformIgnorePatterns` (or `--experimental-vm-modules`) for an ESM-only package; Vitest needs nothing.

```svelte
<script>
  import { browser } from "$app/environment";
  import { page } from "$app/stores";
  import { bivrotha } from "@bivrotha/svelte";

  const bv = bivrotha({ propertyKey: "bvp_…", consent: "MyCmp" });
  const checkout = bv.flag("checkout"); // "control" until known
  if (browser) bv.trackPageViews(page); // with autocapture.pageView off
</script>
{#if $checkout === "b"}<NewCheckout />{:else}<Checkout />{/if}
```

| Export                                   | Returns                                                       |
| ---------------------------------------- | ------------------------------------------------------------- |
| `bivrotha(options \| instance)`          | `{ instance, flag, profile, recommendations, consent, … }`    |
| `flagStore(instance, key, fallback?)`    | variant store, live with `pollMs`                             |
| `profileStore(instance, patterns?)`      | profile features ({} without personalization consent)         |
| `recommendationsStore(instance, o)`      | ranked `{ id, score }[]`                                      |
| `lookalikeStore(instance, ctx, o)`       | lookalike answer for the anonymous visitor, null until loaded |
| `lookalikeScoreStore(instance, seed, o)` | `{ score, percentile }` against a seed, null until loaded     |
| `consentStore(instance)`                 | consent status per purpose                                    |
| `trackPageViews(instance, location)`     | `page_view` per path change; returns the unsubscriber         |

On the server the instance is inert. See the SDK's `docs/frameworks.md`.

Found a problem with this package or its docs? [Open an issue](https://github.com/bivrotha-dev/bivrotha-svelte/issues/new?template=sdk.yml).
