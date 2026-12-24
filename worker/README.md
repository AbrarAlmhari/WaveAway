# Venting Bot: Groq setup

The website is static (GitHub Pages), so it can't hold a secret API key: anyone could read it.
Instead, the site calls a tiny free **Cloudflare Worker** (`groq-proxy.js`) that keeps the Groq key
and forwards the chat to Groq. Until it's set up, the bot uses the built-in offline assistant.

## 1. Get a Groq API key
1. Sign in at https://console.groq.com and open **API Keys**.
2. Click **Create API Key** and copy it somewhere safe for the next step. Never paste it into the website's code.

## 2. Create the Worker (no install needed)
1. Sign up or sign in at https://dash.cloudflare.com (the free plan is enough).
2. Go to **Workers & Pages → Create → Create Worker** (start from "Hello World").
3. Name it `waveaway-chat` and click **Deploy**.
4. Click **Edit code**, delete everything, paste the whole contents of `worker/groq-proxy.js`, and click **Deploy**.
5. Go back to the Worker, then **Settings → Variables and Secrets → Add**:
   - Type **Secret**, name `GROQ_API_KEY`, value: your Groq key. Click **Deploy**.
6. Copy the Worker's address, e.g. `https://waveaway-chat.<your-subdomain>.workers.dev`.
   Opening it in a browser should show `{"ok":true,...}`.

## 3. Connect the website
Open `JS/config.js` and paste the address:

```js
window.WAVEAWAY_CONFIG = {
  chatApiUrl: 'https://waveaway-chat.<your-subdomain>.workers.dev',
};
```

Commit and push. The live site and `http://localhost:8080` can now use the AI bot.

## Optional settings (Worker → Settings → Variables)
| Name | What it does |
| --- | --- |
| `GROQ_MODEL` | Model to use. Default `openai/gpt-oss-20b`. Use `openai/gpt-oss-120b` for smarter but slower replies. |
| `ALLOWED_ORIGINS` | Comma-separated sites allowed to use the Worker. Default: `https://abraralmhari.github.io,http://localhost:8080,http://127.0.0.1:8080`. Add your new address here if the site moves. |

## Troubleshooting
- **The bot still gives the offline replies:** open the browser console (F12). A warning there says why: a wrong URL, `403` (the site isn't in `ALLOWED_ORIGINS`) or `502` (a problem with the Groq key or model; check the Worker's **Logs** tab).
- **Groq retires models from time to time.** If replies stop, check https://console.groq.com/docs/deprecations and set `GROQ_MODEL` to the recommended replacement.
