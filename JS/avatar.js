// Avatars: saved as "selectedAvatar" (avatar1 ... avatar9), shown wherever
// an <img data-avatar-img> appears (sidebar, top bar, settings).
(function () {
  const KEY = 'selectedAvatar';
  const FALLBACK = 'assets/Pictures/default-avatar.svg';
  const AVATARS = [
    { id: 'avatar1', label: 'Two fish' },
    { id: 'avatar2', label: 'White cat' },
    { id: 'avatar3', label: 'Parrot' },
    { id: 'avatar4', label: 'Woman in a navy hijab' },
    { id: 'avatar5', label: 'Woman with dark hair' },
    { id: 'avatar6', label: 'Woman in a purple hijab' },
    { id: 'avatar7', label: 'Man in a red shemagh, light background' },
    { id: 'avatar8', label: 'Man in a red shemagh, orange background' },
    { id: 'avatar9', label: 'Man in a red shemagh, green background' },
  ];
  const srcFor = (id) => `assets/Pictures/${id}.jpg`;
  const isValid = (id) => AVATARS.some((a) => a.id === id);

  function current() {
    const id = localStorage.getItem(KEY);
    return isValid(id) ? id : null;
  }

  function paint() {
    const id = current();
    document.querySelectorAll('img[data-avatar-img]').forEach((img) => {
      const src = id ? srcFor(id) : FALLBACK;
      if (img.getAttribute('src') !== src) img.setAttribute('src', src);
    });
  }

  function setAvatar(id) {
    if (!isValid(id)) return;
    localStorage.setItem(KEY, id);
    paint();
  }

  // A grid of round buttons; used by the dialog here and by the welcome step
  function buildGrid(container, selected, onPick) {
    container.innerHTML = '';
    AVATARS.forEach((a) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'avatar-choice';
      btn.dataset.avatar = a.id;
      btn.setAttribute('aria-label', a.label);
      btn.setAttribute('aria-pressed', a.id === selected ? 'true' : 'false');
      const img = document.createElement('img');
      img.src = srcFor(a.id);
      img.alt = '';
      img.loading = 'lazy';
      btn.appendChild(img);
      btn.addEventListener('click', () => {
        container.querySelectorAll('.avatar-choice').forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        onPick(a.id);
      });
      container.appendChild(btn);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    // A missing picture falls back to the default one
    document.querySelectorAll('img[data-avatar-img]').forEach((img) => {
      img.addEventListener('error', () => { if (!img.src.endsWith('default-avatar.svg')) img.src = FALLBACK; });
    });
    paint();

    const dialog = document.getElementById('avatar-dialog');
    const grid = dialog && dialog.querySelector('[data-avatar-grid]');
    if (!dialog || !grid) return;
    let picked = null;

    function open() {
      picked = current() || AVATARS[0].id;
      buildGrid(grid, picked, (id) => { picked = id; });
      dialog.showModal();
      const sel = grid.querySelector('[aria-pressed="true"]');
      if (sel) sel.focus();
    }

    document.getElementById('avatar-cancel').addEventListener('click', () => dialog.close());
    document.getElementById('avatar-done').addEventListener('click', () => {
      const changed = picked && picked !== current();
      if (picked) setAvatar(picked);
      dialog.close();
      if (changed && window.WaveAway.showToast) window.WaveAway.showToast('Avatar updated');
    });
    // Click on the dimmed backdrop closes it
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

    window.WaveAway.openAvatarPicker = open;
  });

  window.WaveAway = Object.assign(window.WaveAway || {}, { setAvatar, buildAvatarGrid: buildGrid, avatarList: AVATARS });
})();
