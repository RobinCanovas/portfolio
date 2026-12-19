import { describe, expect, it } from 'vitest';
import { measure, seg } from './introTimeline';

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
});
