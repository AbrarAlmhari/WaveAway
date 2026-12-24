// Quran tab: text, translation and recitation from the free alquran.cloud API.
// No API key needed. Audio is played verse by verse so the current verse can be highlighted.
(function () {
  const API = 'https://api.alquran.cloud/v1';
  const TEXT_EDITION = 'quran-uthmani';
  const TRANSLATION_EDITION = 'en.sahih';
  const PREFS_KEY = 'waveaway-quran';

  const cache = new Map(); // "surah|reciter" -> data
  let surahList = [];
  let current = null;      // { number, ayahs: [{ar, en, audio, n}] , meta }
  let playIndex = -1;
  let playing = false;
  const audio = new Audio();
  const nextAudio = new Audio(); // preloads the following verse for smoother playback
  audio.preload = 'auto';
  nextAudio.preload = 'auto';

  let els = {};
  let loadToken = 0;

  function prefs() {
    try { return Object.assign({ surah: 1, reciter: 'ar.alafasy', translation: true }, JSON.parse(localStorage.getItem(PREFS_KEY) || '{}')); }
    catch (e) { return { surah: 1, reciter: 'ar.alafasy', translation: true }; }
  }
  function savePrefs(patch) { localStorage.setItem(PREFS_KEY, JSON.stringify(Object.assign(prefs(), patch))); }

  async function getJSON(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    if (json.code !== 200) throw new Error(json.status || 'API error');
    return json.data;
  }

  async function loadSurahList() {
    try {
      const cached = JSON.parse(localStorage.getItem('waveaway-surah-list') || 'null');
      if (Array.isArray(cached) && cached.length === 114) return cached;
    } catch (e) { /* refetch */ }
    const data = await getJSON(`${API}/surah`);
    const list = data.map((s) => ({ number: s.number, name: s.name, englishName: s.englishName, meaning: s.englishNameTranslation, ayahs: s.numberOfAyahs, type: s.revelationType }));
    localStorage.setItem('waveaway-surah-list', JSON.stringify(list));
    return list;
  }

  async function loadSurah(number, reciter) {
    const key = `${number}|${reciter}`;
    if (cache.has(key)) return cache.get(key);
    const [text, translation, recitation] = await getJSON(`${API}/surah/${number}/editions/${TEXT_EDITION},${TRANSLATION_EDITION},${reciter}`);
    let bismillah = '';
    const ayahs = text.ayahs.map((a, i) => {
      let ar = a.text.replace(/^\uFEFF/, '').trim();
      // The API puts the Bismillah inside verse 1 of most surahs; it is shown separately instead
      // (its exact characters vary, so the first four words are moved, exactly as the API sent them)
      if (number !== 1 && number !== 9 && i === 0 && ar.startsWith('بِسْمِ')) {
        const words = ar.split(/\s+/);
        bismillah = words.slice(0, 4).join(' ');
        ar = words.slice(4).join(' ');
      }
      return { n: a.numberInSurah, ar, en: translation.ayahs[i].text, audio: recitation.ayahs[i].audio };
    });
    const data = { number, ayahs, bismillah, meta: { name: text.name, englishName: text.englishName, meaning: text.englishNameTranslation, type: text.revelationType, count: text.numberOfAyahs } };
    cache.set(key, data);
    return data;
  }

  function escapeHtml(text) {
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function setStatus(html, isError) {
    els.status.innerHTML = html;
    els.status.classList.toggle('error', !!isError);
  }

  function toArabicDigits(n) {
    return String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
  }

  function render() {
    const { meta, ayahs, number } = current;
    els.head.innerHTML = `
      <h2 class="quran-surah-ar" lang="ar" dir="rtl">${escapeHtml(meta.name)}</h2>
      <p class="quran-surah-en"><span>${number}. ${escapeHtml(meta.englishName)}</span> · ${escapeHtml(meta.meaning)} · ${meta.count} verses · ${escapeHtml(meta.type)}</p>`;
    els.bismillah.textContent = current.bismillah || '';
    els.bismillah.hidden = !current.bismillah;
    els.list.innerHTML = ayahs.map((a, i) => `
      <li class="quran-ayah" data-index="${i}" tabindex="0" aria-label="Verse ${a.n}. Press Enter to play from here">
        <p class="quran-ar" lang="ar" dir="rtl">${escapeHtml(a.ar)}<span class="quran-ayah-num" aria-hidden="true">${toArabicDigits(a.n)}</span></p>
        <p class="quran-en">${a.n}. ${escapeHtml(a.en)}</p>
      </li>`).join('');
    els.prevSurah.disabled = number <= 1;
    els.nextSurah.disabled = number >= 114;
    updateNow();
  }

  async function openSurah(number, opts = {}) {
    stop();
    const token = ++loadToken;
    const reciter = els.reciter.value;
    els.surah.value = String(number);
    savePrefs({ surah: number });
    els.list.innerHTML = '';
    els.head.innerHTML = '';
    els.bismillah.hidden = true;
    setStatus('<span class="quran-spinner" aria-hidden="true"></span> Loading surah…');
    els.reader.setAttribute('aria-busy', 'true');
    try {
      const data = await loadSurah(number, reciter);
      if (token !== loadToken) return; // a newer request won
      current = data;
      setStatus('');
      els.reader.removeAttribute('aria-busy');
      render();
      // A new surah starts at its title
      if (!opts.keepScroll && els.player.getBoundingClientRect().top < 0) els.player.scrollIntoView({ block: 'start' });
      if (opts.autoplay) play(0);
    } catch (err) {
      if (token !== loadToken) return;
      console.error('Quran load failed:', err);
      els.reader.removeAttribute('aria-busy');
      setStatus(`Couldn't load the surah. Check your internet connection. <button type="button" class="btn btn-outline btn-sm quran-retry">Try again</button>`, true);
      els.status.querySelector('.quran-retry').addEventListener('click', () => openSurah(number, opts));
    }
  }

  /* ---------- Playback ---------- */

  function highlight(i) {
    els.list.querySelectorAll('.quran-ayah.active').forEach((el) => el.classList.remove('active'));
    const el = els.list.querySelector(`.quran-ayah[data-index="${i}"]`);
    if (!el) return;
    el.classList.add('active');
    // Keep the playing verse in view (the page scrolls; leave room for the phone's bottom bar)
    const r = el.getBoundingClientRect();
    const bottomBar = document.querySelector('.tabbar');
    const barH = bottomBar && getComputedStyle(bottomBar).display !== 'none' ? bottomBar.offsetHeight : 0;
    if (r.top < 80 || r.bottom > window.innerHeight - barH - 40) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: window.scrollY + r.top - (window.innerHeight - barH) / 3, behavior: reduced ? 'auto' : 'smooth' });
    }
  }

  function updateNow() {
    if (!current) return;
    const total = current.ayahs.length;
    if (playIndex >= 0) {
      els.now.innerHTML = `<strong>${escapeHtml(current.meta.englishName)}</strong> · verse ${playIndex + 1} of ${total}`;
      els.bar.style.width = `${((playIndex + 1) / total) * 100}%`;
    } else {
      els.now.innerHTML = `<strong>${escapeHtml(current.meta.englishName)}</strong> · press play to listen`;
      els.bar.style.width = '0%';
    }
    els.play.querySelector('use').setAttribute('href', `assets/icons.svg#i-${playing ? 'pause' : 'play'}`);
    els.play.setAttribute('aria-label', playing ? 'Pause recitation' : 'Play recitation');
    els.play.classList.toggle('is-playing', playing);
  }

  function play(i) {
    if (!current) return;
    if (i >= current.ayahs.length) {
      // Surah finished
      stop();
      els.now.innerHTML = `<strong>${escapeHtml(current.meta.englishName)}</strong> · finished`;
      return;
    }
    playIndex = Math.max(0, i);
    playing = true;
    audio.src = current.ayahs[playIndex].audio;
    audio.play().catch((err) => {
      console.error('Audio play failed:', err);
      playing = false;
      updateNow();
      els.now.textContent = "Couldn't play this verse. Try again.";
    });
    const next = current.ayahs[playIndex + 1];
    if (next) nextAudio.src = next.audio;
    highlight(playIndex);
    updateNow();
  }

  function togglePlay() {
    if (!current) return;
    if (playing) {
      audio.pause();
      playing = false;
    } else if (playIndex >= 0 && audio.src && !audio.ended) {
      audio.play();
      playing = true;
    } else {
      play(playIndex >= 0 ? playIndex : 0);
      return;
    }
    updateNow();
  }

  function stop() {
    audio.pause();
    audio.removeAttribute('src');
    playing = false;
    playIndex = -1;
    if (els.list) els.list.querySelectorAll('.quran-ayah.active').forEach((el) => el.classList.remove('active'));
    updateNow();
  }

  audio.addEventListener('ended', () => { if (playing) play(playIndex + 1); });
  audio.addEventListener('error', () => {
    if (!playing) return;
    console.warn('Verse audio failed, skipping', playIndex + 1);
    play(playIndex + 1);
  });

  /* ---------- Setup ---------- */

  async function initializeQuran() {
    const root = document.querySelector('#quran .quran-wrap');
    if (!root) return;
    els = {
      surah: root.querySelector('#quran-surah'),
      reciter: root.querySelector('#quran-reciter'),
      translation: root.querySelector('#quran-translation'),
      play: root.querySelector('#quran-play'),
      player: root.querySelector('.quran-player'),
      prevAyah: root.querySelector('#quran-prev-ayah'),
      nextAyah: root.querySelector('#quran-next-ayah'),
      now: root.querySelector('#quran-now'),
      bar: root.querySelector('#quran-progress-bar'),
      reader: root.querySelector('#quran-reader'),
      head: root.querySelector('#quran-surah-head'),
      bismillah: root.querySelector('#quran-bismillah'),
      list: root.querySelector('#quran-ayahs'),
      status: root.querySelector('#quran-status'),
      prevSurah: root.querySelector('#quran-prev-surah'),
      nextSurah: root.querySelector('#quran-next-surah'),
    };

    const p = prefs();
    els.reciter.value = p.reciter;
    els.translation.checked = p.translation !== false;
    els.reader.classList.toggle('no-translation', !els.translation.checked);

    els.surah.addEventListener('change', () => openSurah(Number(els.surah.value)));
    els.reciter.addEventListener('change', () => {
      savePrefs({ reciter: els.reciter.value });
      const resumeAt = playing ? playIndex : -1;
      if (current) openSurah(current.number, { keepScroll: true }).then(() => { if (resumeAt >= 0) play(resumeAt); });
    });
    els.translation.addEventListener('change', () => {
      els.reader.classList.toggle('no-translation', !els.translation.checked);
      savePrefs({ translation: els.translation.checked });
    });
    els.play.addEventListener('click', togglePlay);
    els.prevAyah.addEventListener('click', () => current && play(Math.max(0, (playIndex < 0 ? 0 : playIndex) - 1)));
    els.nextAyah.addEventListener('click', () => current && play((playIndex < 0 ? -1 : playIndex) + 1));
    els.prevSurah.addEventListener('click', () => current && current.number > 1 && openSurah(current.number - 1));
    els.nextSurah.addEventListener('click', () => current && current.number < 114 && openSurah(current.number + 1));

    // Click (or Enter) on a verse plays from there
    els.list.addEventListener('click', (e) => {
      const li = e.target.closest('.quran-ayah');
      if (li) play(Number(li.dataset.index));
    });
    els.list.addEventListener('keydown', (e) => {
      const li = e.target.closest('.quran-ayah');
      if (li && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); play(Number(li.dataset.index)); }
    });

    // Pause when leaving the Quran tab
    document.addEventListener('tabShown', (e) => {
      if (e.detail.id !== 'quran' && playing) { audio.pause(); playing = false; updateNow(); }
    });

    try {
      surahList = await loadSurahList();
      els.surah.innerHTML = surahList.map((s) => `<option value="${s.number}">${s.number}. ${s.englishName} (${s.meaning})</option>`).join('');
    } catch (err) {
      console.error('Surah list failed:', err);
      els.surah.innerHTML = Array.from({ length: 114 }, (_, i) => `<option value="${i + 1}">Surah ${i + 1}</option>`).join('');
    }
    openSurah(Number(p.surah) || 1);
  }

  window.initializeQuran = initializeQuran;
})();
