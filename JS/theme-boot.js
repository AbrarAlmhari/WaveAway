// Loaded in <head> on every page, before anything is drawn, so the saved theme
// is applied without a flash. The choice lives in "waveaway-settings".darkMode.
(function () {
  var dark = false;
  try {
    var s = JSON.parse(localStorage.getItem('waveaway-settings') || '{}');
    dark = s.darkMode === true;
  } catch (e) { /* keep light */ }
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
})();
