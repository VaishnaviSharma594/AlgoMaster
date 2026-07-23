# Pseudocode Visualization Guide

## Overview

Your Algorithm Visualizer includes a **fully integrated pseudocode visualization system** that displays algorithm pseudocode in the right panel and highlights the current line being executed. This provides excellent educational value by helping users understand what code is actually running at each step.

## How It Works

### 1. **Pseudocode Display Panel**
The pseudocode appears in the right column of the interface:
- **Location**: `Pseudocode` panel in the right sidebar
- **Visual Elements**:
  - Line numbers on the left
  - Pseudocode text in monospace font
  - Current line badge showing "Line N"
  - Smooth scrolling to keep active line visible

### 2. **Synchronization with Execution**

When algorithms run, they call `ctx.frame()` with a `pseudoLine` parameter:

```javascript
await ctx.frame(arr, {
  comparingIndices: [j, j + 1],
  sortedIndices: [...sorted],
  pointers: { i, j },
  pseudoLine: 3,  // ← This highlights line 3 in pseudocode
  explain: `Comparing A[${j}]=${arr[j]} with A[${j + 1}]=${arr[j + 1]}`,
});
```

### 3. **Timeline Integration**

When users scrub through the timeline:
- ✅ Pseudocode line highlighting updates automatically
- ✅ Active line scrolls into view smoothly
- ✅ Line number badge updates in real-time
- ✅ Step explanations sync with pseudocode

## Current Implementation

### Pseudocode Defined For:

#### Sorting Algorithms (13 total)
- ✅ Bubble Sort
- ✅ Selection Sort
- ✅ Insertion Sort
- ✅ Merge Sort
- ✅ Quick Sort
- ✅ Heap Sort
- ✅ Shell Sort
- ✅ Cocktail Sort
- ✅ Comb Sort
- ✅ Gnome Sort
- ✅ Tim Sort
- ✅ Counting Sort
- ✅ Radix Sort

#### Searching Algorithms (7 total)
- ✅ Linear Search
- ✅ Binary Search
- ✅ Jump Search
- ✅ Exponential Search
- ✅ Fibonacci Search
- ✅ Interpolation Search
- ✅ Ternary Search

#### Graph Algorithms (4 total)
- ✅ BFS (Breadth-First Search)
- ✅ DFS (Depth-First Search)
- ✅ Dijkstra's Algorithm
- ✅ Bellman-Ford Algorithm

## File References

### Core Files
| File | Purpose |
|------|---------|
| [index.html](index.html#L476) | Pseudocode panel HTML structure (lines 476-497) |
| [script.js](script.js#L268) | Rendering functions (lines 268-306) |
| [script.js](script.js#L322) | Algorithm change handler (line 322) |
| [script.js](script.js#L803) | Frame rendering sync (lines 803, 811) |
| [style.css](style.css#L1303) | Pseudocode styling (lines 1303-1360) |

### Algorithm Files
| File | Pseudocode Data | Examples |
|------|-----------------|----------|
| [algorithms/sorting.js](algorithms/sorting.js#L401) | SORTING_META object | Lines 401-600+ |
| [algorithms/searching.js](algorithms/searching.js#L203) | SEARCHING_META object | Lines 203+ |
| [algorithms/graph.js](algorithms/graph.js#L294) | GRAPH_META object | Lines 294+ |

## Visual Styling

### CSS Classes
```css
.pseudo-code          /* Container for pseudocode */
.pseudo-line          /* Individual pseudocode line */
.pseudo-line.active   /* Highlighted current line (yellow background) */
.pseudo-line-num      /* Line number (right-aligned) */
.pseudo-line-text     /* Pseudocode text */
.highlight-badge      /* "Line N" badge */
```

### Active Line Highlighting
- **Background**: Yellow/amber with low opacity (`rgba(245, 158, 11, 0.15)`)
- **Text Color**: Bright yellow (`var(--c-yellow)`)
- **Border**: Left border indicator for visual emphasis
- **Animation**: Smooth transitions (400ms)

## How to Add Pseudocode to New Algorithms

### Step 1: Add to Metadata
In your algorithm file (e.g., `algorithms/sorting.js`), add pseudocode to the metadata:

```javascript
export const SORTING_META = {
  myNewSort: {
    label: 'My New Sort',
    stable: true,
    time: 'O(n log n)',
    space: 'O(n)',
    description: 'Description of the algorithm...',
    pseudocode: [  // ← Add this array
      { n: 1, t: 'procedure MY_SORT(A)' },
      { n: 2, t: '  for i ← 0 to n-1 do' },
      { n: 3, t: '    // your algorithm here' },
      { n: 4, t: '  end for' },
      { n: 5, t: 'end procedure' },
    ],
  },
};
```

### Step 2: Sync with Execution
In your algorithm function, call `ctx.frame()` with matching line numbers:

```javascript
export async function myNewSort(arr, ctx) {
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    await ctx.frame(arr, {
      activeIndex: i,
      pseudoLine: 2,  // ← Matches line 2 in pseudocode
      explain: `Processing element at index ${i}`,
    });
    // ... your algorithm logic ...
  }
  return arr;
}
```

### Step 3: Register in REGISTRY
Add your algorithm to the REGISTRY in `script.js`:

```javascript
const REGISTRY = {
  sorting: {
    // ... existing algorithms ...
    myNewSort: { ...SORTING_META.myNewSort, run: myNewSort },
  },
};
```

## Pseudocode Format

### Line Object Structure
```typescript
{
  n: number,      // Line number (1-indexed) — must match pseudoLine value
  t: string,      // Text to display
  kw?: string,    // Optional keyword class (for future syntax highlighting)
}
```

### Example Line Objects
```javascript
// Procedure declaration
{ n: 1, t: 'procedure BUBBLE_SORT(A[0..n-1])' }

// Loop
{ n: 2, t: '  for i ← 0 to n-2 do' }

// Conditional
{ n: 3, t: '    if A[j] > A[j+1] then', kw: 'if' }

// Action
{ n: 4, t: '      swap(A[j], A[j+1])' }

// Comment/blank line
{ n: 5, t: '' }
```

## Best Practices

### ✅ DO:
- Use consistent indentation (2 spaces per level) in pseudocode
- Match `pseudoLine` numbers exactly to the `n` values in pseudocode array
- Use mathematical notation (←, ≤, ≥, ≠, ⌊, ⌋) for readability
- Call `ctx.frame()` at meaningful decision points
- Include step explanations that reference the pseudocode
- Use descriptive variable names in pseudocode

### ❌ DON'T:
- Skip pseudocode for new algorithms
- Use mismatched line numbers (pseudoLine ≠ corresponding n value)
- Create gaps in pseudocode line numbering
- Make pseudocode lines too long (>80 characters)
- Leave pseudoLine undefined when algorithm complexity changes significantly

## Advanced Features

### Auto-Scroll
When the active line changes, the pseudocode panel automatically scrolls to keep the highlighted line visible:
```javascript
el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
```

### Line Badge
The "Line N" badge updates in real-time, showing users which pseudocode line corresponds to the current execution step.

### Timeline Replay
When scrubbing the timeline backward/forward, pseudocode highlighting updates to match the execution state:
```javascript
function restoreFrame(frame) {
  // ... restore visualization ...
  if (frame.opts?.pseudoLine != null) {
    highlightPseudoLine(frame.opts.pseudoLine);
  }
}
```

## Troubleshooting

### Pseudocode not highlighting?
1. ✅ Check that `pseudoLine` value exists in algorithm's frame call
2. ✅ Verify the `pseudoLine` number matches a line `n` in the pseudocode array
3. ✅ Ensure pseudocode array is defined in algorithm metadata
4. ✅ Check browser console for errors

### Line numbers don't match?
1. Count pseudocode lines carefully (starting from 1, not 0)
2. Use consistent numbering (1, 2, 3... no gaps)
3. Match frame calls to the exact line numbers

### Pseudocode panel is empty?
1. Check that algorithm is selected and `updateAlgorithmDetails()` was called
2. Verify pseudocode array exists in REGISTRY entry
3. Ensure DOM element with id="pseudocodeEl" exists

## Educational Impact

The pseudocode visualization helps learners:

📚 **Understand Algorithm Structure**
- See the high-level logic while watching execution
- Connect code to visual array changes

🔍 **Learn Best Practices**
- Study professional pseudocode notation
- Understand algorithm complexity at the structural level

⏱️ **Trace Through Logic**
- Step through algorithms manually
- Verify understanding of algorithm flow

📊 **Compare Approaches**
- See how different algorithms solve the same problem
- Understand trade-offs in algorithm design

## Example: Bubble Sort Execution

When running Bubble Sort:
```
Pseudocode Line 1: procedure BUBBLE_SORT(A[0..n-1])
  ↓ (highlighted when algorithm starts)
Pseudocode Line 2: for i ← 0 to n-2 do
  ↓ (highlighted in first pass)
Pseudocode Line 3: for j ← 0 to n-i-2 do
  ↓ (highlighted when comparing elements)
Pseudocode Line 4: if A[j] > A[j+1] then
  ↓ (highlighted when condition is true)
Pseudocode Line 5: swap(A[j], A[j+1])
  ↓ (highlighted when swap occurs)
  ... and so on ...
```

Each frame call updates the pseudocode highlighting to show exactly which line is being executed!

## Performance Considerations

- Pseudocode rendering is O(n) where n = number of lines
- Highlighting updates are O(1) DOM operations
- Smooth scrolling uses browser optimization
- No performance impact on algorithm execution

## Future Enhancement Ideas

1. **Syntax Highlighting** — Color keywords (if, while, for), variables, operators
2. **Variable Inspection** — Hover over variables to see their current values
3. **Breakpoints** — Set pseudocode breakpoints to pause execution
4. **Multi-line Explanations** — Explain complex pseudocode blocks
5. **Side-by-side Code** — Show actual JavaScript alongside pseudocode
6. **Pseudocode Only Mode** — Hide visualization, focus on understanding code

---

**Status**: ✅ **Fully Implemented**

The pseudocode visualization system is production-ready and actively used during algorithm execution. All major algorithms have detailed pseudocode with proper line synchronization.
