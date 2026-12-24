document.addEventListener('DOMContentLoaded', function() {
    console.log("Quran Reader Script Loaded");
  
    if (typeof window.initQuranModeSwitching === 'function') {
      window.initQuranModeSwitching();
    }
  
    initializeQuranReader();
  });
  
  
  let pdfDoc = null;
  let pageCount = 0;
  let pageNum_current = 1;
  let pageRendering = false;
  let pageNumPending = null;
  
  function initializeQuranReader() {
    console.log("Initializing Quran Reader");
  
    
    initializePDFReader();
    initializeRecitationPlayer();
  
    // Set up navigation and search functionality
    setupNavigation();
    setupSearch();
  }
  
  function initializePDFReader() {
    // Check if PDF.js is loaded
    if (typeof pdfjsLib !== 'undefined') {
      pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js';
      
      // Start loading the PDF
      loadPDF();
    } else {
      console.error("PDF.js not loaded");
    }
  }
  
  function loadPDF() {
    const pdfCanvas = document.getElementById('pdf-canvas');
    if (!pdfCanvas) {
      console.error("PDF canvas element not found");
      return;
    }
    
    const pdfUrl = 'assets/pdf/Quran-Kareem-Khawagah-The-Blue-Page-Quran.pdf';
    
    console.log("Attempting to load PDF from:", pdfUrl);
    
    pdfjsLib.getDocument(pdfUrl).promise
      .then(function(pdfDoc_) {
        console.log("PDF loaded successfully");
        pdfDoc = pdfDoc_;
        pageCount = pdfDoc.numPages;
        
        // Update page count display
        const pageNumDisplay = document.getElementById('page-num');
        if (pageNumDisplay) {
          pageNumDisplay.textContent = `Page: ${pageNum_current} / ${pageCount}`;
        }
        
        // Render the first page
        renderPage(pageNum_current);
      })
      .catch(function(error) {
        console.error('Error loading PDF:', error);
        
        // Show error message to user
        const pdfViewer = document.getElementById('pdf-viewer');
        if (pdfViewer) {
          pdfViewer.innerHTML = `
            <div class="pdf-error">
              <h3>Error Loading Quran PDF</h3>
              <p>Please ensure that the PDF file exists at: ${pdfUrl}</p>
              <p>Error details: ${error.message}</p>
            </div>
          `;
        }
      });

      document.getElementById('quran-search').addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
          const pageNumber = parseInt(event.target.value, 10);
      
          if (!pdfDoc) {
            console.error("PDF not loaded yet.");
            return;
          }
      
          if (Number.isNaN(pageNumber) || pageNumber < 1 || pageNumber > pageCount) {
            alert(`Please enter a number between 1 and ${pageCount}`);
            return;
          }
      
          pageNum_current = pageNumber;
          renderPage(pageNum_current);
        }
      });
      
  }
  
  // Render a specific page of the PDF
  function renderPage(pageNum) {
    pageRendering = true;
    
    // Update page number display
    const pageNumDisplay = document.getElementById('page-num');
    if (pageNumDisplay) {
      pageNumDisplay.textContent = `Page: ${pageNum} / ${pageCount}`;
    }
    
    // Get page from PDF
    pdfDoc.getPage(pageNum).then(function(page) {
      const pdfCanvas = document.getElementById('pdf-canvas');
      const ctx = pdfCanvas.getContext('2d');
      
      // Calculate scale to fit the canvas
      const viewport = page.getViewport({ scale: 1.0 });
      const parent = pdfCanvas.parentElement;
      const availableWidth = parent ? parent.clientWidth : pdfCanvas.clientWidth;
      const scale = availableWidth / viewport.width;
      const scaledViewport = page.getViewport({ scale: scale });
      
      // Set canvas dimensions to match the viewport
      pdfCanvas.height = scaledViewport.height;
      pdfCanvas.width = scaledViewport.width;
      
      // Render PDF page
      const renderContext = {
        canvasContext: ctx,
        viewport: scaledViewport
      };
      
      const renderTask = page.render(renderContext);
      
      // Wait for rendering to finish
      renderTask.promise.then(function() {
        pageRendering = false;
        
        // If there's a page pending, render it now
        if (pageNumPending !== null) {
          renderPage(pageNumPending);
          pageNumPending = null;
        }
      });
    }).catch(function(error) {
      console.error('Error rendering page:', error);
      pageRendering = false;
    });
  }
  
  // Queue a page for rendering (used when the user is quickly flipping pages)
  function queueRenderPage(pageNum) {
    if (pageRendering) {
      pageNumPending = pageNum;
    } else {
      renderPage(pageNum);
    }
  }
  
  function setupNavigation() {
    const prev = document.getElementById('prev-page');
    const next = document.getElementById('next-page');
  
    if (prev) prev.addEventListener('click', goToPrevPage);
    if (next) next.addEventListener('click', goToNextPage);
  }
  
  function goToPrevPage() {
    if (pageNum_current <= 1) return;
    
    pageNum_current--;
    queueRenderPage(pageNum_current);
  }
  
  function goToNextPage() {
    if (pageNum_current >= pageCount) return;
    
    pageNum_current++;
    queueRenderPage(pageNum_current);
  }
  
  function setupSearch() {
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('quran-search');
  
    if (searchBtn && searchInput) {
      searchBtn.addEventListener('click', () => performSearch(searchInput.value.trim()));
      searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchBtn.click();
      });
    }
  }
  
  function performSearch(searchText) {
    if (!searchText || !pdfDoc) return;
    
    const resultsDiv = document.getElementById('search-results');
    const resultsList = document.getElementById('results-list');
    
    if (!resultsDiv || !resultsList) return;
    
    // Show "searching" message
    resultsDiv.style.display = 'block';
    resultsList.innerHTML = '<p>Searching...</p>';
    
    // In a real implementation, you would use PDF.js text search capabilities
    // For this example, we'll just simulate search results
    setTimeout(() => {
      resultsList.innerHTML = '<p>Search functionality requires additional PDF.js text layer setup.</p>';
    }, 1000);
  }
  
  function initializeRecitationPlayer() {
    const loadBtn = document.getElementById('load-recitation');
    const surahSelect = document.getElementById('surah-select');
    const playerContainer = document.getElementById('youtube-player-container');
  
    if (!loadBtn || !surahSelect || !playerContainer) {
      console.error('Quran Listen elements not found.');
      return;
    }
  
    loadBtn.addEventListener('click', function() {
      const selectedSurah = surahSelect.value;
      if (!selectedSurah) {
        alert('Please select a Surah first.');
        return;
      }
  
      const surahs = {
        "1": { name: "Al-Fatiha", youtubeId: "pUb9EW770d0" },
        "2": { name: "Al-Baqarah", youtubeId: "Y1M6hJHHrjM" },
        "3": { name: "Aal-Imran", youtubeId: "NI4631cGv_k" },
        "4": { name: "An-Nisa", youtubeId: "AvGp0PYyoW8" },
        "5": { name: "Al-Ma'idah", youtubeId: "YVy5eJ87D4w" }
      };
  
      const surah = surahs[selectedSurah];
  
      if (!surah) {
        console.error('Surah not found.');
        return;
      }
  
      if (typeof YT === 'undefined' || !YT.loaded) {
        console.log('YouTube API not ready yet.');
        alert('YouTube is still loading. Please wait a moment and try again.');
        return;
      }
  
      playerContainer.innerHTML = ''; // Clear previous players
      const playerDiv = document.createElement('div');
      playerDiv.id = 'youtube-player';
      playerContainer.appendChild(playerDiv);
  
      new YT.Player('youtube-player', {
        height: '360',
        width: '100%',
        videoId: surah.youtubeId,
        playerVars: {
          'playsinline': 1,
          'rel': 0,
          'modestbranding': 1
        },
        events: {
          'onReady': function(event) {
            event.target.playVideo();
          }
        }
      });
    });
  }