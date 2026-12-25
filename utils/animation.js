export function renderBars(container, pointersRow, indicesRow, values, options = {}) {
  if (!container) return;
  const { active = [], comparing = [], sortedIndices = [], foundIndex = -1, range = [], pivot = -1 } = options;
  const min = Math.min(0, ...values), max = Math.max(1, ...values), span = max - min || 1;
  container.replaceChildren();
  values.forEach((value, index) => {
    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.style.setProperty('--h', `${Math.max(4, ((value - min) / span) * 88 + 8)}%`);
    bar.setAttribute('aria-label', `Index ${index}: ${value}`);
    const label = document.createElement('span');
    label.className = 'bar-value';
    label.textContent = value;
    bar.appendChild(label);
    if (active.includes(index) || index === pivot) bar.classList.add('active');
    if (comparing.includes(index)) bar.classList.add('comparing');
    if (sortedIndices.includes(index)) bar.classList.add('sorted');
    if (index === foundIndex) bar.classList.add('found');
    if (Array.isArray(range) && range.length === 2 && index >= range[0] && index <= range[1]) bar.classList.add('range');
    container.appendChild(bar);
  });
  if (indicesRow) {
    indicesRow.replaceChildren();
    indicesRow.classList.toggle('hidden', !options.showIndices);
    if (options.showIndices) values.forEach((_, i) => {
      const cell = document.createElement('span'); cell.className = 'idx-cell'; cell.textContent = i; indicesRow.appendChild(cell);
    });
  }
  if (pointersRow) {
    pointersRow.replaceChildren();
    pointersRow.classList.toggle('hidden', !options.showPointers || !active.length);
    if (options.showPointers) active.forEach(index => {
      const pointer = document.createElement('span'); pointer.className = 'pointer-cell'; pointer.textContent = `↓ ${index}`; pointersRow.appendChild(pointer);
    });
  }
}

export function renderGraph(canvas, graph, state = {}) {
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  ctx.clearRect(0, 0, width, height);
  ctx.font = '12px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  graph.displayEdges.forEach(edge => {
    const from = graph.nodes[edge.from], to = graph.nodes[edge.to];
    if (!from || !to) return;
    ctx.strokeStyle = state.current === edge.from ? '#22d3ee' : 'rgba(148,163,184,.55)';
    ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(from.x, from.y); ctx.lineTo(to.x, to.y); ctx.stroke();
    const mx = (from.x + to.x) / 2, my = (from.y + to.y) / 2;
    ctx.fillStyle = '#e2e8f0'; ctx.fillText(edge.weight, mx, my);
  });
  graph.nodes.forEach(node => {
    const visited = state.visited?.includes(node.id);
    ctx.beginPath(); ctx.arc(node.x, node.y, 22, 0, Math.PI * 2);
    ctx.fillStyle = node.id === state.current ? '#06b6d4' : visited ? '#10b981' : '#1e3a8a'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.fillText(node.label, node.x, node.y);
    if (state.distances && Number.isFinite(state.distances[node.id])) {
      ctx.fillStyle = '#cbd5e1'; ctx.fillText(String(state.distances[node.id]), node.x, node.y + 34);
    }
  });
}

export function playBeep() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  const context = new AudioContextClass();
  const oscillator = context.createOscillator(), gain = context.createGain();
  oscillator.frequency.value = 440; gain.gain.value = 0.04;
  oscillator.connect(gain); gain.connect(context.destination);
  oscillator.start(); oscillator.stop(context.currentTime + 0.04);
  oscillator.onended = () => context.close();
}
