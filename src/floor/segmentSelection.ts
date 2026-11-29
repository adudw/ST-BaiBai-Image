import { computed, ref } from 'vue';
import type { SelectedGenerationMode, StorySegmentSelection } from '@/autoTag/selective';

/** State shared by the paragraph checkboxes, mode controls, count and confirmation. */
export function useSegmentSelection(segments: ReadonlyArray<{ sourceLine: number }>) {
  const selected = ref(new Set<number>());
  const mode = ref<SelectedGenerationMode>('per-paragraph');
  const count = computed(() => selected.value.size);
  const imageCount = computed(() => count.value ? (mode.value === 'merged' ? 1 : count.value) : 0);

  function toggle(sourceLine: number): void {
    const next = new Set(selected.value);
    if (next.has(sourceLine)) next.delete(sourceLine);
    else next.add(sourceLine);
    selected.value = next;
  }

  function setAll(checked: boolean): void {
    selected.value = checked ? new Set(segments.map(segment => segment.sourceLine)) : new Set();
  }

  function selection(): StorySegmentSelection | null {
    return count.value ? { lines: [...selected.value].sort((a, b) => a - b), mode: mode.value } : null;
  }

  return { selected, mode, count, imageCount, toggle, setAll, selection };
}
