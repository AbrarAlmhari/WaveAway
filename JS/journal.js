// Journal. Entries are saved in localStorage "journal" as
// [{ id: number, title, content, date: ISO string }, ...].
// PC shows writing and history side by side; phones switch between them.
(function () {
  function readEntries() {
    try {
      const list = JSON.parse(localStorage.getItem('journal') || '[]');
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function toast(message) {
    window.WaveAway && window.WaveAway.showToast && window.WaveAway.showToast(message);
  }

  const formatDate = (d) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const formatTime = (d) => d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });

  function when(d) {
    if (isNaN(d)) return '';
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    if (d.toDateString() === today.toDateString()) return `Today, ${formatTime(d)}`;
    if (d.toDateString() === yesterday.toDateString()) return `Yesterday, ${formatTime(d)}`;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function initializeJournal() {
    const root = document.getElementById('journal');
    if (!root) return;
    const form = root.querySelector('.journal-form');
    const titleInput = document.getElementById('journal-title');
    const contentInput = document.getElementById('journal-content');
    const list = document.getElementById('entries-list');
    const sortSelect = document.getElementById('sort-entries');
    const layout = root.querySelector('.journal-layout');
    const tabs = root.querySelectorAll('.journal-tab');
    const dialog = document.getElementById('journal-dialog');

    function showSection(name, focus) {
      layout.dataset.show = name;
      tabs.forEach((t) => {
        const on = t.dataset.section === name;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        if (on && focus) t.focus();
      });
      if (name === 'history') render();
    }
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => showSection(tab.dataset.section));
      tab.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        showSection(tab.dataset.section === 'write' ? 'history' : 'write', true);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = titleInput.value.trim();
      const content = contentInput.value.trim();
      if (!title || !content) {
        toast('Please fill in both title and content');
        (title ? contentInput : titleInput).focus();
        return;
      }
      const entries = readEntries();
      entries.push({ id: Date.now(), title, content, date: new Date().toISOString() });
      localStorage.setItem('journal', JSON.stringify(entries));
      toast('Journal entry saved!');
      titleInput.value = '';
      contentInput.value = '';
      render();
    });

    sortSelect.addEventListener('change', render);

    function render() {
      const entries = readEntries();
      list.innerHTML = '';
      if (!entries.length) {
        const empty = document.createElement('li');
        empty.className = 'empty-state';
        empty.textContent = 'No journal entries yet.';
        list.appendChild(empty);
        return;
      }
      const newest = sortSelect.value !== 'oldest';
      entries.sort((a, b) => (newest ? new Date(b.date) - new Date(a.date) : new Date(a.date) - new Date(b.date)));

      entries.forEach((entry) => {
        const d = new Date(entry.date);
        const content = String(entry.content || '');
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'journal-entry';
        btn.setAttribute('aria-label', `${entry.title || 'Untitled'}, ${isNaN(d) ? '' : formatDate(d)}. Open full entry`);

        const head = document.createElement('span');
        head.className = 'journal-entry-head';
        const t = document.createElement('span');
        t.className = 'journal-entry-title';
        t.textContent = entry.title || 'Untitled';
        const w = document.createElement('span');
        w.className = 'journal-entry-when';
        w.textContent = when(d);
        head.append(t, w);

        const preview = document.createElement('span');
        preview.className = 'journal-entry-preview';
        preview.textContent = content.length > 100 ? `${content.substring(0, 100)}…` : content;

        btn.append(head, preview);
        btn.addEventListener('click', () => openEntry(entry));
        li.appendChild(btn);
        list.appendChild(li);
      });
    }

    function openEntry(entry) {
      const d = new Date(entry.date);
      dialog.querySelector('#journal-dialog-title').textContent = entry.title || 'Untitled';
      dialog.querySelector('.journal-dialog-date').textContent = isNaN(d) ? '' : `${formatDate(d)} at ${formatTime(d)}`;
      const body = dialog.querySelector('.journal-dialog-body');
      body.textContent = String(entry.content || ''); // white-space: pre-wrap keeps the line breaks
      dialog.showModal();
    }
    dialog.querySelector('.journal-dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

    window.addEventListener('storage', (e) => { if (e.key === 'journal') render(); });
    render();
  }

  window.initializeJournal = initializeJournal;
})();
