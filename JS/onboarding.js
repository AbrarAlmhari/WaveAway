// First visit: ask for a name and an avatar, open Settings to customize,
// then a skippable guided tour, then the stress check.
// Returning visitors skip straight to the dashboard.
(function () {
  const ONBOARDED_KEY = 'waveaway-onboarded';
  const TOUR_KEY = 'waveaway-tour-done';
  const AVATARS = ['avatar1', 'avatar2', 'avatar3', 'avatar4', 'avatar5', 'avatar6', 'avatar7', 'avatar8', 'avatar9'];

  const wa = () => window.WaveAway || {};

  /* ---------------- Welcome card (name + avatar) ---------------- */

  function showWelcome() {
    const overlay = document.createElement('div');
    overlay.className = 'ob-overlay';
    overlay.innerHTML = `
      <div class="ob-card" role="dialog" aria-modal="true" aria-labelledby="ob-title">
        <img class="ob-logo" src="assets/Pictures/3dabe40b-a74f-4c07-9dc5-2ebba7d08737_removalai_preview.png" alt="">
        <div class="ob-steps" aria-hidden="true"><span class="ob-dot active"></span><span class="ob-dot"></span></div>

        <form class="ob-step active" data-step="1" novalidate>
          <h2 id="ob-title">Welcome to WaveAway</h2>
          <p class="ob-sub">A calm space to breathe, vent and unwind. First, what should we call you?</p>
          <input class="ob-input" id="ob-name" type="text" maxlength="30" placeholder="Your name" autocomplete="given-name" required>
          <p class="ob-error" id="ob-name-error" hidden>Please enter your name to continue.</p>
          <div class="ob-actions"><button type="submit" class="ob-btn primary">Next <i class="fas fa-arrow-right" aria-hidden="true"></i></button></div>
        </form>

        <div class="ob-step" data-step="2">
          <h2>Pick your avatar</h2>
          <p class="ob-sub">This shows in the top corner. You can change it anytime.</p>
          <div class="ob-avatar-grid" role="radiogroup" aria-label="Avatars">
            ${AVATARS.map((id, i) => `
              <button type="button" class="ob-avatar" role="radio" aria-checked="false" data-avatar="${id}" aria-label="Avatar ${i + 1}">
                <img src="assets/Pictures/${id}.jpg" alt="" loading="lazy">
              </button>`).join('')}
          </div>
          <div class="ob-actions">
            <button type="button" class="ob-btn ghost" id="ob-back"><i class="fas fa-arrow-left" aria-hidden="true"></i> Back</button>
            <button type="button" class="ob-btn primary" id="ob-finish" disabled>Continue</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    document.body.classList.add('ob-open');
    requestAnimationFrame(() => overlay.classList.add('show'));

    const nameInput = overlay.querySelector('#ob-name');
    const nameError = overlay.querySelector('#ob-name-error');
    const finishBtn = overlay.querySelector('#ob-finish');
    const dots = overlay.querySelectorAll('.ob-dot');
    let chosen = null;

    const existing = wa().readSettings ? wa().readSettings().userName : '';
    if (existing) nameInput.value = existing;
    setTimeout(() => nameInput.focus(), 250);

    function goTo(step) {
      overlay.querySelectorAll('.ob-step').forEach((el) => el.classList.toggle('active', el.dataset.step === String(step)));
      dots.forEach((d, i) => d.classList.toggle('active', i < step));
    }

    overlay.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!nameInput.value.trim()) {
        nameError.hidden = false;
        nameInput.focus();
        return;
      }
      nameError.hidden = true;
      goTo(2);
    });
    nameInput.addEventListener('input', () => { if (nameInput.value.trim()) nameError.hidden = true; });

    overlay.querySelector('#ob-back').addEventListener('click', () => goTo(1));

    overlay.querySelectorAll('.ob-avatar').forEach((btn) => {
      btn.addEventListener('click', () => {
        overlay.querySelectorAll('.ob-avatar').forEach((b) => {
          b.classList.toggle('selected', b === btn);
          b.setAttribute('aria-checked', b === btn ? 'true' : 'false');
        });
        chosen = btn.dataset.avatar;
        finishBtn.disabled = false;
      });
    });

    finishBtn.addEventListener('click', () => {
      if (!chosen) return;
      const name = nameInput.value.trim();
      wa().writeSettings && wa().writeSettings({ userName: name });
      wa().updateWelcomeBanner && wa().updateWelcomeBanner(name);
      wa().setAvatar && wa().setAvatar(chosen);
      localStorage.setItem(ONBOARDED_KEY, 'true');

      overlay.classList.remove('show');
      document.body.classList.remove('ob-open');
      setTimeout(() => overlay.remove(), 300);

      // Next: let them customize, then the tour once Settings is closed or saved
      setTimeout(() => {
        wa().openSettings && wa().openSettings({ hint: true });
        document.addEventListener('settingsClosed', () => setTimeout(startTour, 350), { once: true });
      }, 350);
    });
  }

  /* ---------------- Guided tour ---------------- */

  const STEPS = [
    { title: 'Quick tour', text: "Let's take a one-minute look around. You can skip anytime with the button below or the Esc key." },
    { target: '#quotes .quotes-box', title: 'Daily calm', text: 'A new calming quote drifts in every few seconds.' },
    { target: '.tabs', title: 'Your toolkit', text: 'Everything in WaveAway lives in these tabs. Here is what each one does.' },
    { tab: 'mood-tracker', title: 'Mood Tracker', text: 'Tap the emoji that matches how you feel, add a word, and look back at your mood history over time.' },
    { tab: 'journal', title: 'Journal', text: 'Write down your thoughts. Entries are saved privately in this browser and you can read them again under History.' },
    { tab: 'audio-player', title: 'Relaxing Audio', text: 'Ocean, rain, nature, fire and more. Play one and adjust its volume to relax or focus.' },
    { tab: 'chat', title: 'Venting Bot', text: "Talk about whatever is on your mind. The AI listens without judgement. You can also tap the mic and speak." },
    { tab: 'bubble-game', title: 'Mini Game', text: 'Pop as many bubbles as you can in 60 seconds. Each one is a worry floating away.' },
    { tab: 'breathe', title: 'Breathe', text: 'Follow the circle: breathe in, hold, breathe out. Pick a duration and press Start.' },
    { tab: 'quran', title: 'Quran', text: 'Read any surah in Arabic with an English translation, and listen to a recitation that highlights each verse as it plays.' },
    { target: '#avatar-button', title: 'Your avatar', text: 'Click your picture anytime to choose a different avatar.' },
    { target: '#settings-btn', title: 'Settings', text: 'Change your name, birthday or theme, retake the stress check or replay this tour.' },
    { title: "You're all set", text: 'Take a deep breath and enjoy WaveAway.', last: true },
  ];

  let tour = null;

  function startTour() {
    if (tour) return;
    wa().closeSettings && wa().closeSettings();

    const root = document.createElement('div');
    root.className = 'wa-tour';
    root.innerHTML = `
      <div class="wa-tour-blocker"></div>
      <div class="wa-tour-spot" aria-hidden="true"></div>
      <div class="wa-tour-card" role="dialog" aria-modal="true" aria-live="polite" aria-labelledby="wa-tour-title">
        <div class="wa-tour-progress"><span></span></div>
        <h3 id="wa-tour-title"></h3>
        <p class="wa-tour-text"></p>
        <div class="wa-tour-actions">
          <button type="button" class="wa-tour-skip">Skip tour</button>
          <div class="wa-tour-nav">
            <span class="wa-tour-count"></span>
            <button type="button" class="ob-btn ghost wa-tour-back">Back</button>
            <button type="button" class="ob-btn primary wa-tour-next">Next</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(root);

    tour = {
      root,
      index: 0,
      spot: root.querySelector('.wa-tour-spot'),
      card: root.querySelector('.wa-tour-card'),
      target: null,
    };

    root.querySelector('.wa-tour-skip').addEventListener('click', () => endTour());
    root.querySelector('.wa-tour-back').addEventListener('click', () => showStep(tour.index - 1));
    root.querySelector('.wa-tour-next').addEventListener('click', () => {
      if (tour.index >= STEPS.length - 1) endTour();
      else showStep(tour.index + 1);
    });
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, { passive: true });

    requestAnimationFrame(() => root.classList.add('show'));
    showStep(0);
  }

  function onKey(e) {
    if (!tour) return;
    if (e.key === 'Escape') endTour();
    else if (e.key === 'ArrowRight') tour.root.querySelector('.wa-tour-next').click();
    else if (e.key === 'ArrowLeft' && tour.index > 0) showStep(tour.index - 1);
  }

  async function showStep(i) {
    if (!tour || i < 0 || i >= STEPS.length) return;
    tour.index = i;
    const step = STEPS[i];

    if (step.tab && wa().switchTab) await wa().switchTab(step.tab);
    const selector = step.tab ? `.tab-btn[data-tab="${step.tab}"]` : step.target;
    tour.target = selector ? document.querySelector(selector) : null;

    const card = tour.card;
    card.querySelector('#wa-tour-title').textContent = step.title;
    card.querySelector('.wa-tour-text').textContent = step.text;
    card.querySelector('.wa-tour-count').textContent = `${i + 1} / ${STEPS.length}`;
    card.querySelector('.wa-tour-progress span').style.width = `${((i + 1) / STEPS.length) * 100}%`;
    card.querySelector('.wa-tour-back').style.visibility = i === 0 ? 'hidden' : 'visible';
    card.querySelector('.wa-tour-next').textContent = step.last ? 'Finish' : (i === 0 ? "Let's go" : 'Next');
    card.querySelector('.wa-tour-skip').style.visibility = step.last ? 'hidden' : 'visible';

    if (tour.target) {
      tour.target.scrollIntoView({ block: 'center', behavior: 'auto' });
    }
    card.classList.remove('enter');
    void card.offsetWidth;
    card.classList.add('enter');
    position();
    card.querySelector('.wa-tour-next').focus({ preventScroll: true });
  }

  function position() {
    if (!tour) return;
    const { spot, card, target } = tour;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardRect = card.getBoundingClientRect();
    const gap = 14;

    if (!target) {
      // Centered step: dim everything, no spotlight
      spot.classList.add('none');
      card.style.left = `${Math.max(12, (vw - cardRect.width) / 2)}px`;
      card.style.top = `${Math.max(12, (vh - cardRect.height) / 2)}px`;
      return;
    }

    spot.classList.remove('none');
    const r = target.getBoundingClientRect();
    const pad = 8;
    spot.style.left = `${r.left - pad}px`;
    spot.style.top = `${r.top - pad}px`;
    spot.style.width = `${r.width + pad * 2}px`;
    spot.style.height = `${r.height + pad * 2}px`;
    const round = target.matches('#avatar-button, #settings-btn');
    spot.style.borderRadius = round ? '50%' : '14px';

    // Prefer below the target, then above, otherwise pin to the bottom of the screen
    let top;
    if (r.bottom + pad + gap + cardRect.height <= vh - 12) top = r.bottom + pad + gap;
    else if (r.top - pad - gap - cardRect.height >= 12) top = r.top - pad - gap - cardRect.height;
    else top = vh - cardRect.height - 12;

    let left = r.left + r.width / 2 - cardRect.width / 2;
    left = Math.min(Math.max(12, left), vw - cardRect.width - 12);
    card.style.left = `${left}px`;
    card.style.top = `${Math.max(12, top)}px`;
  }

  function endTour() {
    if (!tour) return;
    const { root } = tour;
    tour = null;
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('resize', position);
    window.removeEventListener('scroll', position);
    root.classList.remove('show');
    setTimeout(() => root.remove(), 300);
    localStorage.setItem(TOUR_KEY, 'true');
    wa().switchTab && wa().switchTab('mood-tracker');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Offer the stress check once, after the tour
    setTimeout(() => window.maybeShowStressTest && window.maybeShowStressTest(), 500);
  }

  /* ---------------- Start ---------------- */

  document.addEventListener('DOMContentLoaded', () => {
    window.WaveAway = Object.assign(window.WaveAway || {}, { startTour });
    if (!localStorage.getItem(ONBOARDED_KEY)) {
      setTimeout(showWelcome, 300);
    } else if (!localStorage.getItem(TOUR_KEY)) {
      setTimeout(startTour, 600);
    } else {
      setTimeout(() => window.maybeShowStressTest && window.maybeShowStressTest(), 600);
    }
  });
})();
