// WaveAway chat proxy: a Cloudflare Worker that forwards the Venting Bot's
// messages to Groq. The Groq API key is stored as a Worker secret, so it never
// appears in the website's code. Setup steps: worker/README.md
//
// Worker settings:
//   GROQ_API_KEY     (secret, required)  your key from https://console.groq.com/keys
//   GROQ_MODEL       (optional)          defaults to openai/gpt-oss-20b
//   ALLOWED_ORIGINS  (optional)          comma-separated sites allowed to call this Worker

const DEFAULT_MODEL = 'openai/gpt-oss-20b';
const DEFAULT_ORIGINS = [
  'https://abraralmhari.github.io',
  'http://localhost:8080',
  'http://127.0.0.1:8080',
];
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MAX_MESSAGES = 12;
const MAX_CHARS = 2000;

const SYSTEM_PROMPT = `You are the WaveAway Venting Bot, a warm, calm and non-judgmental listener inside a stress-relief website.
- Reply in the same language the user writes in (English or Arabic).
- Keep replies short: 2 to 5 sentences, conversational, no headings or bullet lists unless the user asks for steps.
- Listen first. Reflect what the user feels, validate it, and ask at most one gentle follow-up question.
- When it fits, suggest one WaveAway tool: Breathe (guided breathing), Relaxing Audio, Journal, Mood Tracker, the bubble Mini Game, or the Quran tab.
- You are not a therapist or doctor. Do not diagnose, and do not give medical or medication advice.
- If the user mentions self-harm, suicide, abuse or being in danger, respond with care, encourage them to contact local emergency services or a crisis helpline right away and to reach out to someone they trust.
- Stay on emotional support and wellbeing; politely steer away from unrelated tasks.`;

function corsHeaders(origin, env) {
  const allowed = (env.ALLOWED_ORIGINS ? env.ALLOWED_ORIGINS.split(',') : DEFAULT_ORIGINS).map((o) => o.trim());
  const headers = {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
  if (origin && allowed.includes(origin)) headers['Access-Control-Allow-Origin'] = origin;
  return { headers, allowed: !!headers['Access-Control-Allow-Origin'] };
}

function json(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  });
}

// Keep only well-formed user/assistant turns, trimmed to sensible sizes
function cleanMessages(input) {
  if (!Array.isArray(input)) return null;
  const msgs = input
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }))
    .filter((m) => m.content.trim())
    .slice(-MAX_MESSAGES);
  if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return null;
  return msgs;
}

async function callGroq(env, messages, withReasoningEffort) {
  const body = {
    model: env.GROQ_MODEL || DEFAULT_MODEL,
    messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
    temperature: 0.7,
    max_completion_tokens: 800,
  };
  if (withReasoningEffort) body.reasoning_effort = 'low'; // faster replies on gpt-oss models
  return fetch(GROQ_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.GROQ_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const { headers, allowed } = corsHeaders(origin, env);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: allowed ? 204 : 403, headers });
    }
    if (request.method === 'GET') {
      return json({ ok: true, service: 'WaveAway chat proxy' }, 200, headers);
    }
    if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405, headers);
    if (!allowed) return json({ error: 'Origin not allowed' }, 403, headers);
    if (!env.GROQ_API_KEY) return json({ error: 'GROQ_API_KEY is not set on the Worker' }, 500, headers);

    let payload;
    try {
      payload = await request.json();
    } catch {
      return json({ error: 'Invalid JSON' }, 400, headers);
    }
    const messages = cleanMessages(payload && payload.messages);
    if (!messages) return json({ error: 'Send {"messages": [...]} ending with a user message' }, 400, headers);

    try {
      let res = await callGroq(env, messages, true);
      if (res.status === 400) {
        // Some models don't accept reasoning_effort; retry once without it
        res = await callGroq(env, messages, false);
      }
      if (!res.ok) {
        const detail = await res.text();
        console.log('Groq error', res.status, detail.slice(0, 500));
        return json({ error: `Groq returned ${res.status}` }, 502, headers);
      }
      const data = await res.json();
      const reply = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      if (!reply || !reply.trim()) return json({ error: 'Empty reply from Groq' }, 502, headers);
      return json({ reply: reply.trim() }, 200, headers);
    } catch (err) {
      console.log('Proxy failure', err && err.message);
      return json({ error: 'Could not reach Groq' }, 502, headers);
    }
  },
};
