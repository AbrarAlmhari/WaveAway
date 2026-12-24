// Breathing exercise: a 3-second countdown, then inhale / hold / exhale for 4 seconds each
// until the chosen duration (1 to 5 minutes) runs out.
// The wave line follows the phase: it grows on inhale, stays on hold and settles on exhale.

// Keep track of breathing exercise state
let breathingTimer = null;
let remainingTime = 0;
let exerciseActive = false;
let breathingPhase = 'ready'; // ready, inhale, hold, exhale
let phaseTimeout = null;      // pending inhale/hold/exhale switch
let countdownTimer = null;

const PHASE_MS = 4000;

/* ---------- The wave ---------- */
const breathWave = {
  svg: null,
  path: null,
  amp: 0,          // current height of the wave, 0..1
  from: 0,
  to: 0,
  start: 0,
  raf: 0,

  setup() {
    this.svg = document.querySelector('#breathe .breathe-wave');
    this.path = this.svg && this.svg.querySelector('path');
    if (!this.svg) return;
    this.amp = this.idle();
    this.draw();
    window.addEventListener('resize', () => this.draw());
  },

  reduced() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; },
  idle() { return 0.62; },

  // Move to a new height over `ms` milliseconds
  go(target, ms) {
    if (this.reduced()) { cancelAnimationFrame(this.raf); this.amp = exerciseActive ? 0.5 : this.idle(); this.draw(); return; }
    cancelAnimationFrame(this.raf);
    this.from = this.amp;
    this.to = target;
    this.start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - this.start) / ms);
      const eased = 0.5 - Math.cos(Math.PI * p) / 2;
      this.amp = this.from + (this.to - this.from) * eased;
      this.draw();
      if (p < 1) this.raf = requestAnimationFrame(step);
    };
    this.raf = requestAnimationFrame(step);
  },

  set(target) { cancelAnimationFrame(this.raf); this.amp = target; this.draw(); },

  draw() {
    if (!this.svg || !this.svg.isConnected) return;
    const phone = window.matchMedia('(max-width: 899px)').matches;
    const W = Math.max(200, this.svg.clientWidth || 1176);
    const H = phone ? 230 : 340;
    const n = phone ? 4 : 8;
    const stroke = phone ? 18 : 26;
    const max = H / 2 - 24;
    const a = 3 + (max - 3) * this.amp;
    const w = (W + 40) / n, k = w * 0.3642;
    let x = -20, y = H / 2 - a;
    let d = `M${x} ${y}`;
    for (let i = 0; i < n; i++) {
      const y2 = H - y;
      d += `C${(x + k).toFixed(1)} ${y.toFixed(1)} ${(x + w - k).toFixed(1)} ${y2.toFixed(1)} ${(x + w).toFixed(1)} ${y2.toFixed(1)}`;
      x += w;
      y = y2;
    }
    this.svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    this.path.setAttribute('stroke-width', stroke);
    this.path.setAttribute('d', d);
  },
};

// Initialize breathing exercise
function initializeBreathingExercise() {
  const button = document.getElementById('start-breathe');
  const durationSelect = document.getElementById('breathe-duration');
  if (!button || !durationSelect) {
    console.error('Breathing exercise elements not found');
    return;
  }
  breathWave.setup();
  showTime(parseInt(durationSelect.value, 10));

  // One button: Start, which becomes Stop while the exercise runs
  button.addEventListener('click', () => {
    if (exerciseActive) stopBreathingExercise();
    else startBreathingExercise();
  });
  durationSelect.addEventListener('change', () => {
    if (!exerciseActive) showTime(parseInt(durationSelect.value, 10));
  });

  // Leaving the page stops the exercise
  document.addEventListener('tabShown', (e) => {
    if (e.detail.id !== 'breathe' && exerciseActive) stopBreathingExercise();
    if (e.detail.id === 'breathe') breathWave.draw();
  });
}

function showTime(seconds) {
  const timerDisplay = document.querySelector('#breathe .breathe-timer');
  if (!timerDisplay) return;
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function setStage(phase) {
  const stage = document.querySelector('#breathe .breathe-stage');
  if (stage) stage.dataset.phase = phase;
}

// Start breathing exercise
function startBreathingExercise() {
  const durationSelect = document.getElementById('breathe-duration');
  const button = document.getElementById('start-breathe');
  const instruction = document.querySelector('#breathe .breathe-instruction');

  remainingTime = parseInt(durationSelect.value, 10);
  exerciseActive = true;
  breathingPhase = 'ready';
  button.textContent = 'Stop';
  durationSelect.disabled = true;
  setStage('countdown');
  showTime(remainingTime);
  breathWave.go(0, 1200); // flatten while counting down

  // Countdown (3 seconds before the actual exercise)
  let countDown = 3;
  instruction.textContent = `Starting in ${countDown}...`;
  clearInterval(countdownTimer);
  countdownTimer = setInterval(() => {
    if (!exerciseActive) { clearInterval(countdownTimer); return; } // stopped during countdown
    countDown--;
    if (countDown > 0) {
      instruction.textContent = `Starting in ${countDown}...`;
    } else {
      clearInterval(countdownTimer);
      startActualBreathing();
    }
  }, 1000);

  function startActualBreathing() {
    updateBreathingPhase('inhale');
    breathingTimer = setInterval(() => {
      remainingTime--;
      showTime(Math.max(0, remainingTime));
      if (remainingTime <= 0) completeExercise();
    }, 1000);
  }
}

function resetControls() {
  clearTimeout(phaseTimeout);
  phaseTimeout = null;
  clearInterval(countdownTimer);
  if (breathingTimer) {
    clearInterval(breathingTimer);
    breathingTimer = null;
  }
  exerciseActive = false;
  breathingPhase = 'ready';
  const button = document.getElementById('start-breathe');
  const durationSelect = document.getElementById('breathe-duration');
  if (button) button.textContent = 'Start';
  if (durationSelect) durationSelect.disabled = false;
  setStage('ready');
  breathWave.go(breathWave.idle(), 1200);
}

// Stop breathing exercise
function stopBreathingExercise() {
  resetControls();
  remainingTime = 0;
  const instruction = document.querySelector('#breathe .breathe-instruction');
  if (instruction) instruction.textContent = 'Exercise stopped';
  showTime(0);
}

// Complete exercise successfully
function completeExercise() {
  resetControls();
  remainingTime = 0;
  const instruction = document.querySelector('#breathe .breathe-instruction');
  if (instruction) instruction.textContent = 'Great job! Exercise completed.';
  showTime(0);
}

// Update breathing phase (also moves the wave)
function updateBreathingPhase(phase) {
  if (!exerciseActive) return;
  const instruction = document.querySelector('#breathe .breathe-instruction');
  clearTimeout(phaseTimeout);
  breathingPhase = phase;
  setStage(phase);

  switch (phase) {
    case 'inhale':
      instruction.textContent = 'Inhale slowly...';
      breathWave.go(1, PHASE_MS);
      phaseTimeout = setTimeout(() => updateBreathingPhase('hold'), PHASE_MS);
      break;
    case 'hold':
      instruction.textContent = 'Hold...';
      breathWave.set(breathWave.reduced() ? 0.5 : 1);
      phaseTimeout = setTimeout(() => updateBreathingPhase('exhale'), PHASE_MS);
      break;
    case 'exhale':
      instruction.textContent = 'Exhale slowly...';
      breathWave.go(0, PHASE_MS);
      phaseTimeout = setTimeout(() => updateBreathingPhase('inhale'), PHASE_MS);
      break;
  }
}

// Make sure the function is available globally
window.initializeBreathingExercise = initializeBreathingExercise;
