document.addEventListener('DOMContentLoaded', function() {
  loadTabContent();
  setupTabButtons();
  initializeActiveTab();
  
  // Load the quotes component
  loadQuotesComponent();

  if (typeof initializeAvatarFunctionality === 'function') {
    initializeAvatarFunctionality();
  }

  // Apply saved theme settings on page load
  applyThemeFromStorage();
  
  // Make sure the stress test runs on page load - FIXED
  // Give it a small delay to ensure other elements are loaded
  setTimeout(() => {
    if (typeof window.showStressTest === 'function') {
      window.showStressTest();
    } else {
      console.warn('Stress test function not available yet');
      // If the function is not available, load the script dynamically
      loadScript('JS/stress-test.js', function() {
        if (typeof window.showStressTest === 'function') {
          window.showStressTest();
        } else {
          console.error('Failed to load stress test functionality');
        }
      });
    }
  }, 500);
});

// Helper function to load scripts dynamically
function loadScript(url, callback) {
  const script = document.createElement('script');
  script.src = url;
  script.onload = callback;
  script.onerror = function() {
    console.error('Failed to load script:', url);
  };
  document.head.appendChild(script);
}

// Load all tab content
function loadTabContent() {
  const tabIds = ['mood-tracker', 'journal', 'audio-player', 'chat', 'bubble-game', 'quran', 'breathe'];
  tabIds.forEach(id => loadComponentContent(id));
}

// Load quotes component separately
function loadQuotesComponent() {
  const quotesContainer = document.createElement('div');
  quotesContainer.id = 'quotes';
  quotesContainer.className = 'quotes-section';
  
  // Insert after welcome banner
  const welcomeBanner = document.getElementById('welcome-banner');
  if (welcomeBanner && welcomeBanner.parentNode) {
    welcomeBanner.parentNode.insertBefore(quotesContainer, welcomeBanner.nextSibling);
    
    loadComponentContent('quotes');
  } else {
    console.error('Welcome banner not found, cannot load quotes component');
  }
}

// Load individual tab content
function loadComponentContent(tabId) {
  // Check if there's a content container for this tab
  let contentContainer = document.getElementById(tabId);
  
  // If container doesn't exist, create it for the breathe component
  if (!contentContainer && tabId === 'breathe') {
    contentContainer = document.createElement('div');
    contentContainer.id = 'breathe';
    contentContainer.className = 'tab-content';
    
    // Find the tab container and append our new div
    const tabContainer = document.querySelector('.tab-container');
    if (tabContainer) {
      tabContainer.appendChild(contentContainer);
    } else {
      console.error('Tab container not found');
      return;
    }
  } else if (!contentContainer) {
    console.error(`Content container #${tabId} not found`);
    return;
  }

  const htmlFile = `components/${tabId}.html`;

  fetch(htmlFile)
    .then(response => {
      if (!response.ok) throw new Error(`Failed to load ${htmlFile}`);
      return response.text();
    })
    .then(html => {
      contentContainer.innerHTML = html;
      contentContainer.dataset.loaded = "true";
      if (contentContainer.classList.contains('active')) {
        setTimeout(() => initializeComponent(tabId), 100);
      } else if (tabId === 'quotes') {
        // Always initialize quotes component when loaded
        setTimeout(() => initializeComponent(tabId), 100);
      }
    })
    .catch(error => {
      console.error(`Error loading ${tabId}:`, error);
      contentContainer.innerHTML = `<div class="error">Error loading ${tabId}. Please refresh the page.</div>`;
    });
}

// Set up tab buttons
function setupTabButtons() {
  const tabButtons = document.querySelectorAll('.tab-btn');

  tabButtons.forEach(button => {
    button.addEventListener('click', function() {
      const tabId = this.getAttribute('data-tab');
      switchTab(tabId);
    });
  });
}

// Switch tab and initialize if needed
function switchTab(tabId) {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(btn => btn.classList.remove('active'));
  tabContents.forEach(content => content.classList.remove('active'));

  const activeBtn = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
  const activeContent = document.getElementById(tabId);

  if (activeBtn) activeBtn.classList.add('active');
  if (activeContent) {
    activeContent.classList.add('active');

    if (activeContent.dataset.loaded) {
      initializeComponent(tabId);
    } else {
      // If not loaded yet, wait until content is fetched
      loadComponentContent(tabId);
    }
  }
}

// Initialize specific component
function initializeComponent(componentId) {
  console.log(`Initializing component: ${componentId}`);

  const event = new CustomEvent('componentLoaded', { 
    detail: { 
      id: componentId 
    }
  });
  document.dispatchEvent(event);

  switch(componentId) {
    case 'mood-tracker':
      if (typeof initializeMoodTracker === 'function') {
        initializeMoodTracker();
      }
      break;
    case 'journal':
      if (typeof initializeJournal === 'function') {
        initializeJournal();
      }
      break;
    case 'audio-player':
      // No need to define initializeAudioPlayer here as it's handled in audio-player.js
      // Just dispatch event and let audio-player.js handle initialization
      console.log('Audio Player component loaded - dispatching event');
      break;
    case 'chat':
      if (typeof initializeChat === 'function') {
        initializeChat();
      }
      break;
    case 'bubble-game':
      if (typeof initializeBubbleGame === 'function') {
        window.initBubbleGame();
      }
      break;
    case 'quran':
      if (typeof initializeQuran === 'function') {
        initializeQuran();
      }
      break;
    case 'quotes':
      if (typeof window.initializeQuotes === 'function') {
        window.initializeQuotes();
      }
      break;
    case 'breathe':
      console.log('Initializing breathe component from main.js');
      if (typeof window.initializeBreathingExercise === 'function') {
        console.log('Calling initializeBreathingExercise from main.js');
        window.initializeBreathingExercise();
      } else {
        console.error('initializeBreathingExercise function not available in global scope');
        // Try to load it dynamically
        loadScript('JS/breathe.js', function() {
          if (typeof window.initializeBreathingExercise === 'function') {
            window.initializeBreathingExercise();
          } else {
            console.error('Failed to load breathing exercise functionality');
          }
        });
      }
      break;
    default:
      console.warn(`No initialization function for ${componentId}`);
  }
}


function initializeMoodTracker() {
  console.log('Mood Tracker initialized');
  // Add your specific mood tracker setup here
}

function initializeChat() {
  console.log('Chat initialized');
  
  const chatMessages = document.getElementById('chat-messages');
  const messageInput = document.getElementById('message-input');
  const sendBtn = document.getElementById('send-btn');
  const typingIndicator = document.getElementById('typing-indicator');
  
  // Check if elements exist
  if (!chatMessages || !messageInput || !sendBtn) {
    console.error('Chat elements not found');
    return;
  }
  
  // Send message when button is clicked
  sendBtn.addEventListener('click', sendMessage);
  
  // Send message when Enter key is pressed
  messageInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });

  function sendMessage() {
    const message = messageInput.value.trim();
    if (message !== '') {
      // Add user message
      addMessage(message, 'user-message');
      
      // Clear input field
      messageInput.value = '';
      
      // Show typing indicator
      if (typingIndicator) {
        typingIndicator.style.display = 'block';
      }
      
      // Simulate AI response (replace with actual API call if you have one)
      setTimeout(() => {
        // Hide typing indicator
        if (typingIndicator) {
          typingIndicator.style.display = 'none';
        }
        
        // Show AI response
        processUserMessage(message);
      }, 1500); // Simulated typing delay
    }
  }

  function processUserMessage(message) {
    // This is where you would integrate with your actual AI service
    // For now, we'll use some simple responses
    
    const lowerMessage = message.toLowerCase();
    let response = "";
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      response = "Hello! How are you feeling today?";
    } else if (lowerMessage.includes('sad') || lowerMessage.includes('depressed')) {
      response = "I'm sorry to hear you're feeling down. Would you like to talk about what's bothering you?";
    } else if (lowerMessage.includes('anxious') || lowerMessage.includes('stressed')) {
      response = "Anxiety can be challenging. Have you tried any relaxation techniques today? Our Relaxing Audio section might help.";
    } else if (lowerMessage.includes('happy') || lowerMessage.includes('good')) {
      response = "I'm glad to hear you're doing well! What positive things happened today?";
    } else {
      response = "Thank you for sharing. Could you tell me more about how that makes you feel?";
    }
    
    addMessage(response, 'ai-message');
  }

  function addMessage(text, className) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', className);
    messageDiv.textContent = text;
    
    // Insert at the end of chat messages
    chatMessages.appendChild(messageDiv);
    
    // Scroll to the bottom of the chat
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
}

function initializeBubbleGame() {
  console.log('Bubble Game initialized');
  if (typeof window.initBubbleGame === 'function') {
    window.initBubbleGame();
  } else {
    console.error("Bubble Game script not loaded yet.");
  }
}

function initializeQuran() {
  console.log('Quran tab initialized');
  if (typeof window.initQuranModeSwitching === 'function') {
    window.initQuranModeSwitching();
  }
  if (typeof initializeQuranReader === 'function') {
    initializeQuranReader();
  }
}

// Initialize the active tab on page load
function initializeActiveTab() {
  const activeTabBtn = document.querySelector('.tab-btn.active');
  if (activeTabBtn) {
    const tabId = activeTabBtn.getAttribute('data-tab');
    setTimeout(() => initializeComponent(tabId), 100);
  }
}

// Function to apply theme from storage
function applyThemeFromStorage() {
  const savedSettings = JSON.parse(
    localStorage.getItem("waveaway-settings") || 
    '{"darkMode":true}'
  );
  
  // Apply theme based on saved settings
  document.body.classList.toggle("light-mode", !savedSettings.darkMode);
  
  // Update welcome banner if user name exists
  if (savedSettings.userName) {
    const welcomeBanner = document.getElementById("welcome-banner");
    if (welcomeBanner) {
      welcomeBanner.innerHTML = `Welcome <span class="user-name">${savedSettings.userName}</span>! Let's WaveAway your stress!`;
    }
  } else {
    const welcomeBanner = document.getElementById("welcome-banner");
    if (welcomeBanner) {
      welcomeBanner.textContent = "Welcome! Let's WaveAway your stress!";
    }
  }
}