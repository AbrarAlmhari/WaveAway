// Settings page: name, birthday (English month/day/year pickers), automatic age, theme.
// Saved in localStorage under "waveaway-settings" as
// { userName, userAge, userBirthday (YYYY-MM-DD), darkMode }.
(function () {
  const STORAGE_KEY = 'waveaway-settings';
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
  const DEFAULTS = { userName: '', userAge: '', userBirthday: '', darkMode: false };

  function readSettings() {
    try {
      return Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'));
    } catch (e) {
      return Object.assign({}, DEFAULTS);
    }
  }

  function writeSettings(patch) {
    const settings = Object.assign(readSettings(), patch);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    return settings;
  }

  function applyTheme(darkMode) {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', darkMode ? '#12335F' : '#E6F2FB');
  }

  // The saved name shows in the sidebar and in the mood page greeting
  function updateWelcomeBanner(userName) {
    const name = (userName || '').trim();
    document.querySelectorAll('[data-user-name]').forEach((el) => { el.textContent = name || 'You'; });
    const greeting = document.getElementById('mood-welcome');
    if (greeting) {
      greeting.textContent = name ? `Welcome, ${name}. Let’s WaveAway your stress.` : 'Welcome. Let’s WaveAway your stress.';
    }
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function ageFromBirthday(iso) {
    const [y, m, d] = (iso || '').split('-').map(Number);
    if (!y || !m || !d) return '';
    const today = new Date();
    let age = today.getFullYear() - y;
    if (today.getMonth() + 1 < m || (today.getMonth() + 1 === m && today.getDate() < d)) age--;
    return age > 0 && age <= 120 ? String(age) : '';
  }

  document.addEventListener('DOMContentLoaded', () => {
    const view = document.getElementById('settings');
    const form = document.getElementById('settings-form');
    if (!view || !form) return;
    const hint = document.getElementById('settings-hint');
    const nameInput = document.getElementById('user-name');
    const monthSel = document.getElementById('birthday-month');
    const daySel = document.getElementById('birthday-day');
    const yearSel = document.getElementById('birthday-year');
    const ageLine = document.getElementById('settings-age');
    const themeButtons = view.querySelectorAll('[data-theme-choice]');
    let isOpen = false;
    let previewDark = false;

    // Birthday dropdowns (always English, independent of the browser language)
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

    function currentAge() {
      return ageFromBirthday(birthdayValue()) || (birthdayValue() ? '' : readSettings().userAge || '');
    }

    function showAge() {
      const age = currentAge();
      ageLine.textContent = age
        ? `Your age: ${age}. It is filled in from your birthday.`
        : 'Your age is filled in from your birthday.';
    }

    [monthSel, daySel, yearSel].forEach((sel) => sel.addEventListener('change', () => { refreshDays(); showAge(); }));

    function setThemeChoice(dark) {
      previewDark = dark;
      themeButtons.forEach((btn) => {
        const on = (btn.dataset.themeChoice === 'dark') === dark;
        btn.setAttribute('aria-checked', on ? 'true' : 'false');
        btn.tabIndex = on ? 0 : -1;
      });
    }
    themeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        setThemeChoice(btn.dataset.themeChoice === 'dark');
        applyTheme(previewDark); // preview; kept only after Save
      });
      btn.addEventListener('keydown', (e) => {
        if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
        e.preventDefault();
        const other = [...themeButtons].find((b) => b !== btn);
        other.focus();
        other.click();
      });
    });

    function loadIntoForm() {
      const s = readSettings();
      nameInput.value = s.userName || '';
      const [y, m, d] = (s.userBirthday || '').split('-');
      yearSel.value = y || '';
      monthSel.value = m ? String(Number(m)) : '';
      refreshDays();
      daySel.value = d ? String(Number(d)) : '';
      setThemeChoice(s.darkMode === true);
      showAge();
    }

    function open(options) {
      hint.hidden = !(options && options.hint);
      if (window.WaveAway.currentView && window.WaveAway.currentView() !== 'settings') {
        window.WaveAway.switchTab('settings'); // fires tabShown, which calls enter()
      } else {
        enter();
      }
    }

    function enter() {
      if (isOpen) return;
      isOpen = true;
      loadIntoForm();
    }

    function close() {
      if (!isOpen) return;
      isOpen = false;
      hint.hidden = true;
      applyTheme(readSettings().darkMode === true); // undo an unsaved theme preview
      document.dispatchEvent(new CustomEvent('settingsClosed'));
    }

    document.addEventListener('tabShown', (e) => {
      if (e.detail.id === 'settings') enter();
      else close();
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const birthday = birthdayValue();
      const s = writeSettings({
        userName: nameInput.value.trim(),
        userAge: birthday ? ageFromBirthday(birthday) : readSettings().userAge,
        userBirthday: birthday,
        darkMode: previewDark,
      });
      applyTheme(s.darkMode);
      updateWelcomeBanner(s.userName);
      showToast('Settings saved');
      isOpen = false;
      hint.hidden = true;
      document.dispatchEvent(new CustomEvent('settingsClosed', { detail: { saved: true } }));
      isOpen = true; // still on the page: later changes can be saved again
    });

    document.getElementById('settings-change-avatar').addEventListener('click', () => {
      window.WaveAway.openAvatarPicker && window.WaveAway.openAvatarPicker();
    });
    document.getElementById('settings-logout').addEventListener('click', () => {
      localStorage.removeItem('waveawayLoggedIn');
    });

    updateWelcomeBanner(readSettings().userName);
    document.addEventListener('componentLoaded', (e) => {
      if (e.detail.id === 'mood-tracker') updateWelcomeBanner(readSettings().userName);
    });
    if (window.WaveAway.currentView && window.WaveAway.currentView() === 'settings') enter();

    Object.assign(window.WaveAway, {
      openSettings: open,
      closeSettings: close,
    });
  });

  window.WaveAway = Object.assign(window.WaveAway || {}, {
    readSettings,
    writeSettings,
    applyTheme,
    updateWelcomeBanner,
    showToast,
  });
})();
