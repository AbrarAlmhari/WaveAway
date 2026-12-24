
function initQuranModeSwitching() {
  console.log("Initializing Quran mode switching functionality");
  

  const modeBtns = document.querySelectorAll('.quran-mode-btn');
  
  // Get mode containers
  const readMode = document.getElementById('read-mode');
  const listenMode = document.getElementById('listen-mode');
  
  console.log(`Found ${modeBtns.length} mode buttons`);
  
  // Attach event listeners to mode buttons
  modeBtns.forEach(btn => {
    // Remove any existing event listeners by cloning and replacing
    const newBtn = btn.cloneNode(true);
    if (btn.parentNode) {
      btn.parentNode.replaceChild(newBtn, btn);
    }
    
    newBtn.addEventListener('click', function() {
      // Get mode from data attribute
      const mode = this.getAttribute('data-mode');
      console.log(`Switching to ${mode} mode`);
      
      // Update active button state
      modeBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      
      // Hide all mode containers first
      document.querySelectorAll('.quran-mode').forEach(container => {
        container.classList.remove('active');
      });
      
      // Show the selected mode container
      const selectedMode = document.getElementById(`${mode}-mode`);
      if (selectedMode) {
        selectedMode.classList.add('active');
        console.log(`${mode} mode activated successfully`);
        
        // If switching to listen mode, ensure YouTube API is loaded
        if (mode === 'listen') {
          ensureYouTubeAPILoaded();
        }
      } else {
        console.error(`Could not find ${mode}-mode element`);
      }
    });
  });
}

// Make sure YouTube API is loaded for listen mode
function ensureYouTubeAPILoaded() {
  if (typeof YT === 'undefined' || !YT.loaded) {
    console.log("Loading YouTube API");
    
    // Check if YouTube API script is already added
    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      const tag = document.createElement('script');
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }
  } else {
    console.log("YouTube API already loaded");
  }
}

// Function to be called when the component is initialized
function setupQuranModeSwitching() {
  console.log("Setting up Quran mode switching");
  
  // Wait a small amount of time to ensure the DOM is fully loaded
  setTimeout(initQuranModeSwitching, 100);
}

// Make the initialization function available globally
window.initQuranModeSwitching = initQuranModeSwitching;
window.setupQuranModeSwitching = setupQuranModeSwitching;

// If the document is already loaded, initialize now
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  setTimeout(initQuranModeSwitching, 100);
} else {
  // Otherwise wait for DOMContentLoaded
  document.addEventListener('DOMContentLoaded', initQuranModeSwitching);
}