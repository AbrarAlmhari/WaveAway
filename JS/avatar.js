// Avatar Selection Functionality
function initializeAvatarFunctionality() {
  if (window.__avatarReady) return;
  window.__avatarReady = true;
  
  // Get DOM elements
  const avatarButton = document.getElementById('avatar-button');
  const avatarModal = document.getElementById('avatar-modal');
  const avatarDoneBtn = document.getElementById('avatar-done');
  const avatarCancelBtn = document.getElementById('avatar-cancel');
  const avatarOptions = document.querySelectorAll('.avatar-option');
  const currentAvatar = document.getElementById('current-avatar');
  
  // Check if essential elements exist
  if (!avatarButton || !avatarModal || !currentAvatar) {
    console.error('Avatar elements not found. Make sure the avatar HTML is included in your page.');
    return;
  }
  
  let avatarToast = document.querySelector('.avatar-toast');
  if (!avatarToast) {
    avatarToast = document.createElement('div');
    avatarToast.className = 'avatar-toast';
    avatarToast.textContent = 'Avatar updated successfully!';
    document.body.appendChild(avatarToast);
  }
  
  // Function to show toast notification
  function showToast(message, duration = 3000) {
    avatarToast.textContent = message;
    avatarToast.classList.add('show');
    
    setTimeout(() => {
      avatarToast.classList.remove('show');
    }, duration);
  }
  
  // Load saved avatar
  const savedAvatar = localStorage.getItem('selectedAvatar');
  if (savedAvatar) {
    const savedAvatarElement = document.querySelector(`.avatar-option[data-avatar="${savedAvatar}"]`);
    if (savedAvatarElement) {
      const avatarSrc = savedAvatarElement.querySelector('img').src;
      currentAvatar.src = avatarSrc;
      console.log('Loaded saved avatar:', savedAvatar);
    }
  }
  
  // If an avatar image ever fails to load, fall back to the default one
  currentAvatar.addEventListener('error', function() {
    if (!currentAvatar.src.endsWith('default-avatar.svg')) {
      currentAvatar.src = 'assets/Pictures/default-avatar.svg';
    }
  });

  // Lets onboarding set the avatar by id (e.g. "avatar3")
  window.WaveAway = Object.assign(window.WaveAway || {}, {
    setAvatar: function(avatarId) {
      localStorage.setItem('selectedAvatar', avatarId);
      currentAvatar.src = `assets/Pictures/${avatarId}.jpg`;
    }
  });

  //to open modal when avatar button is clicked
  avatarButton.addEventListener('click', function() {
    console.log('Avatar button clicked');
    
    //to clear any previous selections
    avatarOptions.forEach(option => option.classList.remove('selected'));
    
    //Select the current avatar in the grid
    const currentSrc = currentAvatar.src;
    let foundMatch = false;
    
    avatarOptions.forEach(option => {
      const optionSrc = option.querySelector('img').src;
      if (currentSrc.includes(optionSrc) || optionSrc.includes(currentSrc)) {
        option.classList.add('selected');
        foundMatch = true;
      }
    });
    
    //if no match was found, it will select first avatar as default
    if (!foundMatch && avatarOptions.length > 0) {
      avatarOptions[0].classList.add('selected');
    }
    
    //to show the modal
    avatarModal.classList.add('show');
  });
  
  //to select avatar when clicked
  avatarOptions.forEach(option => {
    option.addEventListener('click', function() {
      console.log('Avatar option clicked:', this.dataset.avatar);
      
      // Remove selected class from all options
      avatarOptions.forEach(o => o.classList.remove('selected'));
      
      // Add selected class to clicked option
      this.classList.add('selected');
    });
  });
  
  // Save selected avatar and close modal
  avatarDoneBtn.addEventListener('click', function() {
    console.log('Avatar done button clicked');
    const selectedOption = document.querySelector('.avatar-option.selected');
    
    if (selectedOption) {
      const avatarId = selectedOption.dataset.avatar;
      const previousAvatar = currentAvatar.src;
      const newAvatar = selectedOption.querySelector('img').src;
      
      console.log('Saving avatar:', { avatarId, newAvatar });
      
      // Save selection
      localStorage.setItem('selectedAvatar', avatarId);
      
      // Update the avatar image with the selected one
      currentAvatar.src = newAvatar;
      
      // Show confirmation toast if avatar was changed
      if (!previousAvatar.includes(newAvatar) && !newAvatar.includes(previousAvatar)) {
        showToast('Avatar updated successfully!');
      }
    }
    
    // Close modal
    avatarModal.classList.remove('show');
  });
  
  // Cancel button closes modal without saving
  avatarCancelBtn.addEventListener('click', function() {
    console.log('Avatar cancel button clicked');
    avatarModal.classList.remove('show');
  });
  
  // Close modal when clicking outside
  avatarModal.addEventListener('click', function(event) {
    if (event.target === avatarModal) {
      avatarModal.classList.remove('show');
    }
  });
  
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && avatarModal.classList.contains('show')) {
      avatarModal.classList.remove('show');
    }
  });
  
  console.log('Avatar functionality initialized successfully');
}

document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded - initializing avatar');
  initializeAvatarFunctionality();
});