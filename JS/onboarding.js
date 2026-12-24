// First visit: ask for a name and an avatar (two full-screen steps), open Settings
// to customize, then a skippable guided tour, then the stress check.
// Returning visitors skip straight to the dashboard.
(function () {
  const ONBOARDED_KEY = 'waveaway-onboarded';
  const TOUR_KEY = 'waveaway-tour-done';

  const wa = () => window.WaveAway || {};
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Welcome steps (name + avatar) ---------------- */

  const BRAND_PANEL = `
    <div class="brand-panel">
      <a href="index.html" aria-label="WaveAway home">
        <svg class="logo" role="img" aria-label="WaveAway"><use href="assets/brand/waveaway-logo.svg#logo"/></svg>
      </a>
      <svg class="brand-panel-wave brand-panel-wave--pc" aria-hidden="true" viewBox="47 80 640 430" preserveAspectRatio="xMinYMid slice">
        <path d="M126 126C153 180 183 462 234 462S294 174 342 174S399 414 450 414C495 414 501 318 564 318H1500" fill="none" stroke="currentColor" stroke-width="64" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <svg class="brand-panel-wave brand-panel-wave--phone" aria-hidden="true" viewBox="0 0 390 170" preserveAspectRatio="xMinYMax slice">
        <path d="M30 24C38 40 47 126 63 126S81 40 96 40S113 112 129 112C143 112 145 82 164 82H1420" fill="none" stroke="currentColor" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <p class="brand-panel-quote">Rough water, then calm.</p>
    </div>`;

  function showWelcome() {
    const root = document.createElement('div');
    root.className = 'welcome-view';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-labelledby', 'ob-title');
    root.innerHTML = `
      <div class="split">
        ${BRAND_PANEL}
        <main class="split-main">
          <form class="split-form welcome-step" data-step="1" novalidate>
            <p class="step-label">Step 1 of 2</p>
            <div class="page-head">
              <h1 class="page-title" id="ob-title" tabindex="-1">Welcome to WaveAway</h1>
              <p class="page-sub">A calm space to breathe, vent and unwind. First, what should we call you?</p>
            </div>
            <div>
              <label class="label" for="ob-name">Your name</label>
              <input class="field" id="ob-name" type="text" maxlength="30" autocomplete="given-name" required aria-describedby="ob-name-error">
              <p class="field-error" id="ob-name-error" hidden>Please enter your name to continue.</p>
            </div>
            <button type="submit" class="btn btn-primary btn-block">Next</button>
          </form>

          <div class="split-form welcome-step" data-step="2" hidden>
            <p class="step-label">Step 2 of 2</p>
            <div class="page-head">
              <h1 class="page-title" id="ob-title-2" tabindex="-1">Pick your avatar</h1>
              <p class="page-sub">This shows beside your name. You can change it anytime.</p>
            </div>
            <div class="avatar-grid" role="group" aria-labelledby="ob-title-2"></div>
            <p class="field-error" id="ob-avatar-error" hidden>Pick an avatar to continue.</p>
            <div class="form-row">
              <button type="button" class="btn btn-outline" id="ob-back">Back</button>
              <button type="button" class="btn btn-primary" id="ob-finish" aria-disabled="true">Continue</button>
            </div>
          </div>
        </main>
      </div>`;
    document.body.appendChild(root);
    document.body.style.overflow = 'hidden';
    document.querySelector('.app').setAttribute('inert', '');

    const nameInput = root.querySelector('#ob-name');
    const nameError = root.querySelector('#ob-name-error');
    const finishBtn = root.querySelector('#ob-finish');
    const avatarError = root.querySelector('#ob-avatar-error');
    let chosen = null;

    const existing = wa().readSettings ? wa().readSettings().userName : '';
    if (existing) nameInput.value = existing;
    setTimeout(() => nameInput.focus(), 50);

    wa().buildAvatarGrid(root.querySelector('.avatar-grid'), null, (id) => {
      chosen = id;
      finishBtn.setAttribute('aria-disabled', 'false');
      avatarError.hidden = true;
    });

    function goTo(step) {
      root.querySelectorAll('.welcome-step').forEach((el) => { el.hidden = el.dataset.step !== String(step); });
      root.scrollTop = 0;
      const heading = root.querySelector(`.welcome-step[data-step="${step}"] h1`);
      heading && heading.focus();
    }

    root.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!nameInput.value.trim()) {
        nameError.hidden = false;
        nameInput.setAttribute('aria-invalid', 'true');
        nameInput.focus();
        return;
      }
      nameError.hidden = true;
      nameInput.removeAttribute('aria-invalid');
      goTo(2);
    });
    nameInput.addEventListener('input', () => { if (nameInput.value.trim()) nameError.hidden = true; });
    root.querySelector('#ob-back').addEventListener('click', () => goTo(1));

    finishBtn.addEventListener('click', () => {
      if (!chosen) { avatarError.hidden = false; return; }
      const name = nameInput.value.trim();
      wa().writeSettings && wa().writeSettings({ userName: name });
      wa().updateWelcomeBanner && wa().updateWelcomeBanner(name);
      wa().setAvatar && wa().setAvatar(chosen);
      localStorage.setItem(ONBOARDED_KEY, 'true');

      root.remove();
      document.body.style.overflow = '';
      document.querySelector('.app').removeAttribute('inert');

      // Next: let them customize, then the tour once they save or leave Settings
      wa().openSettings && wa().openSettings({ hint: true });
      document.addEventListener('settingsClosed', () => setTimeout(startTour, 300), { once: true });
    });
  }

  /* ---------------- Guided tour ---------------- */

  const TOOL_STEPS = [
    ['mood-tracker', 'Mood tracker', 'Pick the line that matches how you feel, add a word, and look back at your mood history over time.'],
    ['journal', 'Journal', 'Write down your thoughts. Entries are saved privately in this browser and you can read them again in your history.'],
    ['audio-player', 'Relaxing audio', 'Ocean, rain, nature, fire and more. Play one and adjust its volume to relax or focus.'],
    ['chat', 'Venting bot', 'Talk about whatever is on your mind. The AI listens without judgement. You can also tap the mic and speak.'],
    ['bubble-game', 'Mini game', 'Pop as many bubbles as you can in 60 seconds. Each one is a worry floating away.'],
    ['breathe', 'Breathe', 'Follow the wave: breathe in, hold, breathe out. Pick a duration and press Start.'],
    ['quran', 'Quran', 'Read any surah in Arabic with an English translation, and listen to a recitation that highlights each verse as it plays.'],
  ];
  const IN_TABBAR = ['mood-tracker', 'journal', 'breathe', 'chat'];

  // Each step can point at something different on PC (sidebar) and phone (bottom bar or More page)
  const STEPS = [
    { title: 'Quick tour', text: "Let's take a one-minute look around. You can skip anytime with the link below or the Esc key." },
    { view: 'mood-tracker', target: '#quotes', title: 'Daily calm', text: 'A new calming quote drifts in every few seconds.' },
    {
      title: 'Your toolkit',
      pc: { target: '.sidebar-nav', text: 'Everything in WaveAway lives in this sidebar. Here is what each tool does.' },
      phone: { target: '.tabbar', text: 'Your main tools live in this bar. The rest are under More. Here is what each tool does.' },
    },
    ...TOOL_STEPS.map(([id, title, text]) => ({
      title, text,
      pc: { view: id, target: `.sidebar [data-view="${id}"]` },
      phone: IN_TABBAR.includes(id)
        ? { view: id, target: `.tabbar [data-view="${id}"]` }
        : { view: 'more', target: `.more-list [data-view="${id}"]` },
    })),
    {
      title: 'Your avatar',
      pc: { target: '#sidebar-settings .avatar-img', text: 'Your picture and name show here. You can choose a different avatar anytime in Settings.' },
      phone: { target: '#topbar-avatar', text: 'Your picture shows here. Tap it to open Settings and choose a different avatar.' },
    },
    {
      title: 'Settings',
      text: 'Change your name, birthday or theme, retake the stress check or replay this tour.',
      pc: { target: '#sidebar-settings' },
      phone: { view: 'more', target: '.more-list [data-view="settings"]' },
    },
    { title: "You're all set", text: 'Take a deep breath and enjoy WaveAway.', last: true },
  ];

  let tour = null;

  function resolve(step) {
    const extra = (wa().isPhone && wa().isPhone() ? step.phone : step.pc) || {};
    return Object.assign({}, step, extra);
  }

  function startTour() {
    if (tour) return;
    wa().closeSettings && wa().closeSettings();
    if (wa().currentView && wa().currentView() === 'stress-check') wa().switchTab('mood-tracker');

    const root = document.createElement('div');
    root.className = 'wa-tour';
    root.innerHTML = `
      <div class="wa-tour-blocker"></div>
      <div class="wa-tour-spot" aria-hidden="true"></div>
      <div class="wa-tour-card" role="dialog" aria-modal="true" aria-labelledby="wa-tour-title" aria-describedby="wa-tour-text">
        <div class="wa-tour-progress"><span></span></div>
        <h2 id="wa-tour-title"></h2>
        <p class="wa-tour-text" id="wa-tour-text" aria-live="polite"></p>
        <div class="wa-tour-actions">
          <button type="button" class="link-btn wa-tour-skip">Skip tour</button>
          <div class="wa-tour-nav">
            <span class="wa-tour-count"></span>
            <button type="button" class="btn btn-outline btn-sm wa-tour-back">Back</button>
            <button type="button" class="btn btn-primary btn-sm wa-tour-next">Next</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(root);
    document.querySelector('.app').setAttribute('aria-hidden', 'true');

    tour = { root, index: 0, spot: root.querySelector('.wa-tour-spot'), card: root.querySelector('.wa-tour-card'), target: null };

    root.querySelector('.wa-tour-skip').addEventListener('click', () => endTour());
    root.querySelector('.wa-tour-back').addEventListener('click', () => showStep(tour.index - 1));
    root.querySelector('.wa-tour-next').addEventListener('click', () => {
      if (tour.index >= STEPS.length - 1) endTour();
      else showStep(tour.index + 1);
    });
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', position, { passive: true });

    showStep(0);
  }

  function onKey(e) {
    if (!tour) return;
    if (e.key === 'Escape') endTour();
    else if (e.key === 'ArrowRight') tour.root.querySelector('.wa-tour-next').click();
    else if (e.key === 'ArrowLeft' && tour.index > 0) showStep(tour.index - 1);
    else if (e.key === 'Tab') {
      // Keep keyboard focus inside the tour card
      const items = [...tour.card.querySelectorAll('button')].filter((b) => b.offsetParent && getComputedStyle(b).visibility !== 'hidden');
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }

  function onResize() { if (tour) showStep(tour.index); }

  async function showStep(i) {
    if (!tour || i < 0 || i >= STEPS.length) return;
    tour.index = i;
    const step = resolve(STEPS[i]);

    if (step.view && wa().switchTab) await wa().switchTab(step.view);
    if (!tour) return;
    tour.target = step.target ? document.querySelector(step.target) : null;

    const card = tour.card;
    card.querySelector('#wa-tour-title').textContent = step.title;
    card.querySelector('.wa-tour-text').textContent = step.text;
    card.querySelector('.wa-tour-count').textContent = `${i + 1} / ${STEPS.length}`;
    card.querySelector('.wa-tour-progress span').style.width = `${((i + 1) / STEPS.length) * 100}%`;
    card.querySelector('.wa-tour-back').style.visibility = i === 0 ? 'hidden' : 'visible';
    card.querySelector('.wa-tour-next').textContent = step.last ? 'Finish' : (i === 0 ? "Let's go" : 'Next');
    card.querySelector('.wa-tour-skip').style.visibility = step.last ? 'hidden' : 'visible';

    if (tour.target && !tour.target.closest('.sidebar, .tabbar, .topbar')) {
      tour.target.scrollIntoView({ block: 'center', behavior: 'auto' });
    }
    position();
    card.querySelector('.wa-tour-next').focus({ preventScroll: true });
  }

  function position() {
    if (!tour) return;
    const { spot, card, target } = tour;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardRect = card.getBoundingClientRect();
    const gap = 16;

    if (!target) {
      spot.classList.add('none');
      card.style.left = `${Math.max(12, (vw - cardRect.width) / 2)}px`;
      card.style.top = `${Math.max(12, (vh - cardRect.height) / 2)}px`;
      return;
    }

    spot.classList.remove('none');
    const r = target.getBoundingClientRect();
    const pad = 6;
    spot.style.left = `${r.left - pad}px`;
    spot.style.top = `${r.top - pad}px`;
    spot.style.width = `${r.width + pad * 2}px`;
    spot.style.height = `${r.height + pad * 2}px`;
    spot.style.borderRadius = target.matches('.avatar-img, #topbar-avatar') ? '50%' : '16px';

    let top, left;
    const roomRight = vw - r.right - pad - gap;
    if (roomRight >= cardRect.width + 12 && r.height > cardRect.height * 0.5 && !wa().isPhone()) {
      // Tall targets on the left (the sidebar): put the card beside them
      left = r.right + pad + gap;
      top = Math.min(Math.max(12, r.top + r.height / 2 - cardRect.height / 2), vh - cardRect.height - 12);
    } else {
      // Otherwise below the target, then above, otherwise centred
      if (r.bottom + pad + gap + cardRect.height <= vh - 12) top = r.bottom + pad + gap;
      else if (r.top - pad - gap - cardRect.height >= 12) top = r.top - pad - gap - cardRect.height;
      else top = (vh - cardRect.height) / 2;
      left = r.left + r.width / 2 - cardRect.width / 2;
      if (!wa().isPhone() && r.right < vw * 0.3) left = r.right + pad + gap; // sidebar links: to the right
    }
    left = Math.min(Math.max(12, left), vw - cardRect.width - 12);
    card.style.left = `${left}px`;
    card.style.top = `${Math.max(12, top)}px`;
  }

  function endTour() {
    if (!tour) return;
    const { root } = tour;
    tour = null;
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('scroll', position);
    root.remove();
    document.querySelector('.app').removeAttribute('aria-hidden');
    localStorage.setItem(TOUR_KEY, 'true');
    wa().switchTab && wa().switchTab('mood-tracker');
    window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
    // Offer the stress check once, after the tour
    setTimeout(() => window.maybeShowStressTest && window.maybeShowStressTest(), 400);
  }

  /* ---------------- Start ---------------- */

  document.addEventListener('DOMContentLoaded', () => {
    window.WaveAway = Object.assign(window.WaveAway || {}, { startTour });
    if (!localStorage.getItem(ONBOARDED_KEY)) {
      showWelcome();
    } else if (!localStorage.getItem(TOUR_KEY)) {
      setTimeout(startTour, 600);
    } else {
      setTimeout(() => window.maybeShowStressTest && window.maybeShowStressTest(), 600);
    }
  });
})();
