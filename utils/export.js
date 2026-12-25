function download(content, name, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement('a');
  link.href = url; link.download = name; link.click();
  URL.revokeObjectURL(url);
}

export function exportJSON(data) {
  download(JSON.stringify(data, null, 2), 'algorithm-run.json', 'application/json');
}

export function exportCSV(data) {
  const rows = [['Algorithm', data.algorithm], ['Mode', data.mode], ['Duration (ms)', data.duration],
    ['Comparisons', data.metrics.comparisons], ['Swaps', data.metrics.swaps]];
  download(rows.map(row => row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(',')).join('\r\n'), 'algorithm-run.csv', 'text/csv');
}

export function exportPNG(panel) {
  if (!panel) return;
  const bars = [...panel.querySelectorAll('.bar')];
  const width = Math.max(640, bars.length * 22), height = 420, padding = 28;
  const values = bars.map(bar => Number(bar.querySelector('.bar-value')?.textContent) || 0);
  const max = Math.max(1, ...values), barWidth = (width - padding * 2) / Math.max(1, values.length);
  const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#081225'; ctx.fillRect(0, 0, width, height);
  values.forEach((value, i) => {
    const barHeight = (value / max) * (height - 90);
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(padding + i * barWidth + 2, height - 48 - barHeight, Math.max(2, barWidth - 4), barHeight);
  });
  const link = document.createElement('a'); link.download = 'algorithm-visualization.png';
  link.href = canvas.toDataURL('image/png'); link.click();
}
