import { describe, expect, it, vi } from "vitest";
import { bivrotha, type Instance, type Readable } from "../src/index";

function fake() {
  const subs: Record<string, Set<(v: unknown) => void>> = {};
  return {
    track: vi.fn(),
    destroy: vi.fn(),
    flag: vi.fn(async () => "b"),
    features: vi.fn(async () => ({ "affinity:commerce.travel": 0.9 })),
    recommend: vi.fn(async () => [{ id: "x", score: 1 }]),
    lookalike: vi.fn(async () => ({ status: "ok", support: 64 })),
    lookalikeScore: vi.fn(async () => ({ score: 0.8, percentile: 90 })),
    consent: () => ({ analytics: "granted", personalization: "granted" }),
    on: (e: string, fn: (v: unknown) => void) => {
      subs[e] ??= new Set();
      subs[e].add(fn);
      return () => subs[e]?.delete(fn);
    },
  };
}

const last = async <T>(s: Readable<T>): Promise<T> => {
  let v: T | undefined;
  const off = s.subscribe((x) => (v = x));
  await new Promise((r) => setTimeout(r, 0));
  off();
  return v as T;
};

describe("bivrotha()", () => {
  it("wraps an instance in stores", async () => {
    const i = fake();
    const bv = bivrotha(i as unknown as Instance);
    expect(bv.instance).toBe(i);
    expect(await last(bv.flag("checkout"))).toBe("b");
    expect(await last(bv.profile(["affinity:*"]))).toEqual({ "affinity:commerce.travel": 0.9 });
    expect(await last(bv.recommendations({ candidateIds: ["x"] }))).toEqual([
      { id: "x", score: 1 },
    ]);
    expect(await last(bv.lookalike({ localHour: 9 }))).toEqual({ status: "ok", support: 64 });
    expect(i.lookalike).toHaveBeenCalledWith({ localHour: 9 }, undefined);
    expect(await last(bv.lookalikeScore("best_customers"))).toEqual({ score: 0.8, percentile: 90 });
    expect(i.lookalikeScore).toHaveBeenCalledWith("best_customers", undefined);
    expect((await last(bv.consent())).analytics).toBe("granted");
    bv.destroy();
    expect(i.destroy).toHaveBeenCalled();
  });

  it("tracks page views from a location store", () => {
    const i = fake();
    let set: (v: string) => void = () => {};
    const loc: Readable<string> = {
      subscribe(run) {
        set = run;
        run("/a");
        return () => {};
      },
    };
    bivrotha(i as unknown as Instance).trackPageViews(loc);
    set("/a?x=1");
    set("/b");
    expect(i.track.mock.calls.map((c) => c[1].path)).toEqual(["/a", "/b"]);
  });
});
