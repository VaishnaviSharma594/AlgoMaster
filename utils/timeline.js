export class Timeline {
  constructor() { this._frames = []; this.cursor = -1; }
  get length() { return this._frames.length; }
  get atStart() { return this.cursor <= 0; }
  get atEnd() { return this.cursor >= this._frames.length - 1; }
  get progress() { return this._frames.length <= 1 ? (this._frames.length ? 1 : 0) : Math.max(0, this.cursor) / (this._frames.length - 1); }
  record(frame) { this._frames.push(frame); this.cursor = this._frames.length - 1; }
  clear() { this._frames = []; this.cursor = -1; }
  current() { return this._frames[this.cursor] || null; }
  back() { if (this.cursor > 0) this.cursor--; return this.current(); }
  forward() { if (this.cursor < this._frames.length - 1) this.cursor++; return this.current(); }
  seek(index) { if (this._frames.length) this.cursor = Math.max(0, Math.min(this._frames.length - 1, index)); return this.current(); }
}

export class ExecutionController {
  constructor(getDelay) {
    this.getDelay = getDelay;
    this.paused = false;
    this.stepMode = false;
    this.stopped = false;
    this.stepResolver = null;
    this.pauseResolvers = [];
  }
  setStepMode(enabled) { this.stepMode = enabled; }
  togglePause() {
    this.paused = !this.paused;
    if (!this.paused) this.pauseResolvers.splice(0).forEach(resolve => resolve());
  }
  nextStep() { if (this.stepResolver) { const resolve = this.stepResolver; this.stepResolver = null; resolve(); } }
  stop() {
    this.stopped = true;
    this.nextStep();
    this.pauseResolvers.splice(0).forEach(resolve => resolve());
  }
  async tick() {
    if (this.stopped) throw new Error('Execution stopped');
    if (this.stepMode) await new Promise(resolve => { this.stepResolver = resolve; });
    else if (this.paused) await new Promise(resolve => this.pauseResolvers.push(resolve));
    else await new Promise(resolve => setTimeout(resolve, Math.max(0, this.getDelay())));
    if (this.stopped) throw new Error('Execution stopped');
  }
}
