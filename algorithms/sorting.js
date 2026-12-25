const meta = (label, time, space, stable, description, pseudocode) => ({
  label, time, space, stable, description,
  pseudocode: pseudocode.map((t, i) => ({ n: i + 1, t })),
});

export const SORTING_META = {
  bubbleSort: meta('Bubble Sort', 'O(n²)', 'O(1)', true, 'Repeatedly compare adjacent values and swap them when out of order.', ['for each pass through the array', '  compare adjacent values', '  swap if left value is greater']),
  selectionSort: meta('Selection Sort', 'O(n²)', 'O(1)', false, 'Find the smallest remaining value and place it in its final position.', ['for each position i', '  find the minimum from i onward', '  swap the minimum into position i']),
  insertionSort: meta('Insertion Sort', 'O(n²)', 'O(1)', true, 'Grow a sorted prefix by inserting each next value into its correct position.', ['for each value after the first', '  shift larger sorted values right', '  insert the value in the gap']),
  mergeSort: meta('Merge Sort', 'O(n log n)', 'O(n)', true, 'Split the array into halves, sort each half, and merge them in order.', ['split the array into halves', 'sort each half recursively', 'merge the sorted halves']),
  quickSort: meta('Quick Sort', 'O(n log n) avg', 'O(log n)', false, 'Partition around a pivot, then sort the values on each side.', ['choose a pivot', 'partition values around the pivot', 'sort both partitions']),
  heapSort: meta('Heap Sort', 'O(n log n)', 'O(1)', false, 'Build a max heap, then repeatedly move its largest value to the end.', ['build a max heap', 'swap the root with the last value', 'restore the heap and repeat']),
  shellSort: meta('Shell Sort', 'O(n log n) avg', 'O(1)', false, 'Use insertion sort over progressively smaller gaps between values.', ['set an initial gap', 'insertion-sort values gap positions apart', 'reduce the gap until it reaches one']),
  cocktailSort: meta('Cocktail Sort', 'O(n²)', 'O(1)', true, 'Bubble values in both directions, shrinking the unsorted range each pass.', ['sweep left to right, swapping neighbors', 'sweep right to left, swapping neighbors', 'shrink the unsorted range']),
  combSort: meta('Comb Sort', 'O(n log n) avg', 'O(1)', false, 'Improve bubble sort by comparing values at a shrinking gap.', ['start with a gap equal to the array length', 'shrink the gap by the shrink factor', 'swap out-of-order values at that gap']),
  gnomeSort: meta('Gnome Sort', 'O(n²)', 'O(1)', true, 'Walk forward over ordered values and step backward after each swap.', ['compare the current value with its predecessor', 'swap if they are out of order', 'step forward when ordered, otherwise step back']),
  timSort: meta('Tim Sort', 'O(n log n)', 'O(n)', true, 'Sort small runs with insertion sort, then merge the runs.', ['divide values into small runs', 'sort each run with insertion sort', 'merge runs until the array is sorted']),
  countingSort: meta('Counting Sort', 'O(n+k)', 'O(k)', true, 'Count occurrences of non-negative integer keys and write them back in order.', ['count each integer value', 'walk counts from smallest to largest', 'write each value its counted number of times']),
  radixSort: meta('Radix Sort', 'O(nk)', 'O(n+k)', true, 'Sort non-negative integers one digit at a time using stable buckets.', ['start at the least significant digit', 'stably group values by the current digit', 'advance digits until all places are processed']),
};

async function show(ctx, values, active = [], comparing = [], extra = {}) {
  ctx.metrics.comparisons += extra.comparisons || 0;
  ctx.metrics.swaps += extra.swaps || 0;
  ctx.syncMetrics();
  await ctx.frame(values, { active, comparing, ...extra });
}

export async function bubbleSort(input, ctx) {
  const a = input.slice();
  for (let end = a.length - 1; end > 0; end--) {
    let changed = false;
    for (let i = 0; i < end; i++) {
      const swap = a[i] > a[i + 1];
      await show(ctx, a, [i, i + 1], [i, i + 1], { pseudoLine: swap ? 3 : 2, comparisons: 1 });
      if (swap) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; changed = true; await show(ctx, a, [i, i + 1], [], { pseudoLine: 3, swaps: 1 }); }
    }
    if (!changed) break;
  }
  return a;
}

export async function selectionSort(input, ctx) {
  const a = input.slice();
  for (let i = 0; i < a.length; i++) {
    let min = i;
    for (let j = i + 1; j < a.length; j++) {
      await show(ctx, a, [min, j], [min, j], { pseudoLine: 2, comparisons: 1 });
      if (a[j] < a[min]) min = j;
    }
    if (min !== i) { [a[i], a[min]] = [a[min], a[i]]; await show(ctx, a, [i, min], [], { pseudoLine: 3, swaps: 1 }); }
  }
  return a;
}

export async function insertionSort(input, ctx) {
  const a = input.slice();
  for (let i = 1; i < a.length; i++) {
    const value = a[i];
    let j = i - 1;
    while (j >= 0) {
      await show(ctx, a, [j, j + 1], [j], { pseudoLine: 2, comparisons: 1 });
      if (a[j] <= value) break;
      a[j + 1] = a[j--];
      await show(ctx, a, [j + 1], [], { pseudoLine: 2, swaps: 1 });
    }
    a[j + 1] = value;
    await show(ctx, a, [j + 1], [], { pseudoLine: 3 });
  }
  return a;
}

export async function mergeSort(input, ctx) {
  const a = input.slice();
  async function sort(lo, hi) {
    if (hi - lo < 2) return;
    const mid = Math.floor((lo + hi) / 2);
    await sort(lo, mid); await sort(mid, hi);
    const left = a.slice(lo, mid), right = a.slice(mid, hi);
    let i = 0, j = 0, k = lo;
    while (i < left.length || j < right.length) {
      const takeLeft = j >= right.length || (i < left.length && left[i] <= right[j]);
      if (i < left.length && j < right.length) ctx.metrics.comparisons++;
      a[k] = takeLeft ? left[i++] : right[j++];
      ctx.metrics.swaps++;
      await show(ctx, a, [k], [], { pseudoLine: 3, range: [lo, hi - 1] });
      k++;
    }
  }
  await sort(0, a.length);
  return a;
}

export async function quickSort(input, ctx) {
  const a = input.slice();
  async function sort(lo, hi) {
    if (lo >= hi) return;
    const pivot = a[hi];
    let p = lo;
    for (let j = lo; j < hi; j++) {
      await show(ctx, a, [hi], [j], { pseudoLine: 2, comparisons: 1 });
      if (a[j] <= pivot) {
        if (p !== j) { [a[p], a[j]] = [a[j], a[p]]; ctx.metrics.swaps++; }
        p++;
        await show(ctx, a, [p - 1], [], { pseudoLine: 2 });
      }
    }
    if (p !== hi) { [a[p], a[hi]] = [a[hi], a[p]]; await show(ctx, a, [p], [], { pseudoLine: 2, swaps: 1 }); }
    await sort(lo, p - 1); await sort(p + 1, hi);
  }
  await sort(0, a.length - 1);
  return a;
}

export async function heapSort(input, ctx) {
  const a = input.slice();
  async function sift(n, root) {
    let largest = root, left = 2 * root + 1, right = left + 1;
    if (left < n) { ctx.metrics.comparisons++; if (a[left] > a[largest]) largest = left; }
    if (right < n) { ctx.metrics.comparisons++; if (a[right] > a[largest]) largest = right; }
    if (largest !== root) {
      [a[root], a[largest]] = [a[largest], a[root]];
      await show(ctx, a, [root, largest], [], { pseudoLine: 3, swaps: 1 });
      await sift(n, largest);
    } else await show(ctx, a, [root], [], { pseudoLine: 1 });
  }
  for (let i = Math.floor(a.length / 2) - 1; i >= 0; i--) await sift(a.length, i);
  for (let end = a.length - 1; end > 0; end--) {
    [a[0], a[end]] = [a[end], a[0]];
    await show(ctx, a, [end], [], { pseudoLine: 2, swaps: 1 });
    await sift(end, 0);
  }
  return a;
}

export async function shellSort(input, ctx) {
  const a = input.slice();
  for (let gap = Math.floor(a.length / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < a.length; i++) {
      const value = a[i]; let j = i;
      while (j >= gap) {
        await show(ctx, a, [j, j - gap], [j, j - gap], { pseudoLine: 2, comparisons: 1 });
        if (a[j - gap] <= value) break;
        a[j] = a[j - gap]; j -= gap;
        await show(ctx, a, [j], [], { pseudoLine: 2, swaps: 1 });
      }
      a[j] = value;
    }
  }
  return a;
}

export async function cocktailSort(input, ctx) {
  const a = input.slice(); let start = 0, end = a.length - 1, changed = true;
  while (changed) {
    changed = false;
    for (let i = start; i < end; i++) {
      const swap = a[i] > a[i + 1];
      await show(ctx, a, [i, i + 1], [i, i + 1], { pseudoLine: 1, comparisons: 1 });
      if (swap) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; changed = true; await show(ctx, a, [i, i + 1], [], { swaps: 1 }); }
    }
    if (!changed) break;
    changed = false; end--;
    for (let i = end; i > start; i--) {
      const swap = a[i - 1] > a[i];
      await show(ctx, a, [i - 1, i], [i - 1, i], { pseudoLine: 2, comparisons: 1 });
      if (swap) { [a[i - 1], a[i]] = [a[i], a[i - 1]]; changed = true; await show(ctx, a, [i - 1, i], [], { swaps: 1 }); }
    }
    start++;
  }
  return a;
}

export async function combSort(input, ctx) {
  const a = input.slice(); let gap = a.length, changed = true;
  while (gap > 1 || changed) {
    gap = Math.max(1, Math.floor(gap / 1.3)); changed = false;
    for (let i = 0; i + gap < a.length; i++) {
      await show(ctx, a, [i, i + gap], [i, i + gap], { pseudoLine: 3, comparisons: 1 });
      if (a[i] > a[i + gap]) { [a[i], a[i + gap]] = [a[i + gap], a[i]]; changed = true; await show(ctx, a, [i, i + gap], [], { swaps: 1 }); }
    }
  }
  return a;
}

export async function gnomeSort(input, ctx) {
  const a = input.slice(); let i = 1;
  while (i < a.length) {
    await show(ctx, a, [i, Math.max(0, i - 1)], [i, Math.max(0, i - 1)], { pseudoLine: 1, comparisons: 1 });
    if (i === 0 || a[i] >= a[i - 1]) i++;
    else { [a[i], a[i - 1]] = [a[i - 1], a[i]]; await show(ctx, a, [i, i - 1], [], { pseudoLine: 2, swaps: 1 }); i--; }
  }
  return a;
}

export async function timSort(input, ctx) {
  const a = input.slice(), run = 16;
  for (let start = 0; start < a.length; start += run) {
    for (let i = start + 1; i < Math.min(start + run, a.length); i++) {
      const value = a[i]; let j = i - 1;
      while (j >= start && a[j] > value) {
        ctx.metrics.comparisons++; a[j + 1] = a[j--]; ctx.metrics.swaps++;
        await show(ctx, a, [j + 1], [], { pseudoLine: 2 });
      }
      a[j + 1] = value;
    }
  }
  for (let width = run; width < a.length; width *= 2) {
    for (let left = 0; left < a.length; left += 2 * width) {
      const mid = Math.min(left + width, a.length), right = Math.min(left + 2 * width, a.length);
      const first = a.slice(left, mid), second = a.slice(mid, right); let i = 0, j = 0, k = left;
      while (i < first.length || j < second.length) {
        const chooseFirst = j >= second.length || (i < first.length && first[i] <= second[j]);
        if (i < first.length && j < second.length) ctx.metrics.comparisons++;
        a[k] = chooseFirst ? first[i++] : second[j++];
        await show(ctx, a, [k++], [], { pseudoLine: 3, swaps: 1 });
      }
    }
  }
  return a;
}

export async function countingSort(input, ctx) {
  const a = input.slice();
  if (a.some(v => !Number.isInteger(v) || v < 0)) throw new Error('Counting Sort requires non-negative integers.');
  if (!a.length) return a;
  const counts = Array(Math.max(...a) + 1).fill(0);
  for (const value of a) counts[value]++;
  let k = 0;
  for (let value = 0; value < counts.length; value++) {
    while (counts[value]-- > 0) {
      a[k] = value;
      await show(ctx, a, [k++], [], { pseudoLine: 3, swaps: 1 });
    }
  }
  return a;
}

export async function radixSort(input, ctx) {
  let a = input.slice();
  if (a.some(v => !Number.isInteger(v) || v < 0)) throw new Error('Radix Sort requires non-negative integers.');
  if (!a.length) return a;
  for (let exp = 1; Math.floor(Math.max(...a) / exp) > 0; exp *= 10) {
    const buckets = Array.from({ length: 10 }, () => []);
    for (const value of a) buckets[Math.floor(value / exp) % 10].push(value);
    a = buckets.flat();
    await show(ctx, a, [], [], { pseudoLine: 2, swaps: a.length });
  }
  return a;
}
