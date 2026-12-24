// Create the wave background elements
document.addEventListener('DOMContentLoaded', () => {
    // This will run when the document first loads
    console.log('Wave background script loaded');
    
    function createWavesBackground() {
      console.log('Creating wave background elements');
      const audioContainer = document.querySelector('.audio-container');
      
      if (!audioContainer) {
        console.warn('Audio container not found');
        return;
      }
      
      // Check if waves already exist
      if (audioContainer.querySelector('.wave')) {
        console.log('Wave elements already exist');
        return;
      }
      
      // Create animated wave background elements
      for (let i = 1; i <= 3; i++) {
        const wave = document.createElement('div');
        wave.className = `wave wave-${i}`;
        audioContainer.appendChild(wave);
        console.log(`Created wave-${i}`);
      }
      
      console.log('Wave background created successfully');
    }
    
    // Check if we need to create waves now
    const audioContainer = document.querySelector('.audio-container');
    if (audioContainer) {
      createWavesBackground();
    }
    
    // Also listen for the component loaded event
    document.addEventListener('componentLoaded', (event) => {
      if (event.detail.id === 'audio-player') {
        console.log('Audio player loaded, creating wave background');
        setTimeout(createWavesBackground, 100);
      }
    });
    
    // Make this function available globally for other scripts to use
    window.createWavesBackground = createWavesBackground;
  });

  