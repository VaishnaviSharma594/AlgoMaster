# Algo Master — Advanced Algorithm Visualizer

An interactive, real-time visualization platform for learning and understanding complex algorithms. Watch sorting, searching, and graph algorithms come to life with detailed step-by-step execution, metrics tracking, and rich visual feedback.

## ✨ Features

- **Real-time Visualization** — See algorithms execute step-by-step with smooth animations
- **13 Sorting Algorithms** — Bubble, Selection, Insertion, Merge, Quick, Heap, Shell, Cocktail, Comb, Gnome, Tim, Counting, and Radix Sort
- **7 Searching Algorithms** — Linear, Binary, Jump, Exponential, Fibonacci, Interpolation, and Ternary Search
- **4 Graph Algorithms** — BFS, DFS, Dijkstra, and Bellman-Ford with interactive graph editing
- **Performance Metrics** — Track comparisons, swaps, time, and execution steps
- **Step-by-Step Execution** — Pause, resume, and navigate through each algorithm step with detailed explanations
- **Timeline Playback** — Scrub through the entire execution history
- **Customizable Input** — Generate random arrays, use custom arrays, or configure graph properties
- **Visual Controls** — Show/hide indices and pointers, adjust animation speed
- **Sound Effects** — Optional audio feedback for algorithm operations
- **Dark Theme** — Modern, professional dark interface with glass-morphism design
- **Data Export** — Export run data as JSON, CSV, or PNG screenshots
- **Algorithm Comparison** — Side-by-side comparison of different algorithms

## 🎯 Supported Algorithms

### Sorting Algorithms
| Algorithm | Time Complexity | Space Complexity | Best For |
|-----------|-----------------|------------------|----------|
| Bubble Sort | O(n²) | O(1) | Educational |
| Selection Sort | O(n²) | O(1) | Educational |
| Insertion Sort | O(n²) | O(1) | Small arrays |
| Merge Sort | O(n log n) | O(n) | Stable sorting |
| Quick Sort | O(n log n) avg | O(log n) | General purpose |
| Heap Sort | O(n log n) | O(1) | Guaranteed performance |
| Shell Sort | O(n log n) | O(1) | Gap-based sorting |
| Cocktail Sort | O(n²) | O(1) | Bidirectional |
| Comb Sort | O(n log n) avg | O(1) | Optimization of bubble |
| Gnome Sort | O(n²) | O(1) | Educational |
| Tim Sort | O(n log n) | O(n) | Hybrid approach |
| Counting Sort | O(n+k) | O(k) | Non-comparative |
| Radix Sort | O(nk) | O(n+k) | Integer sorting |

### Searching Algorithms
- **Linear Search** — Sequential search, O(n)
- **Binary Search** — Sorted array search, O(log n)
- **Jump Search** — Block-based search, O(√n)
- **Exponential Search** — Doubling-based search, O(log n)
- **Fibonacci Search** — Fibonacci-based partitioning, O(log n)
- **Interpolation Search** — Value-based distribution, O(log log n) avg
- **Ternary Search** — Divide into three parts, O(log₃ n)

### Graph Algorithms
- **BFS (Breadth-First Search)** — Level-by-level traversal
- **DFS (Depth-First Search)** — Recursive depth-first traversal
- **Dijkstra** — Shortest path for weighted graphs
- **Bellman-Ford** — Single-source shortest path with negative weights

## 📁 Project Structure

```
AlgorithmVisualizer/
├── index.html              # Main HTML entry point
├── script.js              # Main application controller
├── style.css              # Professional dark theme stylesheet
├── algorithms/
│   ├── sorting.js         # All 13 sorting algorithms
│   ├── searching.js       # All 7 searching algorithms
│   └── graph.js           # All 4 graph algorithms
├── utils/
│   ├── animation.js       # Rendering and visual effects
│   ├── timeline.js        # Step-by-step execution controller
│   └── export.js          # Data export functionality
└── README.md              # This file
```

## 🚀 Getting Started

### Requirements
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No external dependencies or frameworks required

### Installation
1. Clone or download the project
2. Open `index.html` in your web browser
3. Start exploring!

```bash
# Or use a local server for better performance
python -m http.server 8000
# Then visit http://localhost:8000
```

## 💡 How to Use

### Running an Algorithm
1. **Select Mode** — Choose between Sorting, Searching, or Graph
2. **Choose Algorithm** — Select from the algorithm dropdown
3. **Configure Input** — Generate random data or enter custom values
4. **Adjust Settings** — Control speed, array size, and visual options
5. **Execute** — Click Start to begin the visualization

### Controls
- **Speed Slider** — Adjust animation speed (0.5x - 4x)
- **Array Size** — Set number of elements (5-100)
- **Show Indices** — Display array index numbers
- **Show Pointers** — Show variable pointers (i, j, etc.)
- **Sound** — Toggle audio feedback
- **Step Mode** — Manual step-through execution

### Timeline Navigation
- **Previous/Next** — Navigate frame by frame
- **Replay** — Restart from beginning
- **Scrub Bar** — Jump to any point in execution

### Export Options
- **JSON Export** — Complete execution data including metrics
- **CSV Export** — Metrics data for analysis
- **PNG Export** — Screenshot of current visualization state

## 🎨 Customization

### Theme
Click the theme button to toggle between dark and light modes.

### Array Input
- **Generate** — Create random array with current size
- **Custom Input** — Enter comma-separated values (e.g., "5,2,8,1,9")

### Graph Configuration
- **Node Count** — Set number of vertices (2-10)
- **Directed Graph** — Toggle between directed/undirected
- **Edit Edges** — Click nodes to add edges, right-click to remove

## 📊 Metrics Tracked

- **Comparisons** — Number of element comparisons made
- **Swaps** — Number of element exchanges (sorting only)
- **Time** — Actual execution time in milliseconds
- **Steps** — Number of algorithm iterations

## 🔧 Technical Stack

- **Language** — Vanilla JavaScript (ES6+)
- **HTML** — Semantic markup with accessibility features
- **CSS** — Modern CSS3 with custom properties and glass-morphism
- **Architecture** — Modular ES6 imports
- **Rendering** — HTML Canvas (for graphs) and DOM elements
- **Animation** — RequestAnimationFrame with frame-based control

## 🎓 Educational Value

This visualizer helps learners:
- Understand algorithm behavior visually
- Compare performance across different algorithms
- Learn time and space complexity in practice
- Explore edge cases and best/worst-case scenarios
- Experiment with different input sizes and configurations

## 🐛 Known Limitations

- Graph visualization works best with 2-10 nodes
- Very large arrays (>100 elements) may experience performance slowdown
- Some mobile browsers may have limited canvas rendering support

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Contributions are welcome! To add new algorithms:
1. Create functions in the appropriate algorithm file
2. Add metadata (name, complexity, description)
3. Include frame() calls with pseudocode line numbers
4. Register in the REGISTRY object in script.js

## 📞 Support

For issues or suggestions, please review the code comments and algorithm implementations in their respective files.

---

Built with ❤️ for algorithm enthusiasts and students learning computer science fundamentals.
