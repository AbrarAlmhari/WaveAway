// Audio player functionality with looping
document.addEventListener('DOMContentLoaded', () => {
  console.log('Audio player script loaded');
  
  const audioPlayerTab = document.getElementById('audio-player');
  if (audioPlayerTab && audioPlayerTab.classList.contains('active')) {
    initializeAudioPlayer();
  }
});

document.addEventListener('componentLoaded', (event) => {
  if (event.detail.id === 'audio-player') {
    console.log('Audio player component loaded event received');
    initializeAudioPlayer();
  }
});

//main initialization function for the audio player
function initializeAudioPlayer() {
  console.log('Initializing enhanced audio player');
  
  // Get all audio elements
  const audioElements = document.querySelectorAll('.audio-item audio');
  
  if (audioElements.length === 0) {
    console.warn('No audio elements found. DOM might not be fully loaded yet.');
    setTimeout(initializeAudioPlayer, 300);
    return;
  }
  
  console.log(`Found ${audioElements.length} audio elements`);
  
  // Set loop attribute on all audio elements
  audioElements.forEach(audio => {
    audio.loop = true;
    audio.addEventListener('play', (e) => {
      console.log(`Now playing: ${e.target.closest('.audio-item').querySelector('h3').textContent}`);
      
      //Update UI to show active track
      const activeItem = e.target.closest('.audio-item');
      document.querySelectorAll('.audio-item').forEach(item => {
        if (item !== activeItem) {
          item.classList.remove('playing');
        }
      });
      activeItem.classList.add('playing');
      
      //to pause other audio elements when one starts playing
      audioElements.forEach(other => {
        if (other !== audio && !other.paused) {
          other.pause();
          other.closest('.audio-item').classList.remove('playing');
          const otherBtn = other.closest('.audio-item').querySelector('.play-btn');
          if (otherBtn) {
            otherBtn.innerHTML = '<i class="fas fa-play"></i>';
          }
        }
      });
    });
    
    //error handling for audio loading issues
    audio.addEventListener('error', (e) => {
      console.error('Audio error:', e);
      const audioItem = audio.closest('.audio-item');
      if (audioItem) {
        audioItem.classList.add('error');
        const title = audioItem.querySelector('.audio-title');
        if (title) {
          title.innerHTML += ' <span class="error-text">(Error loading audio)</span>';
        }
      }
    });
  });
  
  // Setup play/pause buttons
  const playButtons = document.querySelectorAll('.audio-item .play-btn');
  console.log(`Found ${playButtons.length} play buttons`);
  
  playButtons.forEach(button => {
    button.addEventListener('click', function() {
      const audioItem = this.closest('.audio-item');
      const audio = audioItem.querySelector('audio');
      
      if (!audio) {
        console.error('No audio element found in this item', audioItem);
        return;
      }
      
      if (audio.paused) {
        //Play the audio
        console.log('Attempting to play audio:', audio.querySelector('source').src);
        audio.play()
          .then(() => {
            button.innerHTML = '<i class="fas fa-pause"></i>';
            audioItem.classList.add('playing');
            console.log('Audio playback started successfully');
          })
          .catch(error => {
            console.error('Error playing audio:', error);
            alert('Unable to play audio. Please check if the audio file exists at the correct path.');
          });
      } else {
        //Pause this audio
        audio.pause();
        button.innerHTML = '<i class="fas fa-play"></i>';
        audioItem.classList.remove('playing');
      }
    });
  });
  
  //Setup stop buttons
  const stopButtons = document.querySelectorAll('.audio-item .stop-btn');
  stopButtons.forEach(button => {
    button.addEventListener('click', function() {
      const audioItem = this.closest('.audio-item');
      const audio = audioItem.querySelector('audio');
      const playButton = audioItem.querySelector('.play-btn');
      
      if (!audio) return;
      
      //Stop audio and reset
      audio.pause();
      audio.currentTime = 0;
      if (playButton) {
        playButton.innerHTML = '<i class="fas fa-play"></i>';
      }
      audioItem.classList.remove('playing');
    });
  });
  
  //volume slider functionality
  const volumeSliders = document.querySelectorAll('.audio-item .volume-slider');
  volumeSliders.forEach(slider => {
    const audioItem = slider.closest('.audio-item');
    const audio = audioItem.querySelector('audio');
    
    if (!audio) return;
        audio.volume = slider.value / 100;
        slider.addEventListener('input', function() {
      audio.volume = this.value / 100;
    });
  });
}