/**
 * The opening figure as data: where everything sits, when each part draws itself, and where the
 * camera looks at every instant. Pure functions of time, so the whole intro is one scrubbable
 * timeline (Motion drives a single `progress` value through it) and can be tested without a browser.
 */

/* ------------------------------------------------------------------ */
/* Timeline (ms from the start of the drawing)                         */
/* ------------------------------------------------------------------ */

/** The figure draws itself, the camera follows the signal, then pulls back on the whole figure. */
export const BUILD_MS = 5000;
/** The figure fades and the name glides into the home title. */
export const HANDOFF_MS = 800;

export const T = {
  /** Each facet is presented in turn while the camera travels down the inputs. */
  facet: (i: number) => 220 + i * 170,
  facetDur: 520,
  /** Faint wiring, input → hidden. */
  wireIn: (i: number, j: number) => 1250 + i * 45 + j * 25,
  wireInDur: 650,
  hidden: (j: number) => 1500 + j * 70,
  nodeDur: 450,
  /** Each facet fires a pulse towards the hidden unit it weighs most on. */
  fireIn: (i: number) => 1850 + i * 45,
  travelIn: 600,
  /** Wiring hidden → output, then the units that were reached pass the signal on. */
  wireOut: (j: number) => 2350 + j * 50,
  wireOutDur: 500,
  fireOut: (rank: number) => 2900 + rank * 60,
  travelOut: 480,
  out: 2400,
  outFire: 3560,
  /** The output writes the name. */
  link: 3560,
  linkDur: 300,
  name: 3700,
  nameDur: 950,
};

/* ------------------------------------------------------------------ */
/* Easing helpers                                                      */
/* ------------------------------------------------------------------ */

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

/** Local progress of a segment that starts at `start` and lasts `dur`, optionally eased. */
export function seg(t: number, start: number, dur: number, ease: (v: number) => number = (v) => v): number {
  return ease(clamp01((t - start) / dur));
}
