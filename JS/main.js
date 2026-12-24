// WaveAway dashboard: loads each tab from components/ and wires the tab bar.
// Each tab is initialized exactly once, the first time it is shown, so event
// listeners are never attached twice (that used to make the chatbot answer twice).
(function () {
  const TAB_IDS = ['mood-tracker', 'journal', 'audio-player', 'chat', 'bubble-game', 'breathe', 'quran'];
  const loaded = {};      // tabId -> Promise that resolves when its HTML is in the page
  const initialized = {}; // tabId -> true once its init function ran

  // Which function sets up each component (defined in the component's own JS file)
  const INITIALIZERS = {
    'mood-tracker': () => window.initializeMoodTracker && window.initializeMoodTracker(),
    'journal': () => window.initializeJournal && window.initializeJournal(),
    'audio-player': () => window.initializeAudioPlayer && window.initializeAudioPlayer(),
    'chat': () => window.initializeChat && window.initializeChat(),
    'bubble-game': () => window.initBubbleGame && window.initBubbleGame(),
    'breathe': () => window.initializeBreathingExercise && window.initializeBreathingExercise(),
    'quran': () => window.initializeQuran && window.initializeQuran(),
    'quotes': () => window.initializeQuotes && window.initializeQuotes(),
  };

  function loadComponent(id) {
    if (loaded[id]) return loaded[id];
    const container = document.getElementById(id);
    if (!container) return Promise.reject(new Error(`#${id} not found`));

    loaded[id] = fetch(`components/${id}.html`)
      .then((res) => {
        if (!res.ok) throw new Error(`components/${id}.html: HTTP ${res.status}`);
        return res.text();
      })
      .then((html) => {
        container.innerHTML = html;
        container.dataset.loaded = 'true';
        return container;
      })
      .catch((err) => {
        console.error(`Error loading ${id}:`, err);
        const fileHint = location.protocol === 'file:'
          ? ' Open the site through a local server (see README) instead of double-clicking the file.'
          : ' Please refresh the page.';
        container.innerHTML = `<div class="load-error">Couldn't load this section.${fileHint}</div>`;
        throw err;
      });
    return loaded[id];
  }

  function initOnce(id) {
    if (initialized[id]) return;
    initialized[id] = true;
    try {
      INITIALIZERS[id] && INITIALIZERS[id]();
    } catch (err) {
      console.error(`Error initializing ${id}:`, err);
    }
    document.dispatchEvent(new CustomEvent('componentLoaded', { detail: { id } }));
  }

  // Show a tab; resolves once its content is loaded and initialized
  function switchTab(id) {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      const active = btn.dataset.tab === id;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    // On narrow screens the tab bar scrolls sideways: keep the selected tab visible
    const bar = document.querySelector('.tabs');
    const activeBtn = document.querySelector(`.tab-btn[data-tab="${id}"]`);
    if (bar && activeBtn && bar.scrollWidth > bar.clientWidth) {
      const target = activeBtn.offsetLeft - (bar.clientWidth - activeBtn.offsetWidth) / 2;
      bar.scrollLeft = Math.max(0, target);
    }
    document.querySelectorAll('.tab-content').forEach((panel) => {
      panel.classList.toggle('active', panel.id === id);
    });
    document.dispatchEvent(new CustomEvent('tabShown', { detail: { id } }));
    return loadComponent(id).then(() => initOnce(id)).catch(() => {});
  }

  function setupQuotes() {
    const banner = document.getElementById('welcome-banner');
    if (!banner || document.getElementById('quotes')) return;
    const quotes = document.createElement('div');
    quotes.id = 'quotes';
    quotes.className = 'quotes-section';
    banner.insertAdjacentElement('afterend', quotes);
    loadComponent('quotes').then(() => initOnce('quotes')).catch(() => {});
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    setupQuotes();

    // Show the active tab right away, then fetch the rest in the background
    const first = document.querySelector('.tab-btn.active');
    switchTab(first ? first.dataset.tab : TAB_IDS[0]).then(() => {
      TAB_IDS.forEach((id) => loadComponent(id).catch(() => {}));
    });
  });

  // Used by the onboarding tour and the stress test recommendations
  window.WaveAway = Object.assign(window.WaveAway || {}, { switchTab, loadComponent });
  window.switchTab = switchTab;
})();
