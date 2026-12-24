// WaveAway dashboard: hash routes (#mood-tracker, #journal, ... #settings, #more, #stress-check).
// Each tool's HTML is loaded from components/ and initialized exactly once, the first
// time it is shown, so event listeners are never attached twice.
(function () {
  const TOOLS = ['mood-tracker', 'journal', 'audio-player', 'chat', 'bubble-game', 'breathe', 'quran'];
  const PAGES = ['settings', 'more', 'stress-check'];
  const HOME = 'mood-tracker';
  // On phones these live behind "More", so the More tab stays highlighted for them
  const UNDER_MORE = ['more', 'audio-player', 'bubble-game', 'quran', 'settings', 'stress-check'];

  const loaded = {};      // id -> Promise that resolves when its HTML is in the page
  const initialized = {}; // id -> true once its init function ran
  let current = null;
  let previous = HOME;

  const INITIALIZERS = {
    'mood-tracker': () => window.initializeMoodTracker && window.initializeMoodTracker(),
    'journal': () => window.initializeJournal && window.initializeJournal(),
    'audio-player': () => window.initializeAudioPlayer && window.initializeAudioPlayer(),
    'chat': () => window.initializeChat && window.initializeChat(),
    'bubble-game': () => window.initBubbleGame && window.initBubbleGame(),
    'breathe': () => window.initializeBreathingExercise && window.initializeBreathingExercise(),
    'quran': () => window.initializeQuran && window.initializeQuran(),
  };

  function loadComponent(id) {
    if (loaded[id]) return loaded[id];
    const container = document.getElementById(id);
    if (!container) return Promise.reject(new Error(`#${id} not found`));

    loaded[id] = fetch(`components/${id}.html`, { cache: 'no-cache' })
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

  function valid(id) { return TOOLS.includes(id) || PAGES.includes(id); }

  function markNav(id) {
    document.querySelectorAll('.sidebar [data-view], .tabbar [data-view]').forEach((link) => {
      const on = link.id === 'tabbar-more' ? UNDER_MORE.includes(id) : link.dataset.view === id;
      if (on) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  // Show a view; resolves once its content is loaded and initialized
  function show(id, opts) {
    if (!valid(id)) id = HOME;
    const options = opts || {};

    if (id === 'stress-check') {
      // Full-screen page on top of the dashboard
      if (current !== 'stress-check') previous = current || HOME;
      current = 'stress-check';
      markNav(id);
      window.showStressTest && window.showStressTest();
      return Promise.resolve();
    }
    if (current === 'stress-check') window.hideStressTest && window.hideStressTest();

    const changed = current !== id;
    if (changed && current && current !== 'stress-check') previous = current;
    current = id;
    document.querySelectorAll('.app-main > .view').forEach((view) => { view.hidden = view.id !== id; });
    markNav(id);
    if (changed) {
      window.scrollTo(0, 0);
      document.dispatchEvent(new CustomEvent('tabShown', { detail: { id } }));
    }

    const ready = TOOLS.includes(id)
      ? loadComponent(id).then(() => initOnce(id)).catch(() => {})
      : Promise.resolve();
    if (options.focus) {
      ready.then(() => {
        const view = document.getElementById(id);
        const heading = view && view.querySelector('h1');
        if (heading) {
          if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
          heading.focus({ preventScroll: true });
        }
      });
    }
    return ready;
  }

  function routeFromHash() { return decodeURIComponent(location.hash.replace(/^#/, '')); }

  // Programmatic navigation (tour, stress check recommendations, onboarding)
  function switchTab(id) {
    if (!valid(id)) id = HOME;
    if (routeFromHash() !== id) history.pushState(null, '', `#${id}`);
    return show(id);
  }

  // Leave the stress check back to where the user was
  function goBack() {
    switchTab(previous && valid(previous) && previous !== 'stress-check' ? previous : HOME);
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Links change the hash; Back and Forward fire popstate
    window.addEventListener('hashchange', () => show(routeFromHash(), { focus: true }));
    window.addEventListener('popstate', () => show(routeFromHash(), { focus: true }));

    document.querySelectorAll('[data-action="tour"]').forEach((btn) => {
      btn.addEventListener('click', () => window.WaveAway && window.WaveAway.startTour && window.WaveAway.startTour());
    });

    const first = valid(routeFromHash()) ? routeFromHash() : HOME;
    if (first !== routeFromHash()) history.replaceState(null, '', `#${first}`);
    // Show the first view right away, then fetch the other tools in the background
    show(first).then(() => {
      TOOLS.forEach((id) => loadComponent(id).catch(() => {}));
    });
  });

  window.WaveAway = Object.assign(window.WaveAway || {}, {
    switchTab,
    loadComponent,
    goBack,
    currentView: () => current,
    isPhone: () => window.matchMedia('(max-width: 899px)').matches,
  });
  window.switchTab = switchTab;
})();
