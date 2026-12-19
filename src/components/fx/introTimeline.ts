/**
 * The opening figure as data: where everything sits, when each part draws itself, and where the
 * camera looks at every instant. Pure functions of time, so the whole intro is one scrubbable
 * timeline (Motion drives a single `progress` value through it) and can be tested without a browser.
 */

export interface Point {
  x: number;
  y: number;
}

export interface Layout {
  w: number;
  h: number;
  mobile: boolean;
  inputs: Point[];
  hidden: Point[];
  out: Point;
  /** Where the name is written, its size there, and the scale it is written at (relative to the home title). */
  name: { x: number; y: number; w: number; h: number; scale: number; font: number };
}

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

/* ------------------------------------------------------------------ */
/* The network                                                         */
/* ------------------------------------------------------------------ */

/** Deterministic weight in [-1, 1] for the edge i → j. */
export const weight = (i: number, j: number) => {
  const s = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
  return (s - Math.floor(s)) * 2 - 1;
};

/** The hidden unit each facet weighs most on: where its pulse goes. */
export const target = (i: number, hiddenCount: number) =>
  Array.from({ length: hiddenCount }, (_, k) => k).reduce((best, k) => (Math.abs(weight(i, k)) > Math.abs(weight(i, best)) ? k : best), 0);

/** When each hidden unit is reached (null: no facet leads to it, so it stays hollow). */
export function hiddenFiring(inputCount: number, hiddenCount: number): (number | null)[] {
  const at: (number | null)[] = Array.from({ length: hiddenCount }, () => null);
  for (let i = 0; i < inputCount; i++) {
    const j = target(i, hiddenCount);
    const arrival = T.fireIn(i) + T.travelIn;
    at[j] = at[j] === null ? arrival : Math.min(at[j], arrival);
  }
  return at;
}

/**
 * Edges are drawn as a slight bow, like a line drawn by hand rather than by a ruler: the control point
 * sits off the middle by a few percent of the length, on a side and depth set by the weight.
 */
export function bow(a: Point, b: Point, wt: number): Point {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const k = 0.045 * wt;
  return { x: (a.x + b.x) / 2 - dy * k, y: (a.y + b.y) / 2 + dx * k };
}

export const curve = (a: Point, c: Point, b: Point) => `M${a.x} ${a.y}Q${c.x} ${c.y} ${b.x} ${b.y}`;

/** Point at parameter s of the quadratic curve a → b with control c. */
export function along(a: Point, c: Point, b: Point, s: number): Point {
  const u = 1 - s;
  return { x: u * u * a.x + 2 * u * s * c.x + s * s * b.x, y: u * u * a.y + 2 * u * s * c.y + s * s * b.y };
}

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

/** Places the figure on the screen, around the home title it will hand over to. */
export function measure(title: { width: number; height: number; font: number }, w: number, h: number, count: number): Layout | null {
  if (!title.width || !w || !h || count < 2) return null;
  const mobile = w < 768;
  const pad = mobile ? 20 : 32;
  const content = Math.min(w - 2 * pad, 1080);
  const left = (w - content) / 2;
  const hiddenCount = 5;

  if (mobile) {
    const scale = Math.min(1, (content * 0.92) / title.width);
    const netH = Math.min(h * 0.4, 300);
    const top = Math.max(96, h * 0.2);
    const x0 = left + 122;
    const x2 = left + content - 10;
    const outY = top + netH / 2;
    return {
      w,
      h,
      mobile,
      inputs: Array.from({ length: count }, (_, i) => ({ x: x0, y: top + (i * netH) / (count - 1) })),
      hidden: Array.from({ length: hiddenCount }, (_, i) => ({ x: (x0 + x2) / 2, y: outY + (i - (hiddenCount - 1) / 2) * (netH / 5.2) })),
      out: { x: x2, y: outY },
      name: { x: (w - title.width * scale) / 2, y: top + netH + 44, w: title.width * scale, h: title.height * scale, scale, font: title.font },
    };
  }

  const nameW = Math.min(title.width, content * 0.44);
  const scale = nameW / title.width;
  const netH = Math.min(h * 0.54, 420);
  const top = (h - netH) / 2 + 16;
  const x0 = left + 178;
  const x2 = left + content - nameW - 44;
  const outY = top + netH / 2;
  return {
    w,
    h,
    mobile,
    inputs: Array.from({ length: count }, (_, i) => ({ x: x0, y: top + (i * netH) / (count - 1) })),
    hidden: Array.from({ length: hiddenCount }, (_, i) => ({ x: (x0 + x2) / 2, y: outY + (i - (hiddenCount - 1) / 2) * (netH / 5) })),
    out: { x: x2, y: outY },
    name: { x: x2 + 30, y: outY - (title.height * scale) / 2, w: nameW, h: title.height * scale, scale, font: title.font },
  };
}
