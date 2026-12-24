// Mood tracker. Entries are saved in localStorage "moods" as
// [{ mood: 'happy', word: 'Peaceful', date: ISO string }, ...].
// Older entries may hold an emoji instead of a mood name: they are read as the matching mood.
(function () {
  const MOODS = ['happy', 'sad', 'angry', 'anxious', 'calm', 'excited'];
  const EMOJI_TO_MOOD = {
    '😊': 'happy', '😀': 'happy', '🙂': 'happy', '😄': 'happy', '😁': 'happy',
    '😔': 'sad', '😢': 'sad', '😞': 'sad', '😭': 'sad', '☹️': 'sad', '🙁': 'sad',
    '😠': 'angry', '😡': 'angry', '🤬': 'angry',
    '😰': 'anxious', '😟': 'anxious', '😨': 'anxious', '😥': 'anxious', '😬': 'anxious',
    '😌': 'calm', '😇': 'calm', '🧘': 'calm',
    '🤩': 'excited', '😃': 'excited', '🥳': 'excited',
  };
  const label = (m) => m.charAt(0).toUpperCase() + m.slice(1);

  let filter = 'all';

  function readMoods() {
    try {
      const list = JSON.parse(localStorage.getItem('moods') || '[]');
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  // Works for 'happy', 'Happy', '😊' and entries with a separate emoji field
  function moodOf(entry) {
    const raw = String((entry && (entry.mood || entry.emoji)) || '').trim();
    const lower = raw.toLowerCase();
    if (MOODS.includes(lower)) return lower;
    if (EMOJI_TO_MOOD[raw]) return EMOJI_TO_MOOD[raw];
    const stripped = raw.replace(/\uFE0F/g, '');
    for (const [emoji, mood] of Object.entries(EMOJI_TO_MOOD)) {
      if (emoji.replace(/\uFE0F/g, '') === stripped) return mood;
    }
    return null;
  }

  function toast(message) {
    window.WaveAway && window.WaveAway.showToast && window.WaveAway.showToast(message);
  }

  function formatDate(date) {
    if (isNaN(date)) return '';
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const time = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    if (date.toDateString() === today.toDateString()) return `Today at ${time}`;
    if (date.toDateString() === yesterday.toDateString()) return `Yesterday at ${time}`;
    return `${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} at ${time}`;
  }

  function svgUse(id, cls) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', cls);
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS(ns, 'use');
    use.setAttribute('href', `assets/icons.svg#${id}`);
    svg.appendChild(use);
    return svg;
  }

  function render() {
    const list = document.getElementById('mood-entries');
    if (!list) return;
    list.innerHTML = '';

    // Keep each entry's position in the saved array so delete removes the right one
    const all = readMoods().map((entry, index) => ({ entry, index, mood: moodOf(entry), date: new Date(entry.date) }));
    all.sort((a, b) => (b.date - a.date) || (b.index - a.index));
    const shown = filter === 'all' ? all : all.filter((x) => x.mood === filter);

    if (!shown.length) {
      const empty = document.createElement('li');
      empty.className = 'empty-state';
      empty.textContent = all.length ? `No ${filter} mood entries found.` : 'No mood entries yet. Start tracking your mood!';
      list.appendChild(empty);
      return;
    }

    shown.forEach(({ entry, index, mood, date }) => {
      const name = mood ? label(mood) : (String(entry.mood || '').trim() || 'Mood');
      const when = formatDate(date);
      const li = document.createElement('li');
      li.className = 'mood-entry';
      li.dataset.mood = mood || '';

      li.appendChild(svgUse(`m-${mood || 'calm'}`, 'line-art mood-entry-line'));
      const text = document.createElement('span');
      text.className = 'mood-entry-text';
      const n = document.createElement('span');
      n.className = 'mood-entry-name';
      n.textContent = name;
      const w = document.createElement('span');
      w.className = 'mood-entry-word';
      w.textContent = entry.word || name;
      text.append(n, w);
      const d = document.createElement('span');
      d.className = 'mood-entry-date';
      d.textContent = when;

      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'delete-mood-btn';
      del.setAttribute('aria-label', `Delete ${name} entry${when ? `, ${when}` : ''}`);
      del.appendChild(svgUse('i-trash', 'icon'));
      del.addEventListener('click', () => deleteEntry(index, entry));

      li.append(text, d, del);
      list.appendChild(li);
    });
  }

  function deleteEntry(index, original) {
    const moods = readMoods();
    // Only delete if the entry at that position is still the same one
    const same = moods[index] && moods[index].date === original.date && moods[index].word === original.word;
    if (!same) return render();
    moods.splice(index, 1);
    localStorage.setItem('moods', JSON.stringify(moods));
    render();
    toast('Mood entry deleted');
  }

  function initializeMoodTracker() {
    const root = document.getElementById('mood-tracker');
    if (!root) return;
    const buttons = root.querySelectorAll('.mood-btn');
    const word = document.getElementById('mood-word');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      });
    });

    function save() {
      const picked = root.querySelector('.mood-btn[aria-pressed="true"]');
      if (!picked) {
        toast('Please pick a mood first');
        buttons[0].focus();
        return;
      }
      const mood = picked.dataset.mood;
      const moods = readMoods();
      moods.push({ mood, word: word.value.trim() || mood, date: new Date().toISOString() });
      localStorage.setItem('moods', JSON.stringify(moods));
      picked.setAttribute('aria-pressed', 'false');
      word.value = '';
      toast('Mood saved');
      render();
    }
    root.querySelector('.save-btn').addEventListener('click', save);
    word.addEventListener('keydown', (e) => { if (e.key === 'Enter') save(); });

    root.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        filter = btn.dataset.filter;
        root.querySelectorAll('.filter-btn').forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        render();
      });
    });

    // Saved in another tab of the browser: refresh the list
    window.addEventListener('storage', (e) => { if (e.key === 'moods') render(); });

    render();
    window.initializeQuotes && window.initializeQuotes();
  }

  window.initializeMoodTracker = initializeMoodTracker;
})();
