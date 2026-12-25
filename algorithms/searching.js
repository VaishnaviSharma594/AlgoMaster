const meta = (label, time, description, pseudocode) => ({
  label, time, space: 'O(1)', stable: null, description,
  pseudocode: pseudocode.map((t, i) => ({ n: i + 1, t })),
});

export const SEARCHING_META = {
  linearSearch: meta('Linear Search', 'O(n)', 'Check each array element in order until the target is found.', ['for each index from left to right', 'compare the value with the target', 'return the matching index']),
  binarySearch: meta('Binary Search', 'O(log n)', 'Sort the input, then halve the remaining search interval at each step.', ['sort values in ascending order', 'inspect the middle value', 'discard the half that cannot contain the target']),
  jumpSearch: meta('Jump Search', 'O(√n)', 'Sort the input and jump by square-root-sized blocks before scanning one block.', ['sort values in ascending order', 'jump across blocks while values are smaller', 'scan the matching block']),
  exponentialSearch: meta('Exponential Search', 'O(log n)', 'Sort the input, expand a search bound exponentially, then binary search that range.', ['sort values in ascending order', 'double the bound until it reaches the target range', 'binary-search the bounded range']),
  fibonacciSearch: meta('Fibonacci Search', 'O(log n)', 'Sort the input and use Fibonacci-sized offsets to narrow the search interval.', ['sort values in ascending order', 'probe using Fibonacci offsets', 'narrow the range until found']),
  interpolationSearch: meta('Interpolation Search', 'O(log log n) avg', 'Sort the input and estimate a likely position from the target value.', ['sort values in ascending order', 'estimate position from endpoint values', 'adjust the range around the estimate']),
  ternarySearch: meta('Ternary Search', 'O(log₃ n)', 'Sort the input and repeatedly divide the search range into three parts.', ['sort values in ascending order', 'inspect two one-third positions', 'keep the subrange that can contain the target']),
};

async function inspect(ctx, values, indices, pseudoLine = 2) {
  ctx.metrics.comparisons++;
  ctx.syncMetrics();
  await ctx.frame(values, { active: indices, comparing: indices, pseudoLine });
}

function sortedCopy(values) {
  return values.slice().sort((a, b) => a - b);
}

export async function linearSearch(input, target, ctx) {
  const values = input.slice();
  for (let i = 0; i < values.length; i++) {
    await inspect(ctx, values, [i]);
    if (values[i] === target) return { index: i, values };
  }
  return { index: -1, values };
}

export async function binarySearch(input, target, ctx) {
  const values = sortedCopy(input);
  await ctx.frame(values, { pseudoLine: 1, explain: 'Binary search requires sorted values; the input has been sorted.' });
  let lo = 0, hi = values.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    await inspect(ctx, values, [mid], 2);
    if (values[mid] === target) return { index: mid, values };
    if (values[mid] < target) lo = mid + 1; else hi = mid - 1;
  }
  return { index: -1, values };
}

export async function jumpSearch(input, target, ctx) {
  const values = sortedCopy(input);
  await ctx.frame(values, { pseudoLine: 1, explain: 'Jump search requires sorted values; the input has been sorted.' });
  const step = Math.max(1, Math.floor(Math.sqrt(values.length)));
  let start = 0, end = step;
  while (start < values.length && values[Math.min(end, values.length) - 1] < target) {
    await inspect(ctx, values, [Math.min(end, values.length) - 1], 2);
    start = end; end += step;
  }
  for (let i = start; i < Math.min(end, values.length); i++) {
    await inspect(ctx, values, [i], 3);
    if (values[i] === target) return { index: i, values };
    if (values[i] > target) break;
  }
  return { index: -1, values };
}

export async function exponentialSearch(input, target, ctx) {
  const values = sortedCopy(input);
  await ctx.frame(values, { pseudoLine: 1, explain: 'Exponential search requires sorted values; the input has been sorted.' });
  if (!values.length) return { index: -1, values };
  let bound = 1;
  while (bound < values.length && values[bound] < target) {
    await inspect(ctx, values, [bound], 2); bound *= 2;
  }
  let lo = Math.floor(bound / 2), hi = Math.min(bound, values.length - 1);
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    await inspect(ctx, values, [mid], 3);
    if (values[mid] === target) return { index: mid, values };
    if (values[mid] < target) lo = mid + 1; else hi = mid - 1;
  }
  return { index: -1, values };
}

export async function fibonacciSearch(input, target, ctx) {
  const values = sortedCopy(input);
  await ctx.frame(values, { pseudoLine: 1, explain: 'Fibonacci search requires sorted values; the input has been sorted.' });
  let fib2 = 0, fib1 = 1, fib = fib1 + fib2;
  while (fib < values.length) { fib2 = fib1; fib1 = fib; fib = fib1 + fib2; }
  let offset = -1;
  while (fib > 1) {
    const i = Math.min(offset + fib2, values.length - 1);
    await inspect(ctx, values, [i], 2);
    if (values[i] < target) { fib = fib1; fib1 = fib2; fib2 = fib - fib1; offset = i; }
    else if (values[i] > target) { fib = fib2; fib1 -= fib2; fib2 = fib - fib1; }
    else return { index: i, values };
  }
  if (fib1 && values[offset + 1] === target) return { index: offset + 1, values };
  return { index: -1, values };
}

export async function interpolationSearch(input, target, ctx) {
  const values = sortedCopy(input);
  await ctx.frame(values, { pseudoLine: 1, explain: 'Interpolation search requires sorted values; the input has been sorted.' });
  let lo = 0, hi = values.length - 1;
  while (lo <= hi && target >= values[lo] && target <= values[hi]) {
    if (values[lo] === values[hi]) {
      await inspect(ctx, values, [lo], 2);
      return { index: values[lo] === target ? lo : -1, values };
    }
    const pos = lo + Math.floor(((target - values[lo]) * (hi - lo)) / (values[hi] - values[lo]));
    await inspect(ctx, values, [pos], 2);
    if (values[pos] === target) return { index: pos, values };
    if (values[pos] < target) lo = pos + 1; else hi = pos - 1;
  }
  return { index: -1, values };
}

export async function ternarySearch(input, target, ctx) {
  const values = sortedCopy(input);
  await ctx.frame(values, { pseudoLine: 1, explain: 'Ternary search requires sorted values; the input has been sorted.' });
  let lo = 0, hi = values.length - 1;
  while (lo <= hi) {
    const third = Math.floor((hi - lo) / 3), m1 = lo + third, m2 = hi - third;
    await inspect(ctx, values, [m1, m2], 2);
    if (values[m1] === target) return { index: m1, values };
    if (values[m2] === target) return { index: m2, values };
    if (target < values[m1]) hi = m1 - 1;
    else if (target > values[m2]) lo = m2 + 1;
    else { lo = m1 + 1; hi = m2 - 1; }
  }
  return { index: -1, values };
}
