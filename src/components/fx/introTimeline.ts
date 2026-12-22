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

export interface Camera {
  /** The point of the figure the camera looks at. */
  x: number;
  y: number;
  /** Zoom: 1 is the figure at its real size, the way it stands when it hands over to the page. */
  z: number;
}

/* ------------------------------------------------------------------ */
/* Timeline (ms from the start of the drawing)                         */
/* ------------------------------------------------------------------ */

/** The figure draws itself, the camera follows the signal, then pulls back on the whole figure. */
export const BUILD_MS = 5000;
/** The figure fades and the name glides into the home title. */
export const HANDOFF_MS = 800;
/** Skipping fast-forwards the rest of the figure in this time, while the camera pulls back. */
export const SKIP_MS = 650;
/** With reduced motion the finished figure is simply shown, for this long. */
export const STILL_MS = 2400;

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

/** The three moments of the figure, for its running caption. */
export const STEPS = [0, 1800, 3500];
export const stepAt = (t: number) => STEPS.reduce((step, start, i) => (t >= start ? i : step), 0);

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

/* ------------------------------------------------------------------ */
/* The camera                                                          */
/* ------------------------------------------------------------------ */

export interface CameraKey extends Camera {
  t: number;
}

/** Where the camera sits when it looks at the whole figure: the screen centre, at zoom 1. */
export const restCamera = (l: Pick<Layout, 'w' | 'h'>): Camera => ({ x: l.w / 2, y: l.h / 2, z: 1 });

/**
 * The shot list. The camera opens close on the first facet and travels down the inputs as they are
 * presented, pulls back and follows the signal across the hidden layer, pushes in on the output as it
 * fires, follows the name being written, then pulls back on the whole figure.
 */
export function cameraKeys(l: Layout): CameraKey[] {
  const first = l.inputs[0];
  const last = l.inputs[l.inputs.length - 1];
  const hx = l.hidden[0].x;
  const mid = l.out.y;
  // On a phone the screen is narrow already: the camera stays wider.
  const z = l.mobile ? [1.55, 1.45, 1.2, 1.25, 1.4, 1.1] : [2, 1.85, 1.45, 1.5, 1.7, 1.3];
  const labelSide = l.mobile ? 45 : 50;
  return [
    { t: 0, x: first.x - labelSide, y: first.y + 30, z: z[0] },
    { t: 1650, x: last.x - labelSide + 20, y: last.y - 30, z: z[1] },
    { t: 2250, x: (first.x + hx) / 2, y: mid, z: z[2] },
    { t: 2800, x: hx + 30, y: mid, z: z[3] },
    { t: 3450, x: l.out.x, y: l.out.y, z: z[4] },
    { t: 4100, x: l.name.x + l.name.w / 2, y: l.name.y + l.name.h / 2, z: z[5] },
    { t: 4750, ...restCamera(l) },
  ];
}

/**
 * Monotone cubic interpolation (Fritsch–Carlson): the curve passes through every key, never overshoots
 * between two keys, and its speed is continuous, so the camera glides through each key instead of
 * turning at it. It starts and ends at rest.
 */
export function monotone(ts: number[], vs: number[]): (t: number) => number {
  const n = ts.length;
  const d: number[] = [];
  for (let k = 0; k < n - 1; k++) d.push((vs[k + 1] - vs[k]) / (ts[k + 1] - ts[k]));
  const m: number[] = Array.from({ length: n }, () => 0);
  for (let k = 1; k < n - 1; k++) {
    if (d[k - 1] * d[k] <= 0) continue;
    const h0 = ts[k] - ts[k - 1];
    const h1 = ts[k + 1] - ts[k];
    m[k] = (3 * (h0 + h1)) / ((2 * h1 + h0) / d[k - 1] + (h1 + 2 * h0) / d[k]);
  }
  return (t: number) => {
    if (t <= ts[0]) return vs[0];
    if (t >= ts[n - 1]) return vs[n - 1];
    let k = 0;
    while (t > ts[k + 1]) k++;
    const h = ts[k + 1] - ts[k];
    const s = (t - ts[k]) / h;
    const s2 = s * s;
    const s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * vs[k] + (s3 - 2 * s2 + s) * h * m[k] + (-2 * s3 + 3 * s2) * vs[k + 1] + (s3 - s2) * h * m[k + 1];
  };
}

/** The camera path as a function of time. Zoom is interpolated in log space, where it reads evenly. */
export function cameraPath(keys: CameraKey[]): (t: number) => Camera {
  const ts = keys.map((k) => k.t);
  const x = monotone(
    ts,
    keys.map((k) => k.x),
  );
  const y = monotone(
    ts,
    keys.map((k) => k.y),
  );
  const z = monotone(
    ts,
    keys.map((k) => Math.log(k.z)),
  );
  return (t) => ({ x: x(t), y: y(t), z: Math.exp(z(t)) });
}

/** Blends a camera towards the rest position (k = 1: at rest), for skipping. */
export function blendCamera(c: Camera, rest: Camera, k: number): Camera {
  return { x: lerp(c.x, rest.x, k), y: lerp(c.y, rest.y, k), z: Math.exp(lerp(Math.log(c.z), Math.log(rest.z), k)) };
}

/**
 * The transform of the figure for a camera (origin at the top left): the point looked at lands on the
 * screen centre, enlarged by the zoom. At rest it is the identity, so the figure stands where it was laid out.
 */
export function cameraTransform(c: Camera, rest: Camera): { x: number; y: number; scale: number } {
  return { x: rest.x - c.x * c.z, y: rest.y - c.y * c.z, scale: c.z };
}
