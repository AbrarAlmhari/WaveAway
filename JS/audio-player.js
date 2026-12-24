// Relaxing sounds. Each card has one Play/Stop button and a volume slider.
// Sounds loop, and only one plays at a time (starting one stops the others).
// initializeAudioPlayer() is called once by main.js when the page is first shown.
(function () {
  function toast(message) {
    window.WaveAway && window.WaveAway.showToast && window.WaveAway.showToast(message);
  }

  function initializeAudioPlayer() {
    const items = document.querySelectorAll('#audio-player .audio-item');

    function setState(item, playing) {
      const btn = item.querySelector('.play-btn');
      const title = item.querySelector('.audio-title').textContent;
      item.classList.toggle('playing', playing);
      btn.textContent = playing ? 'Stop' : 'Play';
      btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
      btn.setAttribute('aria-label', `${playing ? 'Stop' : 'Play'} ${title}`);
    }

    function stop(item) {
      const audio = item.querySelector('audio');
      audio.pause();
      audio.currentTime = 0;
      setState(item, false);
    }

    items.forEach((item) => {
      const audio = item.querySelector('audio');
      const btn = item.querySelector('.play-btn');
      const slider = item.querySelector('.volume-slider');
      audio.loop = true;
      audio.volume = slider.value / 100;

      audio.addEventListener('play', () => {
        items.forEach((other) => { if (other !== item && !other.querySelector('audio').paused) stop(other); });
        setState(item, true);
      });
      audio.addEventListener('pause', () => setState(item, false));
      audio.addEventListener('error', () => {
        item.classList.add('error');
        setState(item, false);
        btn.disabled = true;
        if (!item.querySelector('.audio-error')) {
          const note = document.createElement('p');
          note.className = 'audio-error';
          note.textContent = 'This sound could not be loaded.';
          item.querySelector('.audio-controls').after(note);
        }
      }, true);

      btn.addEventListener('click', () => {
        if (audio.paused) {
          btn.textContent = 'Loading…';
          audio.play().catch((err) => {
            console.error('Error playing audio:', err);
            setState(item, false);
            toast('Unable to play this sound right now.');
          });
        } else {
          stop(item);
        }
      });

      slider.addEventListener('input', () => { audio.volume = slider.value / 100; });
    });
  }

  window.initializeAudioPlayer = initializeAudioPlayer;
})();
