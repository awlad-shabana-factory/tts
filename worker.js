// ============================================================
//  Egyptian TTS API  —  Cloudflare Worker
//  Hides the Gemini API key. The app calls this Worker only.
// ============================================================

const GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta';
const DEFAULT_MODEL = 'gemini-3.8-flash-tts';
const ALLOWED_MODELS = new Set(['gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts']);
const MAX_CHARS_PER_REQUEST = 1400;   // engine handles more; we chunk in the app
const DEFAULT_DAILY_CAP = 300;        // protects the free quota

// Best-effort in-memory counters (per isolate). Not a security boundary,
// just a guard so the free daily quota is not burned by one runaway client.
const counters = new Map();
function todayKey() {
  return new Date().toISOString().slice(0, 10);
}
function bumpCounter(ip, cap) {
  const k = todayKey();
  let rec = counters.get(k);
  if (!rec) { rec = { total: 0, byIp: new Map() }; counters.set(k, rec); }
  rec.total++;
  const n = (rec.byIp.get(ip) || 0) + 1;
  rec.byIp.set(ip, n);
  return { total: rec.total, mine: n, cap, over: rec.total > cap || n > Math.ceil(cap / 2) };
}

function corsHeaders(extra) {
  return Object.assign({
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
  }, extra || {});
}

function json(data, status, extra) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: corsHeaders(Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, extra || {})),
  });
}

function fail(status, code, message, hint) {
  return json({ ok: false, error: { code, message, hint: hint || '' } }, status);
}

// Build the Interactions API payload for 1 or 2 speakers.
function buildPayload(body) {
  const model = ALLOWED_MODELS.has(body.model) ? body.model : DEFAULT_MODEL;
  const language = typeof body.language === 'string' && body.language.length <= 12 ? body.language : 'ar-EG';
  const turns = Array.isArray(body.turns) ? body.turns : null;
  if (!turns || turns.length === 0 || turns.length > 2) return { error: 'turns must contain 1 or 2 speaker turns' };

  const content = [];
  const speakers = [];
  const seen = new Set();
  for (const t of turns) {
    const text = typeof t.text === 'string' ? t.text.trim() : '';
    if (!text) return { error: 'empty text' };
    if (!t.voice || typeof t.voice !== 'string') return { error: 'missing voice' };
    const item = { type: 'text', text };
    const ann = { type: 'speech_metadata' };
    if (typeof t.style === 'string' && t.style.trim()) ann.style = t.style.trim().slice(0, 400);
    if (turns.length === 2) {
      const spk = (t.speaker || (speakers.length === 0 ? 'A' : 'B')).toString().slice(0, 40);
      ann.speaker = spk;
      if (!seen.has(spk)) { seen.add(spk); speakers.push({ speaker: spk, voice: t.voice, language }); }
    }
    item.annotations = [ann];
    content.push(item);
  }

  if (turns.length === 1 && speakers.length === 0) {
    speakers.push({ voice: turns[0].voice, language });
  }

  const speech_config = turns.length === 2 ? { speakers } : [ { voice: speakers[0].voice, language } ];
  return {
    payload: {
      model,
      input: [{ type: 'user_input', content }],
      response_format: { type: 'audio' },
      generation_config: { speech_config },
    },
    model,
  };
}

function extractAudio(respJson) {
  const steps = respJson.steps || [];
  let audio = null;
  for (const s of steps) {
    const content = s.content || [];
    for (const c of content) {
      if (c && c.type === 'audio' && c.data) audio = c.data;
    }
  }
  return audio;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }

    if (url.pathname === '/api/health' || url.pathname === '/health') {
      return json({
        ok: true,
        engine: 'gemini-tts',
        model: DEFAULT_MODEL,
        key_configured: Boolean(env.GEMINI_API_KEY),
        time: new Date().toISOString(),
      });
    }

    if (url.pathname !== '/api/tts' && url.pathname !== '/tts') {
      return fail(404, 'not_found', 'المسار غير موجود', 'استخدم POST /api/tts');
    }
    if (request.method !== 'POST') {
      return fail(405, 'method_not_allowed', 'لازم POST', '');
    }
    if (!env.GEMINI_API_KEY) {
      return fail(500, 'no_key', 'مفتاح المحرك غير مضبوط على السيرفر', 'GEMINI_API_KEY secret is missing');
    }

    let body;
    try {
      body = await request.json();
    } catch (e) {
      return fail(400, 'bad_json', 'صيغة الطلب غير صحيحة', '');
    }

    const built = buildPayload(body);
    if (built.error) return fail(400, 'bad_request', 'الطلب ناقص: ' + built.error, '');

    const totalChars = (body.turns || []).reduce((n, t) => n + (t.text ? t.text.length : 0), 0);
    if (totalChars > MAX_CHARS_PER_REQUEST) {
      return fail(413, 'too_long', 'النص أطول من المسموح في الطلب الواحد (' + MAX_CHARS_PER_REQUEST + ' حرف). التطبيق بيقسّمه تلقائيًا.', '');
    }

    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const cap = parseInt(env.DAILY_CAP || DEFAULT_DAILY_CAP, 10) || DEFAULT_DAILY_CAP;
    const usage = bumpCounter(ip, cap);
    if (usage.over) {
      return fail(429, 'daily_cap', 'وصلنا للحد اليومي المجاني. جرّب تاني بعد شوية أو بكرة.', 'total=' + usage.total);
    }

    const started = Date.now();
    let geminiResp;
    try {
      geminiResp = await fetch(GEMINI_BASE + '/interactions', {
        method: 'POST',
        headers: {
          'x-goog-api-key': env.GEMINI_API_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(built.payload),
      });
    } catch (e) {
      return fail(502, 'engine_unreachable', 'مش قادرين نوصل لمحرك الصوت دلوقتي', String(e && e.message || e));
    }

    const raw = await geminiResp.text();
    let data = null;
    try { data = JSON.parse(raw); } catch (e) { /* keep null */ }

    if (!geminiResp.ok || !data) {
      const gErr = (data && data.error) || {};
      const msg = gErr.message || raw.slice(0, 300);
      let code = 'engine_error';
      let friendly = 'المحرك رفض الطلب';
      if (geminiResp.status === 429) { code = 'engine_quota'; friendly = 'الحد المجاني للمحرك خلص دلوقتي. استنى دقيقة وجرب تاني.'; }
      else if (geminiResp.status === 400) { code = 'engine_bad_request'; friendly = 'المحرك مش فاهم الطلب'; }
      else if (geminiResp.status === 403) { code = 'engine_forbidden'; friendly = 'المفتاح مش مسموح له بالمحرك'; }
      return fail(geminiResp.status === 429 ? 429 : 502, code, friendly, msg);
    }

    const audio = extractAudio(data);
    if (!audio) {
      return fail(502, 'no_audio', 'المحرك رجّع رد من غير صوت', JSON.stringify(data).slice(0, 300));
    }

    return json({
      ok: true,
      model: data.model || built.model,
      mime: 'audio/wav',
      audio,
      chars: totalChars,
      elapsed_ms: Date.now() - started,
      usage: data.usage || null,
    });
  },
};
