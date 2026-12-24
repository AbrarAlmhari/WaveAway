// Keep track of breathing exercise state
let breathingTimer = null;
let remainingTime = 0;
let exerciseActive = false;
let breathingPhase = 'ready'; // ready, inhale, hold, exhale
let phaseTimeout = null; // pending inhale/hold/exhale switch

// Initialize breathing exercise
function initializeBreathingExercise() {
  console.log('Initializing breathing exercise');
  
  const startButton = document.getElementById('start-breathe');
  const stopButton = document.getElementById('stop-breathe');
  const durationSelect = document.getElementById('breathe-duration');
  
  if (!startButton || !stopButton || !durationSelect) {
    console.error('Breathing exercise elements not found');
    return;
  }
  
  // Add event listeners
  startButton.addEventListener('click', startBreathingExercise);
  stopButton.addEventListener('click', stopBreathingExercise);
  
  console.log('Breathing exercise initialized successfully');
}

// Start breathing exercise
function startBreathingExercise() {
  const durationSelect = document.getElementById('breathe-duration');
  const startButton = document.getElementById('start-breathe');
  const stopButton = document.getElementById('stop-breathe');
  const breatheCircle = document.querySelector('.breathe-circle');
  const instruction = document.querySelector('.breathe-instruction');
  const timerDisplay = document.querySelector('.breathe-timer');
  
  // Get selected duration in seconds
  remainingTime = parseInt(durationSelect.value, 10);
  
  // Disable start button, enable stop button
  startButton.disabled = true;
  stopButton.disabled = false;
  
  // Reset and prepare UI
  exerciseActive = true;
  breathingPhase = 'ready';
  instruction.textContent = 'Get ready...';
  
  // Start countdown (3 seconds before starting the actual exercise)
  let countDown = 3;
  instruction.textContent = `Starting in ${countDown}...`;
  
  const countdownTimer = setInterval(() => {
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
    // Start the actual breathing cycles
    updateBreathingPhase('inhale');
    
    // Update timer display
    updateTimerDisplay();
    
    // Update timer every second
    breathingTimer = setInterval(() => {
      remainingTime--;
      updateTimerDisplay();
      
      if (remainingTime <= 0) {
        completeExercise();
      }
    }, 1000);
  }
  
  // Update timer display
  function updateTimerDisplay() {
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;
    timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
}

// Stop breathing exercise
function stopBreathingExercise() {
  clearTimeout(phaseTimeout);
  phaseTimeout = null;
  if (breathingTimer) {
    clearInterval(breathingTimer);
    breathingTimer = null;
  }
  
  exerciseActive = false;
  remainingTime = 0;
  
  // Reset UI elements
  const startButton = document.getElementById('start-breathe');
  const stopButton = document.getElementById('stop-breathe');
  const breatheCircle = document.querySelector('.breathe-circle');
  const instruction = document.querySelector('.breathe-instruction');
  const timerDisplay = document.querySelector('.breathe-timer');
  
  startButton.disabled = false;
  stopButton.disabled = true;
  
  // Reset animations
  breatheCircle.classList.remove('inhale', 'hold', 'exhale');
  instruction.textContent = 'Exercise stopped';
  timerDisplay.textContent = '00:00';
}

// Complete exercise successfully
function completeExercise() {
  stopBreathingExercise();
  const instruction = document.querySelector('.breathe-instruction');
  instruction.textContent = 'Great job! Exercise completed.';
}

// Update breathing phase
function updateBreathingPhase(phase) {
  if (!exerciseActive) return;
  
  const breatheCircle = document.querySelector('.breathe-circle');
  const instruction = document.querySelector('.breathe-instruction');
  
  clearTimeout(phaseTimeout);
  // Remove all phase classes
  breatheCircle.classList.remove('inhale', 'hold', 'exhale');
  
  // Set new phase
  breathingPhase = phase;
  
  switch (phase) {
    case 'inhale':
      instruction.textContent = 'Inhale slowly...';
      breatheCircle.classList.add('inhale');
      // Move to hold phase after 4 seconds
      phaseTimeout = setTimeout(() => updateBreathingPhase('hold'), 4000);
      break;
      
    case 'hold':
      instruction.textContent = 'Hold...';
      breatheCircle.classList.add('hold');
      // Move to exhale phase after 4 seconds
      phaseTimeout = setTimeout(() => updateBreathingPhase('exhale'), 4000);
      break;
      
    case 'exhale':
      instruction.textContent = 'Exhale slowly...';
      breatheCircle.classList.add('exhale');
      // Move back to inhale after 4 seconds
      phaseTimeout = setTimeout(() => updateBreathingPhase('inhale'), 4000);
      break;
  }
}

// Make sure the function is available globally
window.initializeBreathingExercise = initializeBreathingExercise;