import { describe, expect, it } from 'vitest';
import { BUILD_MS, T, blendCamera, cameraKeys, cameraPath, cameraTransform, hiddenFiring, measure, monotone, restCamera, seg, stepAt } from './introTimeline';

const desktop = measure({ width: 620, height: 88, font: 96 }, 1440, 900, 8)!;
const phone = measure({ width: 300, height: 50, font: 46 }, 390, 844, 8)!;

describe('intro timeline', () => {
  it('lays the figure out on desktop and phone', () => {
    expect(desktop.mobile).toBe(false);
    expect(phone.mobile).toBe(true);
    for (const l of [desktop, phone]) {
      expect(l.inputs).toHaveLength(8);
      expect(l.hidden).toHaveLength(5);
      // Left to right: inputs, hidden layer, output.
      expect(l.inputs[0].x).toBeLessThan(l.hidden[0].x);
      expect(l.hidden[0].x).toBeLessThan(l.out.x);
      expect(l.name.x + l.name.w).toBeLessThanOrEqual(l.w);
    }
    expect(measure({ width: 0, height: 0, font: 96 }, 1440, 900, 8)).toBeNull();
  });

  it('measures segments of the timeline', () => {
    expect(seg(0, 100, 200)).toBe(0);
    expect(seg(200, 100, 200)).toBe(0.5);
    expect(seg(900, 100, 200)).toBe(1);
  });

  it('only fires the hidden units a facet leads to, after the signal reaches them', () => {
    const at = hiddenFiring(8, 5);
    const reached = at.filter((v): v is number => v !== null);
    expect(reached.length).toBeGreaterThan(0);
    expect(reached.length).toBeLessThanOrEqual(5);
    for (const v of reached) expect(v).toBeGreaterThanOrEqual(T.fireIn(0) + T.travelIn);
    // The output fires once every relay has arrived.
    expect(T.outFire).toBeGreaterThanOrEqual(T.fireOut(reached.length - 1) + T.travelOut);
    // The name is written before the figure hands over.
    expect(T.name + T.nameDur).toBeLessThan(BUILD_MS);
  });

  it('interpolates through every key without overshooting', () => {
    const ts = [0, 1, 2, 4];
    const vs = [0, 10, 10, -5];
    const f = monotone(ts, vs);
    ts.forEach((t, k) => expect(f(t)).toBeCloseTo(vs[k]));
    // Flat between two equal keys, and within bounds everywhere.
    for (let t = 1; t <= 2; t += 0.1) expect(f(t)).toBeCloseTo(10);
    for (let t = 0; t <= 4; t += 0.05) {
      expect(f(t)).toBeLessThanOrEqual(10 + 1e-9);
      expect(f(t)).toBeGreaterThanOrEqual(-5 - 1e-9);
    }
    // Speed is continuous across a key: no jolt.
    const g = monotone([0, 1, 3], [0, 5, 6]);
    const e = 1e-6;
    const before = (g(1) - g(1 - e)) / e;
    const after = (g(1 + e) - g(1)) / e;
    expect(before).toBeGreaterThan(0);
    expect(before).toBeCloseTo(after, 3);
  });

  it('opens close on the first facet and ends at rest on the whole figure', () => {
    for (const l of [desktop, phone]) {
      const path = cameraPath(cameraKeys(l));
      const rest = restCamera(l);
      expect(path(0).z).toBeGreaterThan(1.4);
      expect(path(0).y).toBeLessThan(l.out.y);
      const end = path(BUILD_MS);
      expect(end).toEqual(rest);
      // At rest the camera leaves the figure exactly where it was laid out.
      expect(cameraTransform(end, rest)).toEqual({ x: 0, y: 0, scale: 1 });
      // Skipping blends any shot back to rest.
      expect(blendCamera(path(2000), rest, 1).z).toBeCloseTo(1);
      expect(cameraTransform(blendCamera(path(2000), rest, 1), rest).x).toBeCloseTo(0);
    }
  });

  it('keeps the point looked at in the middle of the screen', () => {
    const path = cameraPath(cameraKeys(desktop));
    const rest = restCamera(desktop);
    const cam = path(2800);
    const m = cameraTransform(cam, rest);
    expect(m.x + cam.x * m.scale).toBeCloseTo(desktop.w / 2);
    expect(m.y + cam.y * m.scale).toBeCloseTo(desktop.h / 2);
  });

  it('names the three moments of the figure', () => {
    expect(stepAt(0)).toBe(0);
    expect(stepAt(2500)).toBe(1);
    expect(stepAt(BUILD_MS)).toBe(2);
  });
});
