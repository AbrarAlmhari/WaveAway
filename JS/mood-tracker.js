// Initialize the mood tracker
function initializeMoodTracker() {
  console.log('Mood Tracker initialized');
  
  // Setup emoji button listeners
  setupEmojiButtons();
  
  // Setup save button listener
  const saveBtn = document.querySelector('#mood-tracker .save-btn');
  if (saveBtn) {
    saveBtn.addEventListener('click', saveMood);
  }
  
  // Setup view history button
  const viewHistoryBtn = document.getElementById('view-history-btn');
  if (viewHistoryBtn) {
    viewHistoryBtn.addEventListener('click', toggleMoodHistory);
  }
  
  // Setup history filters
  setupHistoryFilters();
}

// Set up the emoji buttons
function setupEmojiButtons() {
  const emojiButtons = document.querySelectorAll('.emoji-btn');
  
  emojiButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      // Remove active class from all buttons
      emojiButtons.forEach(b => b.classList.remove('active'));
      
      // Add active class to clicked button
      this.classList.add('active');
    });
  });
}

// Save the current mood
function saveMood() {
  // Get the selected mood
  const selectedEmoji = document.querySelector('.emoji-btn.active');
  
  if (!selectedEmoji) {
    (window.WaveAway && window.WaveAway.showToast ? window.WaveAway.showToast('Please select a mood emoji first!') : alert('Please select a mood emoji first!'));
    return;
  }
  
  const mood = selectedEmoji.getAttribute('data-mood');
  const moodWord = document.getElementById('mood-word').value.trim() || mood;
  
  // Create mood entry object
  const moodEntry = {
    mood: mood,
    word: moodWord,
    date: new Date().toISOString()
  };
  
  // Get existing moods from localStorage
  const moods = JSON.parse(localStorage.getItem('moods') || '[]');
  
  // Add new mood to the array
  moods.push(moodEntry);
  
  // Save back to localStorage
  localStorage.setItem('moods', JSON.stringify(moods));
  
  // Reset the form
  selectedEmoji.classList.remove('active');
  document.getElementById('mood-word').value = '';
  
  // Show confirmation
  showConfirmation('Mood saved successfully!');
  
  // If history section is visible, update it
  const historySection = document.getElementById('mood-history-section');
  if (historySection && !historySection.classList.contains('hidden')) {
    loadMoodHistory();
  }
}

// Show a temporary confirmation message
function showConfirmation(message) {
  // Check if there's already a confirmation message
  let confirmationEl = document.querySelector('.confirmation-message');
  
  if (!confirmationEl) {
    // Create confirmation element
    confirmationEl = document.createElement('div');
    confirmationEl.classList.add('confirmation-message');
    document.querySelector('.mood-tracker').appendChild(confirmationEl);
  }
  
  // Update message and show
  confirmationEl.textContent = message;
  confirmationEl.style.opacity = '1';
  
  // Hide after 3 seconds
  setTimeout(() => {
    confirmationEl.style.opacity = '0';
  }, 3000);
}

// Toggle mood history section
function toggleMoodHistory() {
  const historySection = document.getElementById('mood-history-section');
  
  if (historySection) {
    historySection.classList.toggle('hidden');
    
    // Load entries if section is now visible
    if (!historySection.classList.contains('hidden')) {
      loadMoodHistory();
      
      // Scroll to history section
      historySection.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Update button text
    const viewHistoryBtn = document.getElementById('view-history-btn');
    if (viewHistoryBtn) {
      viewHistoryBtn.textContent = historySection.classList.contains('hidden') 
        ? 'Show Mood History' 
        : 'Hide Mood History';
    }
  }
}

// Setup history filters
function setupHistoryFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  
  filterButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      // Update active class
      filterButtons.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      
      // Apply filter
      const filter = this.dataset.filter;
      loadMoodHistory(filter);
    });
  });
}

// Load mood history
function loadMoodHistory(filter = 'all') {
  const moodEntries = document.getElementById('mood-entries');
  if (!moodEntries) return;
  
  const moods = JSON.parse(localStorage.getItem('moods') || '[]');
  
  // Clear existing entries
  moodEntries.innerHTML = '';
  
  // If no moods, show message
  if (moods.length === 0) {
    moodEntries.innerHTML = '<div class="no-entries-message">No mood entries yet. Start tracking your mood!</div>';
    return;
  }
  
  // Sort moods by date (newest first)
  moods.sort((a, b) => new Date(b.date) - new Date(a.date));
  
  // Filter moods if needed
  const filteredMoods = filter === 'all' ? moods : moods.filter(mood => mood.mood === filter);
  
  if (filteredMoods.length === 0) {
    moodEntries.innerHTML = `<div class="no-entries-message">No ${filter} mood entries found.</div>`;
    return;
  }
  
  // Map mood to emoji
  const moodEmojis = {
    'happy': '😊',
    'sad': '😔',
    'angry': '😠',
    'anxious': '😰',
    'calm': '😌',
    'excited': '🤩'
  };
  
  // Create HTML for each mood entry
  filteredMoods.forEach((mood, index) => {
    const entryDate = new Date(mood.date);
    const formattedDate = formatDate(entryDate);
    
    const entryElement = document.createElement('div');
    entryElement.classList.add('mood-entry');
    entryElement.dataset.mood = mood.mood;
    
    entryElement.innerHTML = `
      <div class="mood-emoji">${moodEmojis[mood.mood] || '😐'}</div>
      <div class="mood-details">
        <div class="mood-word">${mood.word}</div>
        <div class="mood-date">${formattedDate}</div>
      </div>
      <button class="delete-mood-btn" data-index="${index}">×</button>
    `;
    
    moodEntries.appendChild(entryElement);
  });
  
  // Add event listeners to delete buttons
  const deleteButtons = document.querySelectorAll('.delete-mood-btn');
  deleteButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      deleteMoodEntry(parseInt(this.dataset.index));
    });
  });
}

// Delete a mood entry
function deleteMoodEntry(index) {
  // Get moods array
  const moods = JSON.parse(localStorage.getItem('moods') || '[]');
  
  // Remove the mood at the specified index
  moods.splice(index, 1);
  
  // Save updated moods back to localStorage
  localStorage.setItem('moods', JSON.stringify(moods));
  
  // Reload the history to reflect changes
  const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
  loadMoodHistory(activeFilter);
  
  // Show confirmation
  showConfirmation('Mood entry deleted!');
}

// Format date in a human-readable way
function formatDate(date) {
  // Get today and yesterday dates for comparison
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  // Format the date string based on how recent it is
  if (date.toDateString() === today.toDateString()) {
    return `Today at ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
  } else if (date.toDateString() === yesterday.toDateString()) {
    return `Yesterday at ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
  } else {
    return `${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} at ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
  }
}

// Called once by main.js when the Mood Tracker tab is first shown
window.initializeMoodTracker = initializeMoodTracker;