// Array of stress-relieving quotes related to the waves theme
const wavesQuotes = [
    "Let the rhythm of the waves calm your mind.",
    "Breathe in peace, breathe out stress. Flow like the ocean waves.",
    "Like waves in the ocean, feelings come and go. Let them pass naturally.",
    "Your strength is like the ocean; even in the storm, there's calm beneath.",
    "Just as waves return to the ocean, return to your center when stressed.",
    "Be like water: flexible, adaptive, and always finding your way.",
    "The same sea that brings storms also brings gentle waves of healing.",
    "Stress comes and goes like the tide. This too shall pass.",
    "Allow your thoughts to flow and recede like gentle waves on the shore.",
    "In the rhythm of the waves, find your own peaceful rhythm.",
    "When life gets overwhelming, remember that no wave lasts forever.",
    "Just as waves transform the shore, challenges transform your strength.",
    "Float above your worries like a buoy on waves.",
    "Sometimes the smallest waves make the biggest impact on the shore.",
    "Your mind is an ocean; be mindful of which thoughts you allow to surface.",
    "Even in the strongest currents, you have the power to steer your ship.",
    "The ocean never apologizes for its depth. Neither should you.",
    "Find peace in the sound of waves washing away your troubles.",
    "Let your worries dissolve like salt in the vast ocean of possibility.",
    "Breathe with the rhythm of the waves. In with peace, out with tension."
  ];
  
  // Function to initialize the quotes feature
  function initializeQuotes() {
    console.log('Quotes feature initialized');
    
    const quoteElement = document.getElementById('quote-text');
    
    if (!quoteElement) {
      console.error('Quote element not found');
      return;
    }
    
    let currentIndex = 0;
    
    // Function to display a new quote
    function displayNewQuote() {
      // Add fade-out class
      quoteElement.classList.add('fade-out');
      
      // After fade-out animation completes, change the quote and fade in
      setTimeout(() => {
        currentIndex = (currentIndex + 1) % wavesQuotes.length;
        quoteElement.textContent = wavesQuotes[currentIndex];
        quoteElement.classList.remove('fade-out');
        quoteElement.classList.add('fade-in');
        
        // Remove fade-in class after animation completes
        setTimeout(() => {
          quoteElement.classList.remove('fade-in');
        }, 1000);
      }, 1000);
    }
    
    // Display initial quote
    quoteElement.textContent = wavesQuotes[0];
    
    // Change quote every 8 seconds
    setInterval(displayNewQuote, 8000);
  }
  
  // Initialize quotes when the component is loaded
  document.addEventListener('componentLoaded', function(event) {
    if (event.detail.id === 'quotes') {
      initializeQuotes();
    }
  });
  
  // Also export the function for direct calling
  window.initializeQuotes = initializeQuotes;