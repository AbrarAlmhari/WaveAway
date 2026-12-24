// WaveAway site settings.
//
// chatApiUrl: the address of your Cloudflare Worker that talks to Groq
// (setup steps are in worker/README.md). It looks like
//   https://waveaway-chat.<your-subdomain>.workers.dev
// Leave it empty and the Venting Bot uses the built-in offline assistant.
//
// This file is public. Never put an API key here: the key lives only in the Worker.
window.WAVEAWAY_CONFIG = {
  chatApiUrl: '',
};
window.WAVEAWAY_CONFIG = {
  chatApiUrl: 'https://waveaway-chat.abyr47945.workers.dev',
};