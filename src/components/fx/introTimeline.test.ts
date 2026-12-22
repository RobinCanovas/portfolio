import { describe, expect, it } from 'vitest';
import { seg } from './introTimeline';

describe('intro timeline', () => {
  it('measures segments of the timeline', () => {
    expect(seg(0, 100, 200)).toBe(0);
    expect(seg(200, 100, 200)).toBe(0.5);
    expect(seg(900, 100, 200)).toBe(1);
  });
});
