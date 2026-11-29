import { describe, expect, it } from 'vitest';
import { useSegmentSelection } from '@/floor/segmentSelection';

const segments = [0, 2, 4].map(sourceLine => ({ sourceLine }));

describe('paragraph selection and image mode', () => {
  it('defaults to one image per paragraph and sends source lines in story order', () => {
    const picker = useSegmentSelection(segments);
    picker.toggle(4);
    picker.toggle(0);
    expect(picker.imageCount.value).toBe(2);
    expect(picker.selection()).toEqual({ lines: [0, 4], mode: 'per-paragraph' });
  });

  it('switches between two images and one while preserving exactly the same selection', () => {
    const picker = useSegmentSelection(segments);
    picker.toggle(4);
    picker.toggle(0);
    picker.mode.value = 'merged';
    expect(picker.count.value).toBe(2);
    expect(picker.imageCount.value).toBe(1);
    expect(picker.selection()).toEqual({ lines: [0, 4], mode: 'merged' });
    picker.mode.value = 'per-paragraph';
    expect(picker.imageCount.value).toBe(2);
    expect(picker.selection()).toEqual({ lines: [0, 4], mode: 'per-paragraph' });
  });

  it('disallows empty submissions and keeps merged count at zero until something is selected', () => {
    const picker = useSegmentSelection(segments);
    picker.mode.value = 'merged';
    expect(picker.imageCount.value).toBe(0);
    expect(picker.selection()).toBeNull();
    picker.setAll(true);
    expect(picker.count.value).toBe(3);
    expect(picker.imageCount.value).toBe(1);
    picker.setAll(false);
    expect(picker.imageCount.value).toBe(0);
    expect(picker.selection()).toBeNull();
  });

  it('resets to per-paragraph when opening a new picker', () => {
    const first = useSegmentSelection(segments);
    first.mode.value = 'merged';
    first.setAll(true);
    const next = useSegmentSelection(segments);
    expect(next.mode.value).toBe('per-paragraph');
    expect(next.count.value).toBe(0);
  });
});
