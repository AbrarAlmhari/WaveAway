# WaveAway

A stress-relief and mental wellness web app: mood tracker, journal, relaxing sounds, an AI venting chatbot,
guided breathing, a bubble mini game, a stress check and a Quran reader with recitations.

Live site: https://abraralmhari.github.io/WaveAway/

**Demo login:** username `user`, password `1234` (there's a "Fill in" button on the login page).
Everything you enter stays in your own browser (localStorage). There is no database.

## Run it on your computer
The dashboard loads its tabs with `fetch()`, which browsers block for files opened by double-click.
Serve the folder instead:

```powershell
py -m http.server 8080
```

Then open http://localhost:8080. (VS Code's **Live Server** extension also works.)

## AI chatbot (Groq)
The Venting Bot uses Groq through a small Cloudflare Worker that keeps the API key secret.
Setup steps: [worker/README.md](worker/README.md). Until it's set up, the bot uses its built-in offline replies.

## Project layout
| Path | What's there |
| --- | --- |
| `index.html`, `about.html`, `login.html` | Public pages |
| `dashboard.html` | The app shell: sidebar (PC), top and bottom bars (phone), settings, More |
| `components/*.html` | Each tab's markup, loaded on demand |
| `JS/` | One script per feature; `main.js` handles the page links (`#journal`, `#settings`…), `onboarding.js` runs the first-visit welcome and tour, `theme-boot.js` applies light or dark mode before the page shows |
| `CSS/` | `tokens.css` holds every colour and font (light and dark); `base.css` the shared buttons, fields and headings; `app.css` the dashboard layout; then one stylesheet per feature |
| `assets/` | `brand/` logo and icons, `icons.svg` interface icons and mood lines, sounds and avatars |
| `worker/` | The Groq proxy for the chatbot |

## Credits
Quran text, Saheeh International translation and recitation audio: [alquran.cloud](https://alquran.cloud).
