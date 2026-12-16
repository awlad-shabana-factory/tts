/* ============================================================
   استوديو الصوت المصري — منطق التطبيق
   المحرك: Gemini 3.8 Flash TTS عبر Worker خاص (المفتاح مخفي)
   ============================================================ */

const API_BASE = 'https://tts-api.islam-shabana1110.workers.dev'; // يُضبط بعد نشر الـ Worker

const SAMPLE_TEXT = 'أهلاً بيك! أنا صوت مصري حقيقي، وبتكلم بالمصري زي ما بنتكلم في البيت.';

const PACE = ['', 'very slow, measured pace', 'slow, relaxed pace', '', 'brisk, quick pace', 'fast, energetic pace'];
const SHARP = ['', 'soft, mellow tone', 'slightly soft tone', '', 'bright tone', 'very bright, sharp tone'];
const REGISTER = ['', 'very low register', 'low register', '', 'higher register', 'high-pitched register'];
const EXPR = ['', 'flat, monotone delivery', 'restrained expression', '', 'expressive delivery', 'highly expressive, theatrical delivery'];
const ENERGY = ['', 'calm, low energy', 'subdued energy', '', 'enthusiastic energy', 'very enthusiastic, excited energy'];

const PACE_AR = ['', 'بطيئة جدًا', 'بطيئة', 'طبيعية', 'سريعة', 'سريعة جدًا'];
const SHARP_AR = ['', 'هادفة جدًا', 'هادفة', 'طبيعية', 'مشرقة', 'حادة جدًا'];
const REGISTER_AR = ['', 'عميقة جدًا', 'عميقة', 'طبيعية', 'عليا', 'عليا جدًا'];
const EXPR_AR = ['', 'مستوية', 'هادية', 'طبيعية', 'معبّرة', 'مسرحية جدًا'];
const ENERGY_AR = ['', 'هادي جدًا', 'هادي', 'متوسطة', 'متحمسة', 'متحمسة جدًا'];
const PAUSE_AR = ['بدون', 'وقفة قصيرة', 'وقفات بين الجمل', 'وقفات طويلة'];

const PRESETS = [
  { key: 'ad',      label: 'إعلان تجاري',        emotion: 'persuasive, punchy commercial read', speed: 4, sharp: 4, register: 3, expr: 4, energy: 5, pause: 1 },
  { key: 'vo',      label: 'تعليق صوتي احترافي', emotion: 'professional voice-over narration',  speed: 3, sharp: 4, register: 3, expr: 4, energy: 3, pause: 1 },
  { key: 'anchor',  label: 'مذيع تلفزيوني',      emotion: 'authoritative television news anchor', speed: 4, sharp: 4, register: 3, expr: 4, energy: 4, pause: 0 },
  { key: 'talk',    label: 'حوار طبيعي',          emotion: 'casual everyday conversation',       speed: 3, sharp: 3, register: 3, expr: 3, energy: 3, pause: 1 },
  { key: 'kids',    label: 'قصة أطفال',           emotion: 'warm, playful children story narrator', speed: 2, sharp: 3, register: 4, expr: 4, energy: 3, pause: 2 },
  { key: 'sad',     label: 'حزين',                emotion: 'sad, heavy and melancholic',          speed: 2, sharp: 2, register: 2, expr: 4, energy: 2, pause: 2 },
  { key: 'happy',   label: 'سعيد',                emotion: 'happy and cheerful',                  speed: 4, sharp: 4, register: 4, expr: 4, energy: 4, pause: 1 },
  { key: 'angry',   label: 'غاضب',                emotion: 'angry, tense and forceful',           speed: 4, sharp: 4, register: 2, expr: 5, energy: 5, pause: 1 },
  { key: 'excited', label: 'متحمس',               emotion: 'very excited and energetic',          speed: 5, sharp: 4, register: 4, expr: 5, energy: 5, pause: 1 },
  { key: 'calm',    label: 'هادي',                emotion: 'calm and soothing',                   speed: 2, sharp: 2, register: 3, expr: 2, energy: 2, pause: 2 },
  { key: 'comedy',  label: 'كوميدي',              emotion: 'playful, comedic, light-hearted',     speed: 4, sharp: 4, register: 4, expr: 5, energy: 4, pause: 1 },
  { key: 'doc',     label: 'وثائقي',              emotion: 'documentary narrator, measured and serious', speed: 2, sharp: 3, register: 2, expr: 3, energy: 2, pause: 2 }
];

/* ---------------- helpers ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const arNum = (n) => Number(n).toLocaleString('ar-EG');
const uid = () => 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

let toastTimer = null;
function toast(msg, bad = false) {
  const t = $('#toast');
  t.textContent = msg;
  t.className = 'toast show' + (bad ? ' bad' : '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.className = 'toast' + (bad ? ' bad' : ''); }, bad ? 6000 : 3200);
}

function fmtTime(sec) {
  if (!isFinite(sec)) return '';
  const m = Math.floor(sec / 60), s = Math.round(sec % 60);
  return m > 0 ? `${arNum(m)}:${String(s).padStart(2, '0')}` : `${arNum(s)} ث`;
}
function fmtDate(ts) {
  const d = new Date(ts);
  return d.toLocaleString('ar-EG', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}

/* ---------------- state ---------------- */
const state = {
  voiceId: null,
  cat: 'الكل',
  search: '',
  controls: { speed: 3, sharp: 3, register: 3, expr: 3, energy: 3, pause: 1 },
  preset: 'vo',
  brandFix: true,
  busy: false,
  lastResult: null,     // {blob, text, voiceId, voiceName, duration}
  dialogResult: null,
  mergeResult: null,
  historySel: new Set()
};

/* ---------------- engine ---------------- */
async function apiCall(path, opts) {
  const res = await fetch(API_BASE + path, opts);
  let data = null;
  try { data = await res.json(); } catch (e) { /* ignore */ }
  if (!res.ok || !data || data.ok === false) {
    const e = (data && data.error) || {};
    const msg = e.message || ('فشل الاتصال بالسيرفر (كود ' + res.status + ')');
    const hint = e.hint ? ' — ' + e.hint : '';
    const err = new Error(msg + hint);
    err.code = e.code || 'http_' + res.status;
    throw err;
  }
  return data;
}

function b64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function buildStyle(c) {
  const parts = ['Egyptian Arabic (Cairene) colloquial dialect'];
  const preset = PRESETS.find(p => p.key === state.preset);
  if (preset && preset.emotion) parts.push(preset.emotion);
  if (PACE[c.speed]) parts.push(PACE[c.speed]);
  if (SHARP[c.sharp]) parts.push(SHARP[c.sharp]);
  if (REGISTER[c.register]) parts.push(REGISTER[c.register]);
  if (EXPR[c.expr]) parts.push(EXPR[c.expr]);
  if (ENERGY[c.energy]) parts.push(ENERGY[c.energy]);
  return parts.join(', ');
}

function applyPauses(text, level) {
  if (!level) return text;
  const tag = level >= 3 ? '<long pause>' : '<short pause>';
  const sentences = text.split(/(?<=[.!؟?\n])\s+/).filter(s => s.trim());
  if (sentences.length <= 1) return text;
  return sentences.join(' ' + tag + ' ');
}

function fixBrand(text) {
  if (!state.brandFix) return text;
  return text.replace(/شبانة|شبانه/g, 'شَبَانَه');
}

/* split long text into chunks at sentence boundaries */
function chunkText(text, max = 1100) {
  const t = text.trim();
  if (t.length <= max) return [t];
  const sentences = t.split(/(?<=[.!؟?\n])\s+/);
  const chunks = [];
  let cur = '';
  for (const s of sentences) {
    if ((cur + ' ' + s).trim().length > max && cur) { chunks.push(cur.trim()); cur = s; }
    else cur = (cur ? cur + ' ' : '') + s;
    while (cur.length > max) { chunks.push(cur.slice(0, max)); cur = cur.slice(max); }
  }
  if (cur.trim()) chunks.push(cur.trim());
  return chunks;
}

async function synthTurn(text, voiceId, style) {
  const v = voiceById(voiceId);
  const gender = v && v.gender ? v.gender : 'male';
  const data = await apiCall('/api/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      language: 'ar-EG',
      turns: [{ text, voice: voiceId, style, gender }]
    })
  });
  state.lastEngine = { engine: data.engine || 'gemini', model: data.model || '' };
  return { bytes: b64ToBytes(data.audio), mime: data.mime || 'audio/wav' };
}

/* any engine output (wav or mp3) -> 16-bit mono PCM + sample rate */
let audioCtx = null;
async function toPcm(res) {
  if (!res.mime || res.mime.indexOf('wav') !== -1) {
    const w = parseWav(res.bytes);
    return { pcm: w.pcm, rate: w.sampleRate };
  }
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const buf = res.bytes.buffer.slice(res.bytes.byteOffset, res.bytes.byteOffset + res.bytes.byteLength);
  const decoded = await audioCtx.decodeAudioData(buf);
  const ch = decoded.getChannelData(0);
  const pcm = new Int16Array(ch.length);
  for (let i = 0; i < ch.length; i++) {
    const v = Math.max(-1, Math.min(1, ch[i]));
    pcm[i] = v < 0 ? v * 0x8000 : v * 0x7fff;
  }
  return { pcm, rate: decoded.sampleRate };
}

/* ---------------- WAV utils ---------------- */
function parseWav(bytes) {
  const buf = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
  const dv = new DataView(buf);
  if (dv.getUint32(0, false) !== 0x52494646) throw new Error('ملف الصوت مش WAV صحيح');
  let off = 12, fmt = null, data = null;
  while (off + 8 <= buf.byteLength) {
    const id = String.fromCharCode(dv.getUint8(off), dv.getUint8(off + 1), dv.getUint8(off + 2), dv.getUint8(off + 3));
    const size = dv.getUint32(off + 4, true);
    if (id === 'fmt ') {
      fmt = {
        channels: dv.getUint16(off + 10, true),
        sampleRate: dv.getUint32(off + 12, true),
        bits: dv.getUint16(off + 22, true)
      };
    } else if (id === 'data') {
      const end = Math.min(off + 8 + size, buf.byteLength);
      data = new Int16Array(buf.slice(off + 8, end));
    }
    off += 8 + size + (size % 2);
  }
  if (!fmt || !data) throw new Error('ملف الصوت ناقص');
  return { sampleRate: fmt.sampleRate, channels: fmt.channels, pcm: data };
}

function makeWav(pcm, sampleRate) {
  const buf = new ArrayBuffer(44 + pcm.length * 2);
  const dv = new DataView(buf);
  const ws = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
  ws(0, 'RIFF'); dv.setUint32(4, 36 + pcm.length * 2, true); ws(8, 'WAVE');
  ws(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
  dv.setUint32(24, sampleRate, true); dv.setUint32(28, sampleRate * 2, true);
  dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
  ws(36, 'data'); dv.setUint32(40, pcm.length * 2, true);
  new Int16Array(buf, 44).set(pcm);
  return new Blob([buf], { type: 'audio/wav' });
}

function silence(sec, sampleRate) {
  return new Int16Array(Math.max(0, Math.round(sec * sampleRate)));
}

function concatPcm(parts, sampleRate, gapSec = 0) {
  const gap = gapSec > 0 ? silence(gapSec, sampleRate) : null;
  let total = 0;
  parts.forEach((p, i) => { total += p.length + (gap && i < parts.length - 1 ? gap.length : 0); });
  const out = new Int16Array(total);
  let o = 0;
  parts.forEach((p, i) => {
    out.set(p, o); o += p.length;
    if (gap && i < parts.length - 1) { out.set(gap, o); o += gap.length; }
  });
  return out;
}

function pcmDuration(pcm, sampleRate) { return pcm.length / sampleRate; }

/* ---------------- MP3 ---------------- */
function encodeMp3(pcm, sampleRate) {
  const enc = new lamejs.Mp3Encoder(1, sampleRate, 64);
  const blockSize = 1152;
  const chunks = [];
  for (let i = 0; i < pcm.length; i += blockSize) {
    const slice = pcm.subarray(i, i + blockSize);
    const buf = enc.encodeBuffer(slice);
    if (buf.length > 0) chunks.push(new Uint8Array(buf));
  }
  const end = enc.flush();
  if (end.length > 0) chunks.push(new Uint8Array(end));
  return new Blob(chunks, { type: 'audio/mpeg' });
}

/* ---------------- IndexedDB ---------------- */
let dbPromise = null;
function db() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open('tts-studio', 1);
    req.onupgradeneeded = () => {
      const d = req.result;
      if (!d.objectStoreNames.contains('clips')) {
        const s = d.createObjectStore('clips', { keyPath: 'id' });
        s.createIndex('createdAt', 'createdAt');
      }
      if (!d.objectStoreNames.contains('previews')) d.createObjectStore('previews', { keyPath: 'id' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}
async function idbPut(store, val) {
  const d = await db();
  return new Promise((res, rej) => {
    const tx = d.transaction(store, 'readwrite');
    tx.objectStore(store).put(val);
    tx.oncomplete = res; tx.onerror = () => rej(tx.error);
  });
}
async function idbAll(store) {
  const d = await db();
  return new Promise((res, rej) => {
    const tx = d.transaction(store, 'readonly');
    const r = tx.objectStore(store).getAll();
    r.onsuccess = () => res(r.result || []);
    r.onerror = () => rej(r.error);
  });
}
async function idbGet(store, key) {
  const d = await db();
  return new Promise((res, rej) => {
    const tx = d.transaction(store, 'readonly');
    const r = tx.objectStore(store).get(key);
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
async function idbDel(store, key) {
  const d = await db();
  return new Promise((res, rej) => {
    const tx = d.transaction(store, 'readwrite');
    tx.objectStore(store).delete(key);
    tx.oncomplete = res; tx.onerror = () => rej(tx.error);
  });
}

/* ---------------- voices UI ---------------- */
const CATS = ['الكل', 'شباب', 'رجال', 'كبار السن', 'شابات', 'نساء', 'ستات كبيرة', 'محايد', 'أصوات مبنية', 'أصوات أساسية'];

function voiceById(id) {
  return VOICES.find(v => v.id === id) || PREBUILT.find(v => v.id === id) || null;
}

function renderCats() {
  const box = $('#catChips');
  box.innerHTML = '';
  CATS.forEach(c => {
    const b = document.createElement('button');
    b.className = 'chip' + (state.cat === c ? ' active' : '');
    b.textContent = c;
    b.onclick = () => { state.cat = c; renderCats(); renderVoices(); };
    box.appendChild(b);
  });
}

function renderVoices() {
  const grid = $('#voiceGrid');
  const q = state.search.trim();
  let list = VOICES.slice();
  if (state.cat === 'أصوات أساسية') list = PREBUILT.slice();
  else if (state.cat !== 'الكل') list = VOICES.filter(v => v.cat === state.cat);
  else list = VOICES.concat(PREBUILT);
  if (q) list = list.filter(v => (v.name + ' ' + v.desc + ' ' + v.id).includes(q));

  grid.innerHTML = '';
  if (!list.length) { grid.innerHTML = '<p class="empty">مفيش صوت بالوصف ده</p>'; return; }
  list.forEach(v => {
    const card = document.createElement('button');
    card.className = 'voice-card' + (state.voiceId === v.id ? ' active' : '');
    card.innerHTML = `<div class="vn">${v.name}</div><div class="vd">${v.desc}</div>`;
    card.onclick = () => {
      state.voiceId = v.id;
      localStorage.setItem('tts_voice', v.id);
      renderVoices();
      renderSelectedVoice();
    };
    grid.appendChild(card);
  });
  $('#voiceCount').textContent = arNum(list.length) + ' صوت';
}

function renderSelectedVoice() {
  const v = voiceById(state.voiceId);
  $('#selectedVoice').textContent = v ? `الصوت المختار: ${v.name} — ${v.desc}` : 'اختار صوت من المكتبة';
}

/* ---------------- controls UI ---------------- */
function syncControls() {
  const c = state.controls;
  $('#c-speed').value = c.speed; $('#c-sharp').value = c.sharp; $('#c-register').value = c.register;
  $('#c-expr').value = c.expr; $('#c-energy').value = c.energy; $('#c-pause').value = c.pause;
  $('#v-speed').textContent = PACE_AR[c.speed];
  $('#v-sharp').textContent = SHARP_AR[c.sharp];
  $('#v-register').textContent = REGISTER_AR[c.register];
  $('#v-expr').textContent = EXPR_AR[c.expr];
  $('#v-energy').textContent = ENERGY_AR[c.energy];
  $('#v-pause').textContent = PAUSE_AR[c.pause];
  $$('.preset').forEach(p => p.classList.toggle('active', p.dataset.key === state.preset));
  localStorage.setItem('tts_controls', JSON.stringify({ controls: state.controls, preset: state.preset, brandFix: state.brandFix }));
}

function renderPresets() {
  const box = $('#presets');
  box.innerHTML = '';
  PRESETS.forEach(p => {
    const b = document.createElement('button');
    b.className = 'preset'; b.textContent = p.label; b.dataset.key = p.key;
    b.onclick = () => {
      state.preset = p.key;
      state.controls = { speed: p.speed, sharp: p.sharp, register: p.register, expr: p.expr, energy: p.energy, pause: p.pause };
      syncControls();
    };
    box.appendChild(b);
  });
}

function bindSliders() {
  [['#c-speed', 'speed'], ['#c-sharp', 'sharp'], ['#c-register', 'register'], ['#c-expr', 'expr'], ['#c-energy', 'energy'], ['#c-pause', 'pause']]
    .forEach(([sel, key]) => {
      $(sel).addEventListener('input', e => {
        state.controls[key] = parseInt(e.target.value, 10);
        state.preset = null;
        syncControls();
      });
    });
  $('#resetControls').onclick = () => {
    state.controls = { speed: 3, sharp: 3, register: 3, expr: 3, energy: 3, pause: 1 };
    state.preset = null;
    syncControls();
  };
  $('#brandFix').addEventListener('change', e => { state.brandFix = e.target.checked; syncControls(); });
}

/* ---------------- counters ---------------- */
function updateCounts() {
  const t = $('#text').value;
  const words = t.trim() ? t.trim().split(/\s+/).length : 0;
  $('#charCount').textContent = arNum(t.length) + ' حرف';
  $('#wordCount').textContent = arNum(words) + ' كلمة';
}

/* ---------------- progress ---------------- */
function setProgress(id, barId, txtId, done, total, label) {
  const box = $(id);
  if (done == null) { box.hidden = true; return; }
  box.hidden = false;
  $(barId).style.width = Math.round((done / total) * 100) + '%';
  $(txtId).textContent = label || `جاري التوليد… (${arNum(done)}/${arNum(total)})`;
}

/* ---------------- single generation ---------------- */
async function generateSingle() {
  if (state.busy) return;
  const raw = $('#text').value.trim();
  if (!raw) { toast('اكتب النص الأول', true); return; }
  if (!state.voiceId) { toast('اختار صوت من المكتبة', true); return; }

  state.busy = true;
  const btn = $('#generate');
  btn.disabled = true;
  const v = voiceById(state.voiceId);
  const style = buildStyle(state.controls);
  const text = applyPauses(fixBrand(raw), state.controls.pause);
  const chunks = chunkText(text);

  try {
    setProgress('#progress', '#bar', '#progressText', 0, chunks.length);
    const pcms = [];
    let rate = 24000;
    for (let i = 0; i < chunks.length; i++) {
      const res = await synthTurn(chunks[i], state.voiceId, style);
      const conv = await toPcm(res);
      rate = conv.rate;
      pcms.push(conv.pcm);
      setProgress('#progress', '#bar', '#progressText', i + 1, chunks.length);
    }
    const pcm = concatPcm(pcms, rate, chunks.length > 1 ? 0.18 : 0);
    const blob = makeWav(pcm, rate);
    const duration = pcmDuration(pcm, rate);
    state.lastResult = {
      blob, duration, rate, pcm,
      text: raw, voiceId: state.voiceId, voiceName: v ? v.name : state.voiceId, style
    };
    $('#player').src = URL.createObjectURL(blob);
    $('#playerCard').hidden = false;
    const eng = state.lastEngine ? (state.lastEngine.engine === 'fish' ? 'Fish Audio' : 'Gemini') : '';
    $('#resultMeta').textContent = `${fmtTime(duration)} • ${v ? v.name : ''} • ${arNum(raw.length)} حرف${eng ? ' • ' + eng : ''}`;
    $('#dlWav').href = URL.createObjectURL(blob);
    $('#dlWav').download = `voice-${Date.now()}.wav`;
    $('#playerCard').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    toast('تم التوليد — اسمع النتيجة');
  } catch (e) {
    toast(e.message || 'فشل التوليد', true);
  } finally {
    state.busy = false;
    btn.disabled = false;
    setProgress('#progress', '#bar', '#progressText', null);
  }
}

/* ---------------- preview ---------------- */
async function previewVoice() {
  if (state.busy) return;
  if (!state.voiceId) { toast('اختار صوت الأول', true); return; }
  const v = voiceById(state.voiceId);
  const key = state.voiceId + '|' + JSON.stringify(state.controls) + '|' + state.preset;
  const cached = await idbGet('previews', key);
  if (cached && cached.blob) {
    const a = new Audio(URL.createObjectURL(cached.blob));
    a.play();
    toast('ده نفس الصوت بالظبط — شغال من الكاش');
    return;
  }
  state.busy = true;
  const btn = $('#previewBtn');
  btn.disabled = true; btn.textContent = '…جاري التجربة';
  try {
    const res = await synthTurn(SAMPLE_TEXT, state.voiceId, buildStyle(state.controls));
    const conv = await toPcm(res);
    const blob = makeWav(conv.pcm, conv.rate);
    await idbPut('previews', { id: key, blob, at: Date.now() });
    const a = new Audio(URL.createObjectURL(blob));
    a.play();
    toast('دي عينة من صوت: ' + (v ? v.name : ''));
  } catch (e) {
    toast(e.message || 'فشل تجربة الصوت', true);
  } finally {
    state.busy = false;
    btn.disabled = false; btn.textContent = '▶ جرّب الصوت';
  }
}

/* ---------------- MP3 download ---------------- */
async function downloadMp3(result, name) {
  if (!result || !result.pcm) { toast('مفيش ملف جاهز', true); return; }
  try {
    toast('بنجهّز MP3…');
    const blob = encodeMp3(result.pcm, result.rate);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name + '.mp3';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast('تم تنزيل MP3');
  } catch (e) {
    toast('فشل تحويل MP3: ' + e.message, true);
  }
}

/* ---------------- history ---------------- */
async function saveClip(result, title) {
  if (!result) { toast('مفيش حاجة تتحفظ', true); return; }
  const item = {
    id: uid(),
    title: title || (result.text ? result.text.slice(0, 60) : 'مقطع صوتي'),
    text: result.text || '',
    voiceId: result.voiceId || '',
    voiceName: result.voiceName || '',
    style: result.style || '',
    createdAt: Date.now(),
    duration: result.duration || 0,
    rate: result.rate || 24000,
    blob: result.blob
  };
  await idbPut('clips', item);
  toast('اتحفظ في السجل');
  renderHistory();
}

async function renderHistory() {
  const items = (await idbAll('clips')).sort((a, b) => b.createdAt - a.createdAt);
  const box = $('#historyList');
  $('#historyCount').textContent = arNum(items.length) + ' مقطع';
  box.innerHTML = '';
  if (!items.length) { box.innerHTML = '<p class="empty">لسه مفيش مقاطع محفوظة</p>'; return; }
  items.forEach(it => {
    const div = document.createElement('div');
    div.className = 'hitem' + (state.historySel.has(it.id) ? ' sel' : '');
    div.innerHTML = `
      <input type="checkbox" ${state.historySel.has(it.id) ? 'checked' : ''}>
      <div class="hmain">
        <div class="htitle">${escapeHtml(it.title)}</div>
        <div class="hmeta">${fmtDate(it.createdAt)} • ${fmtTime(it.duration)} • ${escapeHtml(it.voiceName || '')}</div>
        <div class="hact">
          <button data-act="play">▶ تشغيل</button>
          <a data-act="wav" download="${escapeHtml(it.title).slice(0, 30)}.wav">WAV</a>
          <button data-act="mp3">MP3</button>
          <button data-act="load">إعادة التحويل</button>
          <button data-act="del" style="color:var(--bad)">حذف</button>
        </div>
      </div>`;
    const cb = div.querySelector('input');
    cb.onchange = () => {
      if (cb.checked) state.historySel.add(it.id); else state.historySel.delete(it.id);
      div.classList.toggle('sel', cb.checked);
    };
    div.querySelector('[data-act=play]').onclick = () => { new Audio(URL.createObjectURL(it.blob)).play(); };
    div.querySelector('[data-act=wav]').href = URL.createObjectURL(it.blob);
    div.querySelector('[data-act=mp3]').onclick = async () => {
      try {
        const buf = await it.blob.arrayBuffer();
        const wav = parseWav(new Uint8Array(buf));
        await downloadMp3({ pcm: wav.pcm, rate: wav.sampleRate }, it.title.slice(0, 30));
      } catch (e) { toast('فشل MP3: ' + e.message, true); }
    };
    div.querySelector('[data-act=load]').onclick = () => {
      $('#text').value = it.text || '';
      if (it.voiceId) { state.voiceId = it.voiceId; renderVoices(); renderSelectedVoice(); }
      updateCounts();
      showTab('single');
      toast('النص اتحمّل — عدّله ودوس تحويل');
    };
    div.querySelector('[data-act=del]').onclick = async () => {
      await idbDel('clips', it.id);
      state.historySel.delete(it.id);
      renderHistory();
    };
    box.appendChild(div);
  });
}

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

async function mergeSelected() {
  const ids = Array.from(state.historySel);
  if (ids.length < 2) { toast('اختار مقطعين على الأقل للدمج', true); return; }
  try {
    const all = await idbAll('clips');
    const picked = all.filter(c => ids.includes(c.id)).sort((a, b) => a.createdAt - b.createdAt);
    const pcms = [];
    let rate = 24000;
    for (const it of picked) {
      const wav = parseWav(new Uint8Array(await it.blob.arrayBuffer()));
      rate = wav.sampleRate;
      pcms.push(wav.pcm);
    }
    const pcm = concatPcm(pcms, rate, 0.35);
    const blob = makeWav(pcm, rate);
    state.mergeResult = { blob, pcm, rate, duration: pcmDuration(pcm, rate) };
    $('#mergePlayer').src = URL.createObjectURL(blob);
    $('#dlMergeWav').href = URL.createObjectURL(blob);
    $('#mergeMeta').textContent = `${arNum(picked.length)} مقاطع • ${fmtTime(state.mergeResult.duration)}`;
    $('#mergeCard').hidden = false;
    toast('تم الدمج');
  } catch (e) {
    toast('فشل الدمج: ' + e.message, true);
  }
}

/* ---------------- dialogue ---------------- */
function voiceOptions(selected) {
  const groups = {};
  VOICES.forEach(v => { (groups[v.cat] = groups[v.cat] || []).push(v); });
  let html = '';
  Object.keys(groups).forEach(cat => {
    html += `<optgroup label="${cat}">`;
    groups[cat].forEach(v => {
      html += `<option value="${v.id}" ${v.id === selected ? 'selected' : ''}>${v.name}</option>`;
    });
    html += '</optgroup>';
  });
  return html;
}

function addDialogRow(speaker = '', voiceId = null, text = '') {
  const box = $('#dialogRows');
  const row = document.createElement('div');
  row.className = 'drow';
  row.innerHTML = `
    <div class="drow-top">
      <input type="text" class="spk" placeholder="اسم الشخصية" value="${escapeHtml(speaker)}">
      <select class="voice">${voiceOptions(voiceId || (VOICES[0] && VOICES[0].id))}</select>
      <button class="del" type="button" title="حذف">✕</button>
    </div>
    <textarea class="dtext" placeholder="الجملة اللي بيقولها…">${escapeHtml(text)}</textarea>`;
  row.querySelector('.del').onclick = () => { row.remove(); };
  box.appendChild(row);
}

function dialogRowsData() {
  return $$('#dialogRows .drow').map(r => ({
    speaker: r.querySelector('.spk').value.trim() || 'شخصية',
    voice: r.querySelector('.voice').value,
    text: r.querySelector('.dtext').value.trim()
  })).filter(r => r.text);
}

async function generateDialog() {
  if (state.busy) return;
  const rows = dialogRowsData();
  if (!rows.length) { toast('اكتب جملة واحدة على الأقل', true); return; }
  state.busy = true;
  const btn = $('#generateDialog');
  btn.disabled = true;
  const style = buildStyle(state.controls);
  const gapSec = parseInt($('#d-gap').value, 10) / 1000;

  try {
    setProgress('#dProgress', '#dBar', '#dProgressText', 0, rows.length);
    const pcms = [];
    let rate = 24000;
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      const t = applyPauses(fixBrand(r.text), state.controls.pause);
      const res = await synthTurn(t, r.voice, style);
      const conv = await toPcm(res);
      rate = conv.rate;
      pcms.push(conv.pcm);
      setProgress('#dProgress', '#dBar', '#dProgressText', i + 1, rows.length);
    }
    const pcm = concatPcm(pcms, rate, gapSec);
    const blob = makeWav(pcm, rate);
    state.dialogResult = {
      blob, pcm, rate, duration: pcmDuration(pcm, rate),
      text: rows.map(r => `${r.speaker}: ${r.text}`).join('\n'),
      voiceId: 'multi', voiceName: arNum(rows.length) + ' جملة / ' + arNum(new Set(rows.map(r => r.voice)).size) + ' صوت', style
    };
    $('#dialogPlayer').src = URL.createObjectURL(blob);
    $('#dlDialogWav').href = URL.createObjectURL(blob);
    $('#dialogMeta').textContent = `${fmtTime(state.dialogResult.duration)} • ${state.dialogResult.voiceName}`;
    $('#dialogPlayerCard').hidden = false;
    toast('تم توليد الحوار');
  } catch (e) {
    toast(e.message || 'فشل توليد الحوار', true);
  } finally {
    state.busy = false;
    btn.disabled = false;
    setProgress('#dProgress', '#dBar', '#dProgressText', null);
  }
}

/* ---------------- tabs ---------------- */
function showTab(name) {
  $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  $$('.panel').forEach(p => p.classList.toggle('active', p.id === 'tab-' + name));
  if (name === 'history') renderHistory();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------------- health ---------------- */
async function checkEngine() {
  const dot = $('#engineDot'), txt = $('#engineText');
  try {
    const res = await fetch(API_BASE + '/api/health', { cache: 'no-store' });
    const d = await res.json();
    if (d && d.ok) {
      dot.className = 'dot ok';
      txt.textContent = 'المحرك شغال';
      return true;
    }
    throw new Error('bad health');
  } catch (e) {
    dot.className = 'dot bad';
    txt.textContent = 'المحرك مش متاح';
    return false;
  }
}

/* ---------------- init ---------------- */
function init() {
  const savedVoice = localStorage.getItem('tts_voice');
  state.voiceId = savedVoice || (VOICES[0] && VOICES[0].id);
  const savedCtl = localStorage.getItem('tts_controls');
  if (savedCtl) {
    try {
      const s = JSON.parse(savedCtl);
      if (s.controls) state.controls = Object.assign(state.controls, s.controls);
      if ('preset' in s) state.preset = s.preset;
      if ('brandFix' in s) { state.brandFix = s.brandFix; $('#brandFix').checked = s.brandFix; }
    } catch (e) { /* ignore */ }
  }
  $('#brandFix').checked = state.brandFix;

  renderCats();
  renderVoices();
  renderSelectedVoice();
  renderPresets();
  bindSliders();
  syncControls();
  updateCounts();

  $$('.tab').forEach(t => t.onclick = () => showTab(t.dataset.tab));
  $('#text').addEventListener('input', updateCounts);
  $('#clearText').onclick = () => { $('#text').value = ''; updateCounts(); };
  $('#voiceSearch').addEventListener('input', e => { state.search = e.target.value; renderVoices(); });
  $('#generate').onclick = generateSingle;
  $('#previewBtn').onclick = previewVoice;
  $('#regenerate').onclick = generateSingle;
  $('#saveToHistory').onclick = () => saveClip(state.lastResult);
  $('#dlMp3').onclick = () => downloadMp3(state.lastResult, 'voice-' + Date.now());
  $('#addLine').onclick = () => addDialogRow('شخصية ' + ($$('#dialogRows .drow').length + 1));
  $('#generateDialog').onclick = generateDialog;
  $('#saveDialog').onclick = () => saveClip(state.dialogResult, 'حوار — ' + fmtDate(Date.now()));
  $('#dlDialogMp3').onclick = () => downloadMp3(state.dialogResult, 'dialogue-' + Date.now());
  $('#d-gap').addEventListener('input', e => {
    $('#v-gap').textContent = (parseInt(e.target.value, 10) / 1000).toLocaleString('ar-EG', { minimumFractionDigits: 1 }) + ' ثانية';
  });
  $('#refreshHistory').onclick = renderHistory;
  $('#mergeSelected').onclick = mergeSelected;
  $('#dlMergeMp3').onclick = () => downloadMp3(state.mergeResult, 'merged-' + Date.now());

  // seed dialogue rows
  addDialogRow('المذيعة', 'ar-eg-podcaster-2', 'إيه رأيكم في منتجات أولاد شبانة؟');
  addDialogRow('شاب', 'ar-eg-commercial-1', 'كحك أولاد شبانة طبعًا! مفيش أحلى منه.');
  addDialogRow('جد', 'ar-eg-assistant-3', 'أنا بقالي سنين بجيب من عندهم، وطعمه ما اتغيرش.');

  checkEngine();
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}

document.addEventListener('DOMContentLoaded', init);
