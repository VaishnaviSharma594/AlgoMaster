const meta = (label, time, description, pseudocode) => ({
  label, time, space: 'O(V + E)', stable: null, description,
  pseudocode: pseudocode.map((t, i) => ({ n: i + 1, t })),
});

export const GRAPH_META = {
  bfs: meta('Breadth-First Search', 'O(V + E)', 'Explore a graph level by level using a queue.', ['enqueue the start node', 'dequeue a node and visit its neighbors', 'enqueue each unvisited neighbor']),
  dfs: meta('Depth-First Search', 'O(V + E)', 'Follow each path as far as possible before backtracking.', ['visit the current node', 'choose an unvisited neighbor', 'continue recursively']),
  dijkstra: meta("Dijkstra's Algorithm", 'O((V + E) log V)', 'Find shortest distances from the start node in a non-negative weighted graph.', ['set the start distance to zero', 'select the unvisited node with least distance', 'relax its outgoing edges']),
  bellmanFord: meta('Bellman-Ford', 'O(V × E)', 'Find shortest paths while supporting negative edge weights.', ['initialize distances from the start', 'relax every edge V - 1 times', 'check for a reachable negative cycle']),
};

export function generateGraph(count, width, height, directed = false) {
  const cx = width / 2, cy = height / 2, radius = Math.max(60, Math.min(width, height) * 0.37);
  const nodes = Array.from({ length: count }, (_, id) => {
    const angle = -Math.PI / 2 + 2 * Math.PI * id / count;
    return { id, label: String(id), x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius };
  });
  const displayEdges = [];
  const addEdge = (from, to, weight) => {
    if (!displayEdges.some(edge => edge.from === from && edge.to === to)) displayEdges.push({ from, to, weight });
  };
  for (let i = 0; i < count; i++) addEdge(i, (i + 1) % count, 1 + Math.floor(Math.random() * 9));
  for (let i = 0; i < count; i++) {
    const to = Math.floor(Math.random() * count);
    if (to !== i) addEdge(i, to, 1 + Math.floor(Math.random() * 9));
  }
  if (!directed) displayEdges.slice().forEach(edge => addEdge(edge.to, edge.from, edge.weight));
  return { nodeCount: count, directed, nodes, displayEdges };
}

function neighbors(graph, id) {
  return graph.displayEdges.filter(edge => edge.from === id).map(edge => ({ id: edge.to, weight: edge.weight }));
}

async function emit(ctx, visited, current, distances) {
  await ctx.graphFrame({ visited: [...visited], current, distances: distances ? [...distances] : undefined });
}

export async function bfs(graph, start, _end, ctx) {
  const visited = new Set(), queue = [start];
  while (queue.length) {
    const id = queue.shift();
    if (visited.has(id)) continue;
    visited.add(id); await emit(ctx, visited, id);
    for (const edge of neighbors(graph, id)) if (!visited.has(edge.id)) queue.push(edge.id);
  }
}

export async function dfs(graph, start, _end, ctx) {
  const visited = new Set();
  async function visit(id) {
    if (visited.has(id)) return;
    visited.add(id); await emit(ctx, visited, id);
    for (const edge of neighbors(graph, id)) await visit(edge.id);
  }
  await visit(start);
}

export async function dijkstra(graph, start, end, ctx) {
  const dist = graph.nodes.map(() => Infinity), done = new Set(); dist[start] = 0;
  while (done.size < graph.nodes.length) {
    let current = -1;
    for (let i = 0; i < dist.length; i++) if (!done.has(i) && (current < 0 || dist[i] < dist[current])) current = i;
    if (current < 0 || dist[current] === Infinity) break;
    done.add(current); await emit(ctx, done, current, dist);
    if (current === end) break;
    for (const edge of neighbors(graph, current)) {
      ctx.metrics.comparisons++;
      if (!done.has(edge.id) && dist[current] + edge.weight < dist[edge.id]) dist[edge.id] = dist[current] + edge.weight;
    }
    ctx.syncMetrics();
  }
}

export async function bellmanFord(graph, start, _end, ctx) {
  const dist = graph.nodes.map(() => Infinity); dist[start] = 0;
  for (let pass = 1; pass < graph.nodes.length; pass++) {
    let changed = false;
    for (const edge of graph.displayEdges) {
      ctx.metrics.comparisons++;
      if (dist[edge.from] !== Infinity && dist[edge.from] + edge.weight < dist[edge.to]) {
        dist[edge.to] = dist[edge.from] + edge.weight; changed = true;
      }
    }
    ctx.syncMetrics();
    await emit(ctx, new Set(dist.map((d, i) => Number.isFinite(d) ? i : -1).filter(i => i >= 0)), -1, dist);
    if (!changed) break;
  }
}
