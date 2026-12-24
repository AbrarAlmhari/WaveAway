// Listen for component initialization
document.addEventListener('DOMContentLoaded', function() {
  // Check if we're already in a fully loaded document
  if (document.querySelector('.journal-container')) {
    initJournal();
  }
});

// Listen for component loaded event from main.js
document.addEventListener('componentLoaded', function(e) {
  if (e.detail.id === 'journal') {
    initJournal();
  }
});

// Also hook into the main.js initialization function
function initializeJournal() {
  // This function is called by main.js
  initJournal();
}

function initJournal() {
  console.log('Initializing journal component...');
  
  // Get DOM elements
  const journalForm = document.querySelector('.journal-form');
  const titleInput = document.getElementById('journal-title');
  const contentInput = document.getElementById('journal-content');
  const entriesList = document.getElementById('entries-list');
  const sortSelect = document.getElementById('sort-entries');
  const journalTabs = document.querySelectorAll('.journal-tab');
  const journalSections = document.querySelectorAll('.journal-section');
  
  // Only proceed if we have the necessary elements
  if (!journalTabs || !journalSections) {
    console.warn('Journal elements not found, initialization postponed');
    return;
  }
  
  // Initialize tabs functionality
  journalTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      console.log('Tab clicked:', tab.getAttribute('data-section'));
      
      // Remove active class from all tabs and sections
      journalTabs.forEach(t => t.classList.remove('active'));
      journalSections.forEach(s => s.classList.remove('active'));
      
      // Add active class to clicked tab
      tab.classList.add('active');
      
      // Show corresponding section
      const sectionId = tab.getAttribute('data-section') + '-section';
      const section = document.getElementById(sectionId);
      
      if (section) {
        section.classList.add('active');
        
        // If history tab is clicked, load entries
        if (tab.getAttribute('data-section') === 'history') {
          loadJournalEntries();
        }
      } else {
        console.error('Section not found:', sectionId);
      }
    });
  });

  // Journal save functionality
  if (journalForm) {
    journalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = titleInput.value.trim();
      const content = contentInput.value.trim();
      
      if (title && content) {
        // Store journal entry in localStorage
        const entries = JSON.parse(localStorage.getItem('journal') || '[]');
        entries.push({
          id: Date.now(), // Unique ID based on timestamp
          title: title,
          content: content,
          date: new Date().toISOString()
        });
        localStorage.setItem('journal', JSON.stringify(entries));
        
        alert('Journal entry saved!');
        
        // Reset form
        titleInput.value = '';
        contentInput.value = '';
      } else {
        alert('Please fill in both title and content');
      }
    });
  }
  
  // Sort functionality
  if (sortSelect) {
    sortSelect.addEventListener('change', loadJournalEntries);
  }
  
  // Load journal entries when history tab is first viewed
  function loadJournalEntries() {
    if (!entriesList) {
      console.error('Entries list element not found');
      return;
    }
    
    const entries = JSON.parse(localStorage.getItem('journal') || '[]');
    const sortOrder = sortSelect ? sortSelect.value : 'newest';
    
    // Clear previous entries
    entriesList.innerHTML = '';
    
    if (entries.length === 0) {
      entriesList.innerHTML = '<p class="no-entries-message">No journal entries yet.</p>';
      return;
    }
    
    // Sort entries based on user selection
    entries.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });
    
    // Group entries by date
    const groupedEntries = groupEntriesByDate(entries);
    
    // Render grouped entries
    for (const [dateGroup, entriesInGroup] of Object.entries(groupedEntries)) {
      const dateSection = document.createElement('div');
      dateSection.className = 'entry-date-group';
      dateSection.innerHTML = `<h3>${dateGroup}</h3>`;
      
      entriesInGroup.forEach(entry => {
        const entryElement = createEntryElement(entry);
        dateSection.appendChild(entryElement);
      });
      
      entriesList.appendChild(dateSection);
    }
  }
  
  // Group entries by date
  function groupEntriesByDate(entries) {
    const groups = {};
    
    entries.forEach(entry => {
      const date = new Date(entry.date);
      const formattedDate = formatDate(date);
      
      if (!groups[formattedDate]) {
        groups[formattedDate] = [];
      }
      
      groups[formattedDate].push(entry);
    });
    
    return groups;
  }
  
  // Format date as "Month Day, Year"
  function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  }
  
  // Format time as "HH:MM AM/PM"
  function formatTime(date) {
    const options = { hour: 'numeric', minute: 'numeric', hour12: true };
    return date.toLocaleTimeString('en-US', options);
  }
  
  // Create entry element
  function createEntryElement(entry) {
    const entryDate = new Date(entry.date);
    const entryTime = formatTime(entryDate);
    
    const entryElement = document.createElement('div');
    entryElement.className = 'journal-entry';
    entryElement.innerHTML = `
      <div class="entry-header">
        <h4 class="entry-title">${entry.title}</h4>
        <span class="entry-time">${entryTime}</span>
      </div>
      <div class="entry-content-preview">${entry.content.substring(0, 100)}${entry.content.length > 100 ? '...' : ''}</div>
      <button class="view-full-entry" data-id="${entry.id}">View Full Entry</button>
    `;
    
    // Add event listener to view full entry
    const viewButton = entryElement.querySelector('.view-full-entry');
    viewButton.addEventListener('click', () => viewFullEntry(entry));
    
    return entryElement;
  }
  
  // View full entry in a modal
  function viewFullEntry(entry) {
    // Create modal element
    const modal = document.createElement('div');
    modal.className = 'journal-modal';
    
    const entryDate = new Date(entry.date);
    const formattedDate = formatDate(entryDate);
    const formattedTime = formatTime(entryDate);
    
    modal.innerHTML = `
      <div class="journal-modal-content">
        <span class="close-modal">&times;</span>
        <h3 class="modal-title">${entry.title}</h3>
        <div class="modal-date">${formattedDate} at ${formattedTime}</div>
        <div class="modal-content">${entry.content.replace(/\n/g, '<br>')}</div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add event listener to close modal
    const closeButton = modal.querySelector('.close-modal');
    closeButton.addEventListener('click', () => {
      document.body.removeChild(modal);
    });
    
    // Close modal when clicking outside content
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        document.body.removeChild(modal);
      }
    });
  }
}