document.addEventListener('DOMContentLoaded', () => {
  // Bubble Game Functionality
  const bubbleGame = {
    container: null,
    startButton: null,
    resetButton: null,
    poppedCounter: null,
    timer: null,
    bubbles: [],
    isPlaying: false,
    timeLeft: 60,
    poppedCount: 0,
    gameInterval: null,
    spawnInterval: null,
    maxBubbles: 30, // Maximum number of bubbles to prevent performance issues
    
    initialized: false,

    init: function() {
      if (this.initialized) return; // only wire the buttons once
      // Get all required DOM elements
      this.container = document.getElementById('bubble-container');
      this.startButton = document.getElementById('start-game');
      this.resetButton = document.getElementById('reset-game');
      this.poppedCounter = document.getElementById('bubbles-popped');
      this.timer = document.getElementById('game-time');
      
      // Check if elements exist before continuing
      if (!this.container || !this.startButton || !this.resetButton || !this.poppedCounter || !this.timer) {
        return; // tab not loaded yet; main.js calls initBubbleGame() once it is
      }
      this.initialized = true;
      
      
      // Add event listeners
      this.startButton.addEventListener('click', () => this.startGame());
      this.resetButton.addEventListener('click', () => this.resetGame());
      
      // Initialize game state
      this.resetGame();
      
      // Add just a couple of ambient bubbles (decorative only)
      this.addAmbientBubbles(3);
      
      // Stop the round if the user leaves the page
      document.addEventListener('tabShown', (e) => {
        if (e.detail.id !== 'bubble-game' && this.isPlaying) this.resetGame();
      });
    },
    
    startGame: function() {
      if (this.isPlaying) return;
      
      this.isPlaying = true;
      this.startButton.disabled = true;
      this.timeLeft = 60;
      this.poppedCount = 0;
      this.updateStats();
      
      // Clear existing bubbles except ambient ones
      this.clearGameBubbles();
      
      // Initial set of bubbles
      this.createMultipleBubbles(5);
      
      // Continuous bubble creation
      this.spawnInterval = setInterval(() => {
        if (this.isPlaying) {
          // Only create new bubbles if we haven't reached the maximum
          if (this.bubbles.filter(b => !b.classList.contains('ambient-bubble')).length < this.maxBubbles) {
            const bubblesCount = Math.floor(Math.random() * 2) + 1; // Create 1-2 bubbles
            this.createMultipleBubbles(bubblesCount);
          }
        }
      }, 1500); // Every 1.5 seconds
      
      // Timer countdown
      this.gameInterval = setInterval(() => {
        this.timeLeft--;
        this.updateStats();
        
        if (this.timeLeft <= 0) {
          this.endGame();
        }
      }, 1000);
    },
    
    createMultipleBubbles: function(count) {
      for (let i = 0; i < count; i++) {
        setTimeout(() => {
          this.createBubble();
        }, i * 200); // Stagger the creation by 200ms for a more natural look
      }
    },
    
    createBubble: function() {
      if (!this.isPlaying || !this.container) return;
      
      // Create bubble element (a real button, in one of three colours)
      const bubble = document.createElement('button');
      bubble.type = 'button';
      bubble.className = `bubble bubble--${(this.created = (this.created || 0) + 1) % 3}`;
      bubble.setAttribute('aria-label', 'Pop bubble');
      
      // Random size between 40 and 80px
      const size = Math.floor(Math.random() * 40) + 40;
      bubble.style.width = `${size}px`;
      bubble.style.height = `${size}px`;
      
      // Calculate random position - keep bubbles within container width
      const maxX = this.container.clientWidth - size;
      const posX = Math.floor(Math.random() * maxX);
      
      // Position bubble at the bottom of the container initially
      bubble.style.left = `${posX}px`;
      bubble.style.bottom = '0px';
      
      // Random float animation - controls the side-to-side movement
      const animationDuration = Math.random() * 3 + 4; // 4-7 seconds
      bubble.style.animationDuration = `${animationDuration}s`;
      
      // Add bubble to DOM
      this.container.appendChild(bubble);
      this.bubbles.push(bubble);
      
      // Make the bubbles clickable
      bubble.addEventListener('click', (e) => {
        // Prevent the click from propagating to elements underneath
        e.stopPropagation();
        
        if (!bubble.classList.contains('pop')) {
          bubble.classList.add('pop');
          
          // Play pop sound with random pitch
          this.playPopSound();
          
          // Increment counter
          this.poppedCount++;
          this.updateStats();
          
          // Remove bubble after pop animation
          setTimeout(() => {
            if (bubble.parentNode === this.container) {
              bubble.remove();
              // Remove from bubbles array
              const index = this.bubbles.indexOf(bubble);
              if (index > -1) {
                this.bubbles.splice(index, 1);
              }
            }
          }, 300);
        }
      });
      
      // Animate bubble rising
      let bottom = 0;
      const speed = 1 + Math.random() * 0.5; // Random speed 1-1.5px per frame
      const moveInterval = setInterval(() => {
        if (!this.isPlaying || !bubble.parentNode) {
          clearInterval(moveInterval);
          return;
        }
        
        if (bubble.classList.contains('pop')) return;
        bottom += speed;
        bubble.style.bottom = `${bottom}px`;
        
        // Remove bubble when it reaches the top
        if (bottom > this.container.clientHeight) {
          clearInterval(moveInterval);
          if (bubble.parentNode === this.container) {
            bubble.remove();
            // Remove from bubbles array
            const index = this.bubbles.indexOf(bubble);
            if (index > -1) {
              this.bubbles.splice(index, 1);
            }
          }
        }
      }, 16); 
    },
    
    playPopSound: function() {
      // Create a simple pop sound with the Web Audio API (one shared context)
      try {
        if (!this.audioContext) this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const audioContext = this.audioContext;
        if (audioContext.state === 'suspended') audioContext.resume();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        // Random pitch for variety
        oscillator.frequency.value = 400 + Math.random() * 600;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.2);
      } catch (e) {
        // Silently fail if audio context isn't supported
        console.log("Audio not supported", e);
      }
    },
    
    updateStats: function() {
      // Update UI with current stats
      this.poppedCounter.textContent = this.poppedCount;
      this.timer.textContent = this.timeLeft;
    },
    
    endGame: function() {
      // Clean up game state
      clearInterval(this.gameInterval);
      clearInterval(this.spawnInterval);
      this.isPlaying = false;
      this.startButton.disabled = false;
      
      // Clear game bubbles but keep ambient ones
      this.clearGameBubbles();
      
      // Show result in a nicer way than an alert
      this.showGameOverMessage();
    },
    
    showGameOverMessage: function() {
      const resultOverlay = document.createElement('div');
      resultOverlay.className = 'result-overlay';
      resultOverlay.setAttribute('role', 'status');
      
      const resultBox = document.createElement('div');
      resultBox.className = 'result-box';
      
      const resultText = document.createElement('h2');
      resultText.textContent = `Game over! You popped ${this.poppedCount} ${this.poppedCount === 1 ? 'bubble' : 'bubbles'}.`;
      
      const closeButton = document.createElement('button');
      closeButton.type = 'button';
      closeButton.className = 'btn btn-light';
      closeButton.textContent = 'Close';
      closeButton.addEventListener('click', () => {
        resultOverlay.remove();
      });
      
      resultBox.appendChild(resultText);
      resultBox.appendChild(closeButton);
      resultOverlay.appendChild(resultBox);
      
      this.container.appendChild(resultOverlay);
      
      // Auto-remove after 5 seconds
      setTimeout(() => {
        if (resultOverlay.parentNode === this.container) {
          resultOverlay.remove();
        }
      }, 5000);
    },
    
    clearGameBubbles: function() {
      // Remove all non-ambient bubble elements
      this.bubbles.forEach(bubble => {
        if (bubble.parentNode === this.container && !bubble.classList.contains('ambient-bubble')) {
          bubble.remove();
        }
      });
      
      // Keep only ambient bubbles in the array
      this.bubbles = this.bubbles.filter(bubble => bubble.classList.contains('ambient-bubble'));
      
      //make sure all game bubbles are gone
      const gameBubbles = this.container.querySelectorAll('.bubble:not(.ambient-bubble)');
      gameBubbles.forEach(bubble => bubble.remove());
    },
    
    clearAllBubbles: function() {
      // Remove all bubble elements including ambient ones
      this.bubbles.forEach(bubble => {
        if (bubble.parentNode === this.container) {
          bubble.remove();
        }
      });
      this.bubbles = [];
      
      // Extra cleanup
      const allBubbles = this.container.querySelectorAll('.bubble');
      allBubbles.forEach(bubble => bubble.remove());
    },
    
    resetGame: function() {
      // Reset game state
      clearInterval(this.gameInterval);
      clearInterval(this.spawnInterval);
      this.isPlaying = false;
      this.startButton.disabled = false;
      this.timeLeft = 60;
      this.poppedCount = 0;
      this.updateStats();
      
      // Clear all bubbles
      this.clearAllBubbles();
      
      // Re-add ambient bubbles
      this.addAmbientBubbles(3);
    },
    
    addAmbientBubbles: function(count) {
      // Add decoration
      for (let i = 0; i < count; i++) {
        const ambientBubble = document.createElement('div');
        ambientBubble.className = 'bubble ambient-bubble';
        ambientBubble.setAttribute('aria-hidden', 'true');
        
        const size = Math.floor(Math.random() * 20) + 15;
        ambientBubble.style.width = `${size}px`;
        ambientBubble.style.height = `${size}px`;
        
        const containerWidth = this.container.clientWidth;
        const containerHeight = this.container.clientHeight;
        
        const posX = Math.floor(Math.random() * containerWidth);
        const posY = Math.floor(Math.random() * containerHeight);
        
        ambientBubble.style.left = `${posX}px`;
        ambientBubble.style.bottom = `${posY}px`;
        
        // Add slow animation for ambient bubbles
        ambientBubble.style.animationDuration = (8 + Math.random() * 4) + 's';
        
        this.container.appendChild(ambientBubble);
        this.bubbles.push(ambientBubble);
      }
    }
  };

  // Make the initialization function available globally
  window.initBubbleGame = function() {
    bubbleGame.init();
  };
});