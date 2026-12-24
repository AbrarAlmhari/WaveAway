// Settings panel: name, birthday (English month/day/year pickers), age, theme.
// Saved in localStorage under "waveaway-settings".
(function () {
  const STORAGE_KEY = 'waveaway-settings';
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  function readSettings() {
    try {
      return Object.assign({ userName: '', userAge: '', userBirthday: '', darkMode: true },
        JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'));
    } catch (e) {
      return { userName: '', userAge: '', userBirthday: '', darkMode: true };
    }
  }

  function writeSettings(patch) {
    const settings = Object.assign(readSettings(), patch);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    return settings;
  }

  function applyTheme(darkMode) {
    document.body.classList.toggle('light-mode', !darkMode);
    document.documentElement.classList.toggle('light-mode-pending', !darkMode);
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function updateWelcomeBanner(userName) {
    const banner = document.getElementById('welcome-banner');
    if (!banner) return;
    banner.innerHTML = userName
      ? `Welcome, <span class="user-name">${escapeHtml(userName)}</span>! Let's WaveAway your stress.`
      : "Welcome! Let's WaveAway your stress.";
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'settings-toast';
    toast.setAttribute('role', 'status');
    toast.textContent = message;
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 2200);
  }

  function ageFromBirthday(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    if (!y || !m || !d) return '';
    const today = new Date();
    let age = today.getFullYear() - y;
    if (today.getMonth() + 1 < m || (today.getMonth() + 1 === m && today.getDate() < d)) age--;
    return age > 0 && age <= 120 ? String(age) : '';
  }

  document.addEventListener('DOMContentLoaded', () => {
    const panel = document.getElementById('settings-panel');
    const openBtn = document.getElementById('settings-btn');
    const closeBtn = document.getElementById('settings-close');
    const hint = document.getElementById('settings-hint');
    const nameInput = document.getElementById('user-name');
    const ageInput = document.getElementById('user-age');
    const monthSel = document.getElementById('birthday-month');
    const daySel = document.getElementById('birthday-day');
    const yearSel = document.getElementById('birthday-year');
    const themeToggle = document.getElementById('theme-toggle');
    const saveBtn = document.getElementById('save-settings');
    if (!panel || !openBtn) return;

    // Fill the birthday dropdowns (always English, independent of the browser language)
    MONTHS.forEach((name, i) => monthSel.add(new Option(name, String(i + 1))));
    const thisYear = new Date().getFullYear();
    for (let y = thisYear; y >= thisYear - 100; y--) yearSel.add(new Option(String(y), String(y)));

    function refreshDays() {
      const keep = daySel.value;
      const m = Number(monthSel.value) || 1;
      const y = Number(yearSel.value) || 2000; // leap year, so Feb 29 is allowed until a year is chosen
      const count = new Date(y, m, 0).getDate();
      daySel.length = 1;
      for (let d = 1; d <= count; d++) daySel.add(new Option(String(d), String(d)));
      if (keep && Number(keep) <= count) daySel.value = keep;
    }

    function birthdayValue() {
      if (!monthSel.value || !daySel.value || !yearSel.value) return '';
      const pad = (n) => String(n).padStart(2, '0');
      return `${yearSel.value}-${pad(monthSel.value)}-${pad(daySel.value)}`;
    }

    function onBirthdayChange() {
      refreshDays();
      const iso = birthdayValue();
      if (iso) ageInput.value = ageFromBirthday(iso);
    }
    [monthSel, daySel, yearSel].forEach((sel) => sel.addEventListener('change', onBirthdayChange));

    // Age: English digits only (a number input would show Arabic digits on Arabic browsers)
    ageInput.addEventListener('input', () => {
      const western = ageInput.value.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
      ageInput.value = western.replace(/\D/g, '').slice(0, 3);
    });

    function loadIntoForm() {
      const s = readSettings();
      nameInput.value = s.userName || '';
      ageInput.value = s.userAge || '';
      themeToggle.checked = s.darkMode !== false;
      const [y, m, d] = (s.userBirthday || '').split('-');
      yearSel.value = y || '';
      monthSel.value = m ? String(Number(m)) : '';
      refreshDays();
      daySel.value = d ? String(Number(d)) : '';
      applyTheme(s.darkMode !== false);
      updateWelcomeBanner(s.userName);
    }

    function open(options) {
      loadIntoForm();
      hint.hidden = !(options && options.hint);
      panel.classList.add('active');
      openBtn.setAttribute('aria-expanded', 'true');
    }

    function close() {
      if (!panel.classList.contains('active')) return;
      panel.classList.remove('active');
      openBtn.setAttribute('aria-expanded', 'false');
      // Undo an unsaved theme preview
      applyTheme(readSettings().darkMode !== false);
      document.dispatchEvent(new CustomEvent('settingsClosed'));
    }

    openBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      panel.classList.contains('active') ? close() : open();
    });
    closeBtn.addEventListener('click', close);

    document.addEventListener('click', (e) => {
      if (panel.classList.contains('active') && !panel.contains(e.target) && !openBtn.contains(e.target)
          && !e.target.closest('.avatar-modal, .wa-tour, .stress-test-modal')) {
        close();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && panel.classList.contains('active')) close();
    });

    // Preview the theme while the panel is open
    themeToggle.addEventListener('change', () => applyTheme(themeToggle.checked));

    saveBtn.addEventListener('click', () => {
      const s = writeSettings({
        userName: nameInput.value.trim(),
        userAge: ageInput.value.trim(),
        userBirthday: birthdayValue(),
        darkMode: themeToggle.checked,
      });
      applyTheme(s.darkMode);
      updateWelcomeBanner(s.userName);
      panel.classList.remove('active');
      showToast('Settings saved!');
      document.dispatchEvent(new CustomEvent('settingsClosed', { detail: { saved: true } }));
    });

    // Shortcuts inside the panel
    document.getElementById('settings-change-avatar').addEventListener('click', () => {
      document.getElementById('avatar-button').click();
    });
    document.getElementById('settings-restart-tour').addEventListener('click', () => {
      panel.classList.remove('active');
      window.WaveAway && window.WaveAway.startTour && window.WaveAway.startTour();
    });
    document.getElementById('settings-stress-test').addEventListener('click', () => {
      panel.classList.remove('active');
      window.retakeStressTest && window.retakeStressTest();
    });
    document.getElementById('settings-logout').addEventListener('click', () => {
      localStorage.removeItem('waveawayLoggedIn');
    });

    loadIntoForm();

    window.WaveAway = Object.assign(window.WaveAway || {}, {
      openSettings: open,
      closeSettings: close,
      readSettings,
      writeSettings,
      updateWelcomeBanner,
      showToast,
    });
  });
})();
