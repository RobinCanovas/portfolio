import { describe, expect, it } from 'vitest';
import { BUILD_MS, T, cameraKeys, cameraTransform, hiddenFiring, measure, restCamera, seg } from './introTimeline';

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

  it('opens close on the first facet and ends on the whole figure', () => {
    for (const l of [desktop, phone]) {
      const keys = cameraKeys(l);
      expect(keys[0].z).toBeGreaterThan(1.4);
      expect(keys[keys.length - 1]).toMatchObject(restCamera(l));
      // At rest the camera leaves the figure exactly where it was laid out.
      expect(cameraTransform(restCamera(l), restCamera(l))).toEqual({ x: 0, y: 0, scale: 1 });
    }
  });
});
