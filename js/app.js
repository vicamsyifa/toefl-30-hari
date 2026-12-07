{
const T = window.TOEFL || {};
const $ = s => document.querySelector(s);
const view = $('#view');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseYmd = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const today = () => ymd(new Date());
const addDays = (s, n) => { const d = parseYmd(s); d.setDate(d.getDate() + n); return ymd(d); };
const diffDays = (a, b) => Math.round((parseYmd(b) - parseYmd(a)) / 864e5);
const fmtDate = s => parseYmd(s).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' });
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const LET = 'ABCD';

/* ---------- penyimpanan ---------- */
const KEY = 'toefl30.v1', SKEY = 'toefl30.session';
const blank = () => ({ settings: { target: 500, start: today(), exam: addDays(today(), 30), rate: 0.92, newWords: 10, voiceM: '', voiceW: '' }, attempts: [], items: {}, tasks: {}, vocab: {}, activity: {} });
let S = null;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { }
if (!S || !S.settings) S = blank();
S = Object.assign(blank(), S); S.settings = Object.assign(blank().settings, S.settings);
const localSave = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Gagal menyimpan progres di browser ini'); } };
const save = () => { localSave(); if (window.__toeflSync) window.__toeflSync(); };
const touch = n => { const k = today(); S.activity[k] = (S.activity[k] || 0) + n; };
save();

function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => t.hidden = true, 2600); }
function modal(html) { $('#modalBody').innerHTML = html; $('#modal').hidden = false; }
function closeModal() { $('#modal').hidden = true; }
$('#modalX').onclick = closeModal;
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });

/* ---------- indeks soal ---------- */
const SK = T.skills || {};
const SECN = { L: 'Listening Comprehension', S: 'Structure & Written Expression', R: 'Reading Comprehension' };
const KINDN = { la: 'Listening Part A', lbc: 'Listening Part B/C', s: 'Structure', w: 'Written Expression', r: 'Reading' };
const KSEC = { la: 'L', lbc: 'L', s: 'S', w: 'S', r: 'R' };
const Q = {};
const addQ = q => { if (q && q.key && Array.isArray(q.opts || [0, 0, 0, 0])) Q[q.key] = q; };
(T.structure || []).forEach(x => addQ({ key: x.id, kind: 's', skill: x.skill, level: x.level, q: x.q, opts: x.opts, a: x.a, exp: x.exp }));
(T.written || []).forEach(x => addQ({ key: x.id, kind: 'w', skill: x.skill, level: x.level, q: x.q, opts: null, a: LET.indexOf(x.a), exp: x.exp }));
(T.listeningA || []).forEach(x => addQ({ key: x.id, kind: 'la', skill: x.skill, level: x.level, script: x.script, q: x.q, opts: x.opts, a: x.a, exp: x.exp, ctx: 'a:' + x.id }));
(T.listeningBC || []).forEach(g => (g.questions || []).forEach((x, i) => addQ({ key: g.id + '#' + (i + 1), kind: 'lbc', group: g, skill: x.skill, level: g.level, q: x.q, opts: x.opts, a: x.a, exp: x.exp, ctx: 'a:' + g.id })));
(T.reading || []).forEach(g => (g.questions || []).forEach((x, i) => addQ({ key: g.id + '#' + (i + 1), kind: 'r', group: g, skill: x.skill, level: g.level, q: x.q, opts: x.opts, a: x.a, exp: x.exp, ctx: 't:' + g.id })));
const ALLQ = Object.values(Q);
const skillSec = s => (SK[s] && SK[s].section) || ({ S: 'structure', W: 'written', L: 'listening', R: 'reading' }[String(s)[0]]);
const skillName = s => (SK[s] && SK[s].name) || s;
const kindsOfSkill = s => ({ S: ['s'], W: ['w'], L: s === 'L9' || s === 'L10' ? ['lbc'] : ['la'], R: ['r'] }[String(s)[0]] || []);

/* ---------- statistik ---------- */
const prio = k => { const st = S.items[k]; if (!st) return 1 + Math.random(); if (st.last === 0) return 2 + Math.random(); return Math.random() * 0.8 / st.seen; };
function skillStats() {
  const m = {};
  for (const [k, st] of Object.entries(S.items)) { const q = Q[k]; if (!q) continue; const o = m[q.skill] || (m[q.skill] = { seen: 0, right: 0 }); o.seen += st.seen; o.right += st.right; }
  return m;
}
function secStats() {
  const m = { L: { seen: 0, right: 0 }, S: { seen: 0, right: 0 }, R: { seen: 0, right: 0 } };
  for (const [k, st] of Object.entries(S.items)) { const q = Q[k]; if (!q) continue; const o = m[KSEC[q.kind]]; o.seen += st.seen; o.right += st.right; }
  return m;
}
function weakSkills(n = 3) {
  const st = skillStats();
  const tried = Object.keys(SK).filter(s => st[s] && st[s].seen >= 3).sort((a, b) => st[a].right / st[a].seen - st[b].right / st[b].seen);
  const out = tried.filter(s => st[s].right / st[s].seen < 0.85).slice(0, n);
  for (const s of Object.keys(SK)) { if (out.length >= n) break; if (!out.includes(s) && !(st[s] && st[s].seen >= 3)) out.push(s); }
  return out.slice(0, n);
}
const mistakes = () => Object.keys(S.items).filter(k => Q[k] && S.items[k].last === 0);
// konversi skor perkiraan (pola tabel konversi TOEFL ITP; bukan skor resmi)
const CONV = { L: [[0, 31], [.2, 38], [.4, 45], [.5, 48], [.6, 51], [.7, 54], [.8, 57], [.9, 61], [1, 68]], S: [[0, 31], [.2, 36], [.4, 43], [.5, 47], [.6, 50], [.7, 53], [.8, 57], [.9, 62], [1, 68]], R: [[0, 31], [.2, 36], [.4, 43], [.5, 47], [.6, 50], [.7, 53], [.8, 56], [.9, 60], [1, 67]] };
function scaled(p, sec) { const t = CONV[sec]; for (let i = 1; i < t.length; i++) if (p <= t[i][0]) { const [x0, y0] = t[i - 1], [x1, y1] = t[i]; return Math.round(y0 + (y1 - y0) * (p - x0) / (x1 - x0)); } return t[t.length - 1][1]; }
const total = (l, s, r) => Math.round((l + s + r) * 10 / 3);
function estimate() {
  const lastMock = S.attempts.filter(a => a.mock && a.est).slice(-1)[0];
  const st = secStats();
  if (['L', 'S', 'R'].every(k => st[k].seen >= 8)) {
    const e = total(...['L', 'S', 'R'].map(k => scaled(st[k].right / st[k].seen, k)));
    return { v: lastMock ? Math.round((lastMock.est * 2 + e) / 3) : e, src: lastMock ? 'simulasi terakhir + semua latihan' : 'akurasi semua latihan' };
  }
  if (lastMock) return { v: lastMock.est, src: 'simulasi terakhir' };
  return null;
}
function streak() { let n = 0, d = today(); if (!S.activity[d]) d = addDays(d, -1); while (S.activity[d]) { n++; d = addDays(d, -1); } return n; }

/* ---------- roadmap & tugas ---------- */
const RM = T.roadmap || [];
const dayNow = () => Math.max(1, Math.min(RM.length || 30, diffDays(S.settings.start, today()) + 1));
const videosFor = skills => (T.videos || []).filter(v => (v.skills || []).some(s => skills.includes(s))).sort((a, b) => (b.verified ? 1 : 0) - (a.verified ? 1 : 0) || (a.lang === 'id' ? -1 : 1));
function drillLabel(x) {
  const sk = x.skills === 'weak' ? ' (skill terlemahmu)' : Array.isArray(x.skills) ? ': ' + x.skills.map(skillName).join(', ') : ' campuran';
  const unit = x.sec === 'r' ? `${x.n} bacaan Reading` : x.sec === 'lbc' ? `${x.n} percakapan/kuliah Listening B/C` : x.sec === 'mix' ? `${x.n} soal` : `${x.n} soal ${KINDN[x.sec]}`;
  return unit + sk + (x.test ? ' · mode tes berwaktu' : '');
}
function dayTasks(day) {
  const D = RM[day - 1]; if (!D) return [];
  const t = [], k = s => `d${day}-${s}`;
  const learn = D.learn === 'weak' ? weakSkills(3) : D.learn === 'all' ? [] : (D.learn || []);
  if (D.learn === 'all') t.push({ key: k('learn'), type: 'learnall', label: 'Baca ulang ringkasan semua skill', sub: 'Catatan Listening, Structure, Written, Reading' });
  if (learn.length) {
    t.push({ key: k('learn'), type: 'learn', skills: learn, label: 'Pelajari materi', sub: learn.map(skillName).join(' · ') });
    const v = videosFor(learn);
    if (v.length) t.push({ key: k('video'), type: 'video', skills: learn, label: 'Tonton video materi', sub: `${v.length} video tersedia, cukup 1–2` });
  }
  if (D.mock) t.push({ key: k('mock'), type: 'mock', mock: D.mock, label: D.mock === 'full' ? 'Simulasi penuh TOEFL ITP' : 'Mini tes (diagnostik)', sub: D.mock === 'full' ? '3 bagian berurutan, ±2 jam, berwaktu' : '3 bagian singkat, ±40 menit' });
  (D.drill || []).forEach((x, i) => t.push({ key: k('drill' + i), type: 'drill', spec: x, label: 'Latihan', sub: drillLabel(x) }));
  if (D.review) t.push({ key: k('review'), type: 'review', label: 'Bank kesalahan', sub: 'Kerjakan ulang soal yang pernah salah' });
  if (D.vocab) t.push({ key: k('vocab'), type: 'vocab', label: 'Kosakata', sub: `${S.settings.newWords} kata baru + ulangan kartu jatuh tempo` });
  if (D.strategy) t.push({ key: k('strategy'), type: 'strategy', label: 'Strategi ujian & checklist hari H', sub: 'Baca sekali, tutup buku, istirahat' });
  t.sort((a, b) => ORDER[a.type] - ORDER[b.type]);
  t.forEach(x => { x.how = HOW[x.type]; x.min = taskMin(x); });
  return t;
}
function doneTask(k) { if (!S.tasks[k]) { S.tasks[k] = true; touch(1); toast('Langkah selesai. Tanamanmu disiram!'); } }
const HOW = {
  vocab: 'Pemanasan otak. Tebak arti kata dulu sebelum menekan Lihat arti, dan jujur tekan Belum hafal kalau ragu.',
  learn: 'Baca catatan skill pelan-pelan. Salin satu pola atau rumus terpenting ke buku catatanmu sendiri.',
  learnall: 'Baca ulang ringkasan semua skill. Tandai skill yang masih terasa asing untuk diulang besok pagi.',
  video: 'Tonton satu video saja (boleh kecepatan 1.25x). Pause setiap ada contoh soal dan coba jawab sendiri dulu.',
  drill: 'Pakai mode latihan. Baca pembahasan setiap soal, termasuk yang benar, supaya polanya menempel.',
  mock: 'Siapkan headset, HP mode senyap, dan satu kali duduk tanpa jeda, seperti ujian sungguhan.',
  review: 'Kerjakan ulang soal yang pernah salah. Sebelum menjawab, ingat dulu kenapa dulu kamu salah.',
  strategy: 'Baca strategi sekali, siapkan perlengkapan ujian, lalu istirahat. Jangan belajar materi baru.'
};
const ORDER = { vocab: 0, learnall: 1, learn: 1, video: 2, mock: 3, drill: 4, review: 5, strategy: 6 };
function taskMin(x) {
  if (x.type === 'drill') { const n = x.spec.n; return Math.max(10, Math.round(x.spec.sec === 'r' ? n * 13 : x.spec.sec === 'lbc' ? n * 6 : n * 1.3)); }
  return { vocab: 10, learn: 15, learnall: 30, video: 20, mock: x.mock === 'full' ? 120 : 40, review: 10, strategy: 10 }[x.type] || 10;
}
const dayProgress = day => { const t = dayTasks(day); const d = t.filter(x => S.tasks[x.key]).length; return { d, n: t.length }; };
function runTask(day, key) {
  const t = dayTasks(day).find(x => x.key === key); if (!t) return;
  if (t.type === 'learn') { notesModal(t.skills, key); }
  else if (t.type === 'learnall') { doneTask(key); save(); location.hash = '#materi'; }
  else if (t.type === 'video') { videoModal(t.skills, key); }
  else if (t.type === 'mock') startMock(t.mock, key);
  else if (t.type === 'drill') startDrill(t.spec, key);
  else if (t.type === 'review') startMistakes(key);
  else if (t.type === 'vocab') { vocabTask = key; location.hash = '#kosakata'; startVocab(); }
  else if (t.type === 'strategy') { strategyModal(); doneTask(key); save(); render(); }
}
function notesModal(skills, key) {
  modal(`<h2>Catatan materi</h2>` + skills.map(s => `<div class="rev"><div class="h"><span class="chip red">${esc(s)}</span><h3>${esc(skillName(s))}</h3></div><p class="sum" style="white-space:pre-line">${esc((SK[s] && SK[s].summary) || 'Catatan belum tersedia.')}</p>${vidList(videosFor([s]).slice(0, 2))}<button class="btn sm" data-prac="${esc(s)}">Latihan skill ini</button></div>`).join(''));
  if (key) { doneTask(key); save(); render(); }
}
function videoModal(skills, key) {
  modal(`<h2>Video materi</h2><p class="mute">Pilih 1–2 video. Tonton dengan kecepatan 1.25× bila penjelasannya lambat, lalu catat 3 poin penting.</p>${vidList(videosFor(skills))}${key ? `<div class="row" style="margin-top:16px"><button class="btn pri" data-done="${esc(key)}">Sudah ditonton</button></div>` : ''}`);
}
function strategyModal() { modal(`<h2>Strategi ujian TOEFL ITP</h2>` + (T.strategy || []).map(([h, p]) => `<div class="rev"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')); }
function vidList(v) {
  if (!v.length) return '<p class="mute small">Belum ada video untuk skill ini.</p>';
  return `<ul class="vids">${v.map(x => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener"><span class="pl">${x.kind === 'playlist' ? 'PL' : x.kind === 'search' ? 'Cari' : '▶'}</span><span><b>${esc(x.title)}</b><small>${esc(x.channel || 'YouTube')} · ${x.lang === 'id' ? 'Bahasa Indonesia' : 'English'}${x.note ? ' · ' + esc(x.note) : ''}</small></span></a></li>`).join('')}</ul>`;
}

/* ---------- pemilihan soal ---------- */
function pick(kind, skills, n) {
  let pool = ALLQ.filter(q => q.kind === kind && (!skills || skills.includes(q.skill)));
  if (kind === 'r' || kind === 'lbc') {
    const groups = {}; pool.forEach(q => { const g = groups[q.group.id] || (groups[q.group.id] = { qs: [], p: 0 }); g.qs.push(q); g.p += prio(q.key); });
    return Object.values(groups).sort((a, b) => b.p / b.qs.length - a.p / a.qs.length).slice(0, n).flatMap(g => g.qs);
  }
  return pool.map(q => [prio(q.key), q]).sort((a, b) => b[0] - a[0]).slice(0, n).map(x => x[1]);
}
function pickGroupsByPart(part, n) {
  const gs = shuffle((T.listeningBC || []).filter(g => g.part === part));
  gs.sort((a, b) => (S.items[a.id + '#1'] ? 1 : 0) - (S.items[b.id + '#1'] ? 1 : 0));
  return gs.slice(0, n).flatMap(g => ALLQ.filter(q => q.group === g));
}
function arrange(qs) {
  const ko = { la: 0, lbc: 1, s: 2, w: 3, r: 4 }, first = {};
  qs.forEach((q, i) => { const g = q.group ? q.group.id : q.key; if (!(g in first)) first[g] = i; });
  const gk = q => q.group ? q.group.id : q.key;
  return qs.slice().sort((a, b) => ko[a.kind] - ko[b.kind] || first[gk(a)] - first[gk(b)] || a.key.localeCompare(b.key, undefined, { numeric: true }));
}
function makeParts(qs, test) {
  const by = { L: [], S: [], R: [] };
  arrange(qs).forEach(q => by[KSEC[q.kind]].push(q));
  return ['L', 'S', 'R'].filter(k => by[k].length).map(k => ({ sec: k, keys: by[k].map(q => q.key), limit: test ? (k === 'S' ? Math.round(37.5 * by[k].length) : k === 'R' ? 66 * by[k].length : 0) : 0, start: 0 }));
}
function startDrill(spec, task) {
  let qs;
  if (spec.sec === 'mix') {
    const sk = spec.skills === 'weak' ? weakSkills(3) : spec.skills || Object.keys(SK);
    const per = Math.ceil(spec.n / sk.length);
    qs = sk.flatMap(s => ALLQ.filter(q => q.skill === s).map(q => [prio(q.key), q]).sort((a, b) => b[0] - a[0]).slice(0, per).map(x => x[1]));
  } else qs = pick(spec.sec, spec.skills === 'weak' ? weakSkills(3) : spec.skills, spec.n);
  if (!qs.length) return toast('Bank soal untuk bagian ini belum tersedia');
  startQuiz({ title: spec.sec === 'mix' ? 'Drill titik lemah' : 'Latihan ' + KINDN[spec.sec], qs, test: !!spec.test, task });
}
function startMistakes(task) {
  const ks = mistakes();
  if (!ks.length) { if (task) { doneTask(task); save(); render(); } return toast('Bank kesalahan kosong. Bagus!'); }
  const qs = ks.map(k => Q[k]).sort(() => Math.random() - .5).slice(0, 25);
  startQuiz({ title: 'Bank kesalahan', qs, test: false, task });
}
function startMock(type, task) {
  const full = type === 'full';
  const L = [...pick('la', null, full ? 30 : 10), ...pickGroupsByPart('B', full ? 2 : 1), ...pickGroupsByPart('C', full ? 2 : 0)];
  const Sx = [...pick('s', null, full ? 15 : 8), ...pick('w', null, full ? 25 : 7)];
  const R = pick('r', null, full ? 5 : 1);
  const parts = makeParts([...L, ...Sx, ...R], true);
  if (parts.length < 3) return toast('Simulasi butuh ketiga bank soal (Listening, Structure, Reading)');
  startQuiz({ title: full ? 'Simulasi penuh TOEFL ITP' : 'Mini tes diagnostik', parts, test: true, mock: type, task });
}

/* ---------- sesi kuis ---------- */
let ses = null;
try { ses = JSON.parse(localStorage.getItem(SKEY)); if (ses && !ses.parts.every(p => p.keys.every(k => Q[k]))) ses = null; } catch (e) { ses = null; }
const saveSes = () => { try { ses ? localStorage.setItem(SKEY, JSON.stringify(ses)) : localStorage.removeItem(SKEY); } catch (e) { } };
function startQuiz({ title, qs, parts, test, mock, task }) {
  if (ses && !confirmLeave()) return;
  parts = parts || makeParts(qs, test);
  ses = { title, test: !!test, mock: mock || null, task: task || null, parts, pi: 0, qi: 0, ans: {}, lock: {}, played: {}, intro: !!test };
  if (!ses.intro) parts[0].start = Date.now();
  saveSes(); closeModal();
  if (location.hash === '#kuis') render(); else location.hash = '#kuis';
}
function confirmLeave() { return true; }
const curQ = () => Q[ses.parts[ses.pi].keys[ses.qi]];
const lines = q => [...(q.kind === 'la' ? q.script : q.group.script), ...(q.kind === 'la' ? [{ s: 'N', t: q.q }] : [])];

function renderQuiz() {
  if (!ses) { view.innerHTML = `<div class="band"><h1>Tidak ada latihan aktif</h1><p class="mute">Mulai dari halaman Hari ini atau Latihan.</p><a class="btn pri" href="#latihan">Ke Latihan</a></div>`; return; }
  const P = ses.parts[ses.pi], n = P.keys.length;
  if (!P.start) {
    const info = { L: 'Audio diputar otomatis dan hanya sekali (seperti ujian). Baca pilihan jawaban selagi audio berjalan.', S: 'Soal 1–15 melengkapi kalimat (Structure), sisanya mencari bagian yang salah (Written Expression).', R: 'Kerjakan sesuai waktu. Bacaan tampil di kiri, soal di kanan.' }[P.sec];
    view.innerHTML = `<div class="band"><p class="dayno">${esc(ses.title)} · Bagian ${ses.pi + 1} dari ${ses.parts.length}</p><h1>${esc(SECN[P.sec])}</h1><p class="goal">${n} soal${P.limit ? ` · waktu ${Math.round(P.limit / 60)} menit` : ''}. ${esc(info)}</p><p class="mute">Gunakan headset untuk Listening. Tombol keyboard: 1–4 atau A–D untuk menjawab, Enter untuk lanjut.</p><div class="row" style="margin-top:18px"><button class="btn pri" id="go">Mulai bagian ini</button><button class="btn ghost" id="quit">Batalkan</button></div></div>`;
    $('#go').onclick = () => { P.start = Date.now(); saveSes(); renderQuiz(); };
    $('#quit').onclick = quitQuiz; return;
  }
  const q = curQ(), chosen = ses.ans[q.key], locked = !ses.test && ses.lock[q.key];
  const audio = q.kind === 'la' || q.kind === 'lbc', st = ses.played[q.ctx] || 0;
  const showQ = !audio || st === 2 || locked || q.kind === 'lbc';
  let ctx = '';
  if (q.kind === 'r') ctx = `<article class="passage"><h3>${esc(q.group.title)}</h3>${q.group.paras.map((p, i) => `<p><b>${i + 1}</b>${esc(p)}</p>`).join('')}</article>`;
  if (audio) {
    const can = !ses.test || !st;
    ctx = `<div class="audio${st === 1 ? ' playing' : ''}" id="aud"><button class="btn" id="play" ${can && st !== 1 ? '' : 'disabled'}>${st ? 'Putar ulang' : 'Putar audio'}</button><span class="wave"><i></i><i></i><i></i><i></i><i></i></span><span class="st" id="ast">${st === 1 ? 'Sedang diputar…' : st === 2 ? (ses.test ? 'Audio sudah diputar (sekali saja seperti ujian)' : 'Selesai. Boleh putar ulang di mode latihan.') : 'Belum diputar'}</span>${q.kind === 'lbc' ? `<span class="st">· ${esc(q.group.title)}</span>` : ''}</div>`;
  }
  let body;
  if (q.kind === 'w') {
    const html = esc(q.q).replace(/\{([A-D])\|([^}]*)\}/g, (m, l, t) => `<u class="seg">${t}</u><span class="segl">${l}</span>`);
    body = `<p class="mute small">Pilih bagian bergaris yang SALAH.</p><p class="qtext">${html}</p><div class="opts optsWE">${[0, 1, 2, 3].map(i => optBtn(q, i, LET[i], chosen, locked)).join('')}</div>`;
  } else {
    const txt = q.kind === 's' ? esc(q.q).replace(/_{3,}/, '<span class="blank"></span>') : esc(q.q);
    body = `${q.kind === 's' ? '<p class="mute small">Pilih jawaban yang melengkapi kalimat.</p>' : ''}<p class="qtext" id="qtx">${showQ ? txt : '<span class="mute">Dengarkan percakapannya…</span>'}</p><div class="opts">${q.opts.map((o, i) => optBtn(q, i, o, chosen, locked)).join('')}</div>`;
  }
  let fb = '';
  if (locked) {
    const ok = chosen === q.a;
    fb = `<div class="fb ${ok ? 'ok' : 'bad'}"><b>${ok ? 'Benar.' : `Kurang tepat. Jawaban: ${LET[q.a]}.`}</b> ${esc(q.exp)}<div class="small mute" style="margin-top:6px">Skill: ${esc(skillName(q.skill))}</div>${audio ? `<details style="margin-top:8px"><summary>Transkrip</summary><div class="script">${lines(q).map(l => `<p><b>${esc(l.s)}</b>${esc(l.t)}</p>`).join('')}</div></details>` : ''}</div>`;
  }
  const last = ses.qi === n - 1, lastPart = ses.pi === ses.parts.length - 1;
  const nav = ses.test
    ? `<div class="qnav"><button class="btn" id="prev" ${ses.qi ? '' : 'disabled'}>Sebelumnya</button><button class="btn ${last ? 'pri' : ''}" id="next">${last ? (lastPart ? 'Selesai & lihat skor' : 'Selesai bagian ini') : 'Berikutnya'}</button></div><div class="pal">${P.keys.map((k, i) => `<button data-go="${i}" class="${ses.ans[k] != null ? 'a' : ''} ${i === ses.qi ? 'cur' : ''}">${i + 1}</button>`).join('')}</div>`
    : `<div class="qnav"><span class="mute small">${Object.keys(ses.lock).length} dijawab</span><button class="btn pri" id="next" ${locked ? '' : 'disabled'}>${last && lastPart ? 'Lihat hasil' : 'Lanjut'}</button></div>`;
  view.innerHTML = `<div class="qtop"><div><div class="t">${esc(ses.title)}</div><div class="small mute">${esc(SECN[P.sec])} · soal ${ses.qi + 1} dari ${n}${ses.parts.length > 1 ? ` · bagian ${ses.pi + 1}/${ses.parts.length}` : ''}</div></div><div class="row"><span class="timer" id="timer"></span><button class="btn sm ghost" id="quit">Keluar</button></div></div>
  <div class="qwrap ${q.kind === 'r' ? 'split' : ''}">${q.kind === 'r' ? ctx : ''}<div class="qcard">${audio ? ctx : ''}${body}${fb}${nav}</div></div>`;
  tick();
  view.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(+b.dataset.i));
  const nx = $('#next'); if (nx) nx.onclick = next;
  const pv = $('#prev'); if (pv) pv.onclick = () => { ses.qi--; saveSes(); renderQuiz(); };
  view.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { ses.qi = +b.dataset.go; saveSes(); renderQuiz(); });
  $('#quit').onclick = quitQuiz;
  const pl = $('#play'); if (pl) pl.onclick = () => playCtx(q);
  if (audio && !st) playCtx(q);
}
function optBtn(q, i, label, chosen, locked) {
  let c = '';
  if (locked) { if (i === q.a) c = 'right'; else if (i === chosen) c = 'wrong'; }
  else if (i === chosen) c = 'sel';
  return `<button class="opt ${c}" data-i="${i}" ${locked ? 'disabled' : ''}><span class="b">${LET[i]}</span><span>${esc(label)}</span></button>`;
}
function answer(i) {
  const q = curQ(); if (!ses.test && ses.lock[q.key]) return;
  ses.ans[q.key] = i; if (!ses.test) { ses.lock[q.key] = 1; stopSpeak(); }
  saveSes(); renderQuiz();
}
function next() {
  const P = ses.parts[ses.pi];
  if (!ses.test && !ses.lock[curQ().key]) return;
  if (ses.qi < P.keys.length - 1) { ses.qi++; saveSes(); renderQuiz(); return; }
  if (ses.test) {
    const empty = P.keys.filter(k => ses.ans[k] == null).length;
    const b = $('#next');
    if (empty && b && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = `${empty} soal kosong. Klik lagi untuk lanjut`; return; }
  }
  finishPart();
}
function finishPart() {
  stopSpeak();
  if (ses.pi < ses.parts.length - 1) { ses.pi++; ses.qi = 0; if (!ses.intro) ses.parts[ses.pi].start = Date.now(); saveSes(); renderQuiz(); window.scrollTo(0, 0); return; }
  finishSession();
}
function quitQuiz() {
  const b = $('#quit');
  if (b && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Klik lagi: buang sesi ini'; return; }
  stopSpeak(); ses = null; saveSes(); location.hash = '#hari-ini';
}
function finishSession() {
  const items = [], parts = [];
  for (const P of ses.parts) {
    let c = 0;
    for (const k of P.keys) {
      const q = Q[k], ch = ses.ans[k], ok = ch === q.a;
      if (ok) c++;
      items.push([k, ok ? 1 : 0, ch == null ? -1 : ch]);
      const st = S.items[k] || { seen: 0, right: 0 };
      st.seen++; if (ok) st.right++; st.last = ok ? 1 : 0; st.t = Date.now(); S.items[k] = st;
    }
    parts.push({ sec: P.sec, c, n: P.keys.length, sc: scaled(c / P.keys.length, P.sec) });
  }
  const att = { id: Date.now(), date: today(), title: ses.title, test: ses.test, mock: ses.mock, parts, items };
  if (ses.mock && parts.length === 3) att.est = total(...['L', 'S', 'R'].map(s => parts.find(p => p.sec === s).sc));
  S.attempts.push(att);
  if (ses.task) doneTask(ses.task);
  else if (ses.mock) { const mt = dayTasks(dayNow()).find(t => t.type === 'mock' && t.mock === ses.mock); if (mt) doneTask(mt.key); }
  touch(items.length); save();
  ses = null; saveSes(); resultId = att.id; location.hash = '#hasil';
}
let timerH = setInterval(tick, 1000);
function tick() {
  const el = $('#timer'); if (!el || !ses) return;
  const P = ses.parts[ses.pi]; if (!P.start) return;
  const used = (Date.now() - P.start) / 1000;
  const v = P.limit ? Math.max(0, P.limit - used) : used;
  el.textContent = `${Math.floor(v / 60)}:${pad(Math.floor(v % 60))}`;
  el.classList.toggle('low', !!P.limit && v < 120);
  if (P.limit && v <= 0 && ses.test) { toast('Waktu bagian ini habis'); finishPart(); }
}

/* ---------- suara (Text-to-Speech browser) ---------- */
const tts = { voices: [], run: 0 };
const loadVoices = () => { try { tts.voices = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)); } catch (e) { } };
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = () => { loadVoices(); if (location.hash === '#pengaturan') render(); }; }
const MALE = /david|mark|guy|male|christopher|eric|roger|steffan|andrew|brian|davis|tony|jason|ryan|fred|daniel|george|thomas/i;
const FEM = /zira|aria|jenny|female|samantha|michelle|ava|emma|susan|hazel|libby|sonia|allison|victoria|karen|moira|tessa|nancy|sara|ana/i;
function voiceFor(sp) {
  const want = sp === 'M' ? S.settings.voiceM : sp === 'W' ? S.settings.voiceW : '';
  if (want) { const v = tts.voices.find(x => x.name === want); if (v) return v; }
  const us = tts.voices.filter(v => /en[-_]US/i.test(v.lang)), pool = us.length ? us : tts.voices;
  if (!pool.length) return null;
  if (sp === 'M') return pool.find(v => MALE.test(v.name)) || pool[0];
  if (sp === 'W') return pool.find(v => FEM.test(v.name)) || pool[1] || pool[0];
  const m = voiceFor('M'), w = voiceFor('W');
  return pool.find(v => v !== m && v !== w) || w;
}
function speak(ls, done) {
  if (!('speechSynthesis' in window)) { toast('Browser ini tidak mendukung suara. Pakai Chrome atau Edge.'); done && done(); return; }
  stopSpeak(); const id = ++tts.run; let i = 0;
  const go = () => {
    if (id !== tts.run) return;
    if (i >= ls.length) { done && done(); return; }
    const l = ls[i++], u = new SpeechSynthesisUtterance(l.t), v = voiceFor(l.s);
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
    const same = voiceFor('M') === voiceFor('W');
    u.rate = S.settings.rate; u.pitch = same ? (l.s === 'M' ? 0.8 : l.s === 'W' ? 1.25 : 1) : 1;
    u.onend = () => setTimeout(go, l.s === 'N' ? 200 : 450); u.onerror = u.onend;
    speechSynthesis.speak(u);
  };
  go();
}
function stopSpeak() { tts.run++; try { speechSynthesis.cancel(); } catch (e) { } }
function playCtx(q) {
  if (ses.test && ses.played[q.ctx]) return;
  ses.played[q.ctx] = 1; saveSes();
  const key = q.key;
  const set = (st, txt) => { const a = $('#aud'); if (!a || !ses || curQ().key !== key) return; a.classList.toggle('playing', st === 1); $('#ast').textContent = txt; const b = $('#play'); if (b) { b.disabled = st === 1 || ses.test; b.textContent = 'Putar ulang'; } };
  set(1, 'Sedang diputar…');
  speak(lines(q), () => { if (!ses) return; ses.played[q.ctx] = 2; saveSes(); if (curQ() && curQ().ctx === q.ctx) renderQuiz(); });
}

/* ---------- halaman ---------- */
let resultId = null, learnTab = 'listening', vocabTask = null, vs = null;
const pages = {
  'hari-ini': pageHome, roadmap: pageRoadmap, latihan: pagePractice, materi: pageLearn, kosakata: pageVocab,
  progres: pageProgress, pengaturan: pageSettings, panduan: pageGuide, kuis: renderQuiz, hasil: pageResult
};
function render() {
  let h = location.hash.slice(1) || 'hari-ini';
  const dm = h.match(/^hari-(\d+)$/);
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + (dm ? 'roadmap' : h)));
  if (h !== 'kuis') stopSpeak();
  const pm = $('#plantMini'); if (pm) pm.innerHTML = plantSVG(plantState(), 'mini');
  if (dm) return pageDay(+dm[1]);
  (pages[h] || pageHome)();
}
window.addEventListener('hashchange', () => { render(); if (location.hash !== '#kuis') window.scrollTo(0, 0); });

function missingNotice() {
  const miss = [['structure', 'Structure'], ['written', 'Written Expression'], ['listeningA', 'Listening'], ['reading', 'Reading'], ['videos', 'Video']].filter(([k]) => !(T[k] && T[k].length)).map(x => x[1]);
  return miss.length ? `<div class="notice">Data belum ditemukan: ${miss.join(', ')}. Pastikan folder data lengkap.</div>` : '';
}
function monthGrid(cur) {
  const rows = [1, 2, 3, 4].map(w => RM.filter(d => d.w === w));
  return `<div class="month"><div class="row between"><h3>Peta 30 hari</h3><span class="chip">${RM.filter(d => { const p = dayProgress(d.d); return p.n && p.d === p.n; }).length}/30 hari tuntas</span></div><div style="margin-top:14px">${rows.map((r, i) => `<div class="weekrow"><span class="wl">Minggu ${i + 1}</span>${r.map(d => { const p = dayProgress(d.d); const c = p.n && p.d === p.n ? 'done' : p.d ? 'part' : ''; return `<a href="#hari-${d.d}" class="cell ${c} ${d.d === cur ? 'today' : ''} ${d.mock ? 'mock' : ''}" title="Hari ${d.d}: ${esc(d.title)}">${d.d}</a>`; }).join('')}</div>`).join('')}</div>
  <div class="legend"><span><i style="background:var(--brick);border-color:var(--brick)"></i>Tuntas</span><span><i class="p" style="background:var(--brick2)"></i>Sebagian</span><span><i style="border:2.5px solid var(--ink)"></i>Hari ini</span><span><i style="border-style:dashed"></i>Hari tes</span></div>${meter()}</div>`;
}
function meter() {
  const e = estimate(), tg = S.settings.target, lo = 310, hi = 677, x = v => ((v - lo) / (hi - lo) * 100).toFixed(1);
  return `<div class="meter"><div class="row between"><b>${e ? `Perkiraan skor ${e.v}` : 'Perkiraan skor belum ada'}</b><span class="small mute">Target ${tg}</span></div><div class="track" style="margin-top:8px">${e ? `<span class="fill" style="width:${x(e.v)}%"></span>` : ''}<span class="tgt" style="left:${x(tg)}%"></span></div><div class="lbl"><span>310</span><span>${e ? `dari ${esc(e.src)}` : 'Kerjakan mini tes hari 1'}</span><span>677</span></div></div>`;
}
function taskList(day) {
  const t = dayTasks(day);
  return `<ul class="tasks">${t.map((x, i) => `<li class="task ${S.tasks[x.key] ? 'done' : ''}"><button class="ck" data-ck="${esc(x.key)}" aria-label="Tandai selesai">${S.tasks[x.key] ? '✓' : ''}</button><div><div class="tl"><span class="stepn">${i + 1}</span>${esc(x.label)}</div><div class="ts">${esc(x.sub)} · ±${x.min} menit</div></div><div class="act"><button class="btn sm ${S.tasks[x.key] ? '' : 'pri'}" data-run="${esc(x.key)}" data-day="${day}">${S.tasks[x.key] ? 'Ulangi' : 'Mulai'}</button></div></li>`).join('')}</ul>`;
}
function pageHome() {
  const cur = dayNow(), D = RM[cur - 1] || {}, left = diffDays(today(), S.settings.exam);
  const pre = diffDays(S.settings.start, today()) < 0;
  const mk = mistakes().length, due = vocabDue().length;
  view.innerHTML = `<section class="band hero">
   <div><p class="dayno">${pre ? `Mulai ${fmtDate(S.settings.start)}` : `Hari ${cur} dari 30 · Minggu ${D.w} · ${esc((T.weeks[D.w] || {}).name || '')}`}</p><h1>${esc(D.title || 'Roadmap TOEFL')}</h1><span class="hand">sedikit tiap hari tetap dihitung, ya!</span><p class="goal">${esc(D.goal || '')}</p>${D.note ? `<p class="mute">${esc(D.note)}</p>` : ''}
   <div class="facts"><div class="fact"><b>${left >= 0 ? left : 0} hari</b><span>menuju ujian (${esc(parseYmd(S.settings.exam).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }))})</span></div><div class="fact"><b>${streak()} hari</b><span>beruntun belajar</span></div><div class="fact"><b>${mk}</b><span>soal di bank kesalahan</span></div><div class="fact"><b>${due}</b><span>kartu kata jatuh tempo</span></div></div>
   ${missingNotice()}</div>
   <div class="herR">${plantCard()}${monthGrid(cur)}</div></section>
  <section class="grid2"><div class="card"><div class="row between"><h2>Tugas hari ini</h2><span class="chip red">${dayProgress(cur).d}/${dayProgress(cur).n} selesai</span></div>${nextCard(cur)}${taskList(cur)}</div>
   <div><div class="card"><h3>Rutinitas harian (±1,5–2 jam)</h3><div class="routine" style="margin-top:10px">${(T.routine || []).map(r => `<b>${esc(r[0])}</b><span><b>${esc(r[1])}</b>: ${esc(r[2])}</span>`).join('')}</div></div>
   <div class="card"><h3>Latihan cepat</h3><div class="row" style="margin-top:10px"><button class="btn" data-quick="la">10 soal Listening</button><button class="btn" data-quick="s">10 soal Structure</button><button class="btn" data-quick="w">10 soal Written</button><button class="btn" data-quick="r">1 bacaan</button><button class="btn" data-quick="mis" ${mk ? '' : 'disabled'}>Bank kesalahan</button></div></div></div></section>`;
}
function pageDay(d) {
  const D = RM[d - 1]; if (!D) { location.hash = '#roadmap'; return; }
  view.innerHTML = `<section class="band"><a class="btn sm ghost" href="#roadmap">← Roadmap</a><p class="dayno" style="margin-top:14px">Hari ${d} · Minggu ${D.w} · ${esc(T.weeks[D.w].name)} · ${esc(fmtDate(addDays(S.settings.start, d - 1)))}</p><h1>${esc(D.title)}</h1><p class="goal">${esc(D.goal)}</p>${D.note ? `<p class="mute">${esc(D.note)}</p>` : ''}</section>
  <div class="grid2"><div class="card"><h2>Tugas</h2>${nextCard(d)}${taskList(d)}</div><div class="card"><h3>Skill hari ini</h3>${(Array.isArray(D.learn) && D.learn.length ? D.learn : D.learn === 'weak' ? weakSkills(3) : []).map(s => `<div class="rev"><b>${esc(skillName(s))}</b><p class="small mute" style="white-space:pre-line">${esc(((SK[s] || {}).summary || '').slice(0, 220))}…</p></div>`).join('') || '<p class="mute">Hari ini fokus tes, latihan campuran, atau review.</p>'}</div></div>`;
}
function pageRoadmap() {
  const cur = dayNow();
  view.innerHTML = `<section class="band"><h1>Roadmap 30 hari</h1><span class="hand">satu kotak sehari, pelan tapi pasti</span><p class="goal">Urutan disusun skill demi skill seperti buku Longman, lalu diagnostik dan simulasi berkala seperti Barron's. Listening dilatih setiap hari karena paling butuh jam terbang.</p>${monthGrid(cur).replace('class="month"', 'class="month" style="max-width:640px;margin-top:16px"')}</section>` +
    [1, 2, 3, 4].map(w => `<section class="week"><h2>Minggu ${w}: ${esc(T.weeks[w].name)}<span>${esc(T.weeks[w].desc)}</span></h2><div class="days">${RM.filter(d => d.w === w).map(d => { const p = dayProgress(d.d); return `<a class="day ${d.d === cur ? 'today' : ''} ${p.n && p.d === p.n ? 'done' : ''}" href="#hari-${d.d}"><span class="n">Hari ${d.d}${d.mock ? ' · tes' : ''}</span><h3>${esc(d.title)}</h3><div class="row">${(Array.isArray(d.learn) ? d.learn : []).map(s => `<span class="chip">${esc(s)}</span>`).join('')}</div><div class="pg"><i style="width:${pct(p.d, p.n)}%"></i></div></a>`; }).join('')}</div></section>`).join('');
}
function pagePractice() {
  const st = skillStats();
  const kinds = ['la', 'lbc', 's', 'w', 'r'];
  view.innerHTML = `<section class="band"><h1>Latihan soal</h1><span class="hand">salah itu bahan belajar ♡</span><p class="goal">Soal disusun ulang dari pola skill buku TOEFL populer (Longman, Barron's, Cliffs). Aplikasi mendahulukan soal yang pernah salah dan yang belum pernah dikerjakan.</p></section>
  <div class="grid2"><div class="card"><h2>Buat latihan sendiri</h2>
   <div style="display:grid;gap:14px;margin-top:14px">
   <label class="f">Bagian<select id="pk">${kinds.map(k => `<option value="${k}">${KINDN[k]} (${ALLQ.filter(q => q.kind === k).length} soal)</option>`).join('')}</select></label>
   <div class="f"><span>Skill (kosongkan untuk campuran)</span><div class="row" id="psk"></div></div>
   <label class="f"><span id="pnl">Jumlah soal</span><input type="number" id="pn" value="10" min="1" max="60"></label>
   <label class="f">Mode<select id="pm"><option value="0">Latihan: pembahasan langsung, audio boleh diulang</option><option value="1">Tes: berwaktu, audio sekali, skor di akhir</option></select></label>
   <button class="btn pri" id="pgo">Mulai latihan</button></div></div>
   <div><div class="card"><h3>Simulasi</h3><p class="mute small">Mini tes ±40 menit, simulasi penuh ±2 jam dengan waktu per bagian seperti ujian.</p><div class="row" style="margin-top:10px"><button class="btn" id="mini">Mini tes</button><button class="btn pri" id="full">Simulasi penuh</button></div></div>
   <div class="card"><h3>Bank kesalahan</h3><p class="mute small">${mistakes().length} soal yang jawaban terakhirmu salah. Kerjakan sampai kosong.</p><button class="btn" data-quick="mis" ${mistakes().length ? '' : 'disabled'}>Kerjakan ulang</button></div>
   <div class="card"><h3>Skill terlemah saat ini</h3><div class="row" style="margin-top:8px">${weakSkills(3).map(s => `<span class="chip red">${esc(s)} ${esc(skillName(s))}${st[s] ? ` · ${pct(st[s].right, st[s].seen)}%` : ''}</span>`).join('')}</div><button class="btn" style="margin-top:12px" id="weak">Drill 15 soal</button></div></div></div>`;
  const draw = () => {
    const k = $('#pk').value, sec = { la: 'L', lbc: 'L', s: 'S', w: 'W', r: 'R' }[k];
    const sk = Object.keys(SK).filter(s => s[0] === sec && kindsOfSkill(s).includes(k) || (k === 'r' && s[0] === 'R'));
    $('#psk').innerHTML = (k === 'r' || k === 'lbc') ? '<span class="mute small">Bacaan/percakapan berisi campuran skill</span>' : sk.map(s => `<label class="chip"><input type="checkbox" value="${esc(s)}"> ${esc(s)} ${esc(skillName(s))}</label>`).join('');
    $('#pnl').textContent = k === 'r' ? 'Jumlah bacaan' : k === 'lbc' ? 'Jumlah percakapan/kuliah' : 'Jumlah soal';
    $('#pn').value = k === 'r' || k === 'lbc' ? 2 : 10;
  };
  $('#pk').onchange = draw; draw();
  $('#pgo').onclick = () => { const sk = [...view.querySelectorAll('#psk input:checked')].map(i => i.value); startDrill({ sec: $('#pk').value, skills: sk.length ? sk : null, n: Math.max(1, +$('#pn').value || 10), test: $('#pm').value === '1' }); };
  $('#mini').onclick = () => startMock('mini'); $('#full').onclick = () => startMock('full');
  $('#weak').onclick = () => startDrill({ sec: 'mix', skills: 'weak', n: 15 });
}
function pageLearn() {
  const tabs = [['listening', 'Listening'], ['structure', 'Structure'], ['written', 'Written Expression'], ['reading', 'Reading'], ['general', 'Umum & strategi']];
  const st = skillStats();
  let body = '';
  if (learnTab === 'general') {
    body = `<div class="grid2" style="margin-top:16px"><div class="card"><h2>Video umum & tes lengkap</h2><div style="margin-top:12px">${vidList((T.videos || []).filter(v => v.section === 'general'))}</div></div><div><div class="card"><h2>Strategi ujian</h2>${(T.strategy || []).map(([h, p]) => `<div class="rev"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
    <div class="card"><h3>Buku acuan untuk pendalaman</h3><ul><li>Longman Preparation Course for the TOEFL Test (Deborah Phillips): latihan skill demi skill, paling cocok untuk ITP.</li><li>Barron's TOEFL ITP: tes diagnostik dan simulasi lengkap dengan audio.</li><li>Cliffs TOEFL Preparation Guide: ringkasan grammar yang ringkas.</li><li>The Official Guide to the TOEFL ITP (ETS): contoh soal resmi.</li></ul><p class="small mute">Soal di aplikasi ini ditulis ulang mengikuti pola skill buku-buku tersebut, bukan salinan isinya.</p></div></div></div>`;
  } else {
    const sk = Object.keys(SK).filter(s => skillSec(s) === learnTab);
    body = sk.map(s => `<div class="card skill" id="sk-${esc(s)}"><div><div class="row"><span class="chip red">${esc(s)}</span>${st[s] ? `<span class="chip ${st[s].right / st[s].seen >= .75 ? 'ok' : st[s].right / st[s].seen < .5 ? 'red' : 'warn'}">akurasi ${pct(st[s].right, st[s].seen)}% dari ${st[s].seen} jawaban</span>` : '<span class="chip">belum dilatih</span>'}</div><h2 style="margin:10px 0 8px">${esc(skillName(s))}</h2><p class="sum">${esc((SK[s] || {}).summary || '')}</p><button class="btn sm pri" data-prac="${esc(s)}" style="margin-top:10px">Latihan skill ini</button></div><div><h3 style="margin-bottom:10px">Video</h3>${vidList(videosFor([s]).slice(0, 4))}</div></div>`).join('') || '<p class="mute">Materi belum tersedia.</p>';
  }
  view.innerHTML = `<section class="band"><h1>Materi & video</h1><span class="hand">baca 10 menit, tonton 1 video</span><p class="goal">Ringkasan tiap skill untuk dibaca 10 menit, lalu video pilihan dari YouTube untuk penjelasan lebih dalam.</p><div class="tabs">${tabs.map(([k, n]) => `<button data-tab="${k}" class="${learnTab === k ? 'on' : ''}">${n}</button>`).join('')}</div></section>${body}`;
}

/* ---------- kosakata (Leitner) ---------- */
const VOC = T.vocab || [];
const GAP = [0, 1, 2, 4, 7, 15];
const vocabDue = () => VOC.filter(v => S.vocab[v[0]] && S.vocab[v[0]].due <= today());
function startVocab() {
  const due = vocabDue().map(v => v[0]);
  const fresh = VOC.filter(v => !S.vocab[v[0]]).slice(0, S.settings.newWords).map(v => v[0]);
  vs = { queue: shuffle([...due, ...fresh]), i: 0, show: false, ok: 0, n: due.length + fresh.length };
  render();
}
function pageVocab() {
  const learned = VOC.filter(v => S.vocab[v[0]]).length, master = VOC.filter(v => S.vocab[v[0]] && S.vocab[v[0]].box >= 4).length;
  let card;
  if (!vs) card = `<div class="flash"><div class="w">${vocabDue().length} kartu jatuh tempo</div><p class="mute">+ ${Math.min(S.settings.newWords, VOC.length - learned)} kata baru hari ini</p><div class="row" style="justify-content:center"><button class="btn pri" id="vgo">Mulai sesi kosakata</button></div></div>`;
  else if (vs.i >= vs.queue.length) card = `<div class="flash"><div class="w">Sesi selesai</div><p class="mute">${vs.ok} dari ${vs.n} kata langsung hafal. Kartu yang lupa akan muncul lagi besok.</p><div class="row" style="justify-content:center"><button class="btn" id="vgo">Sesi lagi</button></div></div>`;
  else {
    const w = VOC.find(v => v[0] === vs.queue[vs.i]);
    card = `<div class="flash"><p class="mute small">Kartu ${vs.i + 1} dari ${vs.queue.length} · kotak ${S.vocab[w[0]] ? S.vocab[w[0]].box : 'baru'}</p><div class="w">${esc(w[0])}</div><p class="mute">${esc(w[1])}</p><div class="row" style="justify-content:center"><button class="btn sm ghost" id="vsay">Dengar pelafalan</button></div>${vs.show ? `<div class="m">${esc(w[2])}</div><div class="ex">${esc(w[3])}</div><div class="row" style="justify-content:center;margin-top:8px"><button class="btn" id="vno">Belum hafal</button><button class="btn pri" id="vok">Hafal</button></div>` : `<div class="row" style="justify-content:center"><button class="btn pri" id="vshow">Lihat arti</button></div>`}</div>`;
  }
  view.innerHTML = `<section class="band"><h1>Kosakata akademik</h1><span class="hand">10 kata sehari jadi 300 sebulan</span><p class="goal">${VOC.length} kata yang sering muncul di Reading & Listening. Sistem kartu Leitner: kata yang hafal muncul makin jarang (1, 2, 4, 7, 15 hari), yang lupa diulang besok.</p><div class="facts" style="max-width:640px"><div class="fact"><b>${learned}</b><span>kata sudah dipelajari</span></div><div class="fact"><b>${master}</b><span>kata dikuasai (kotak 4+)</span></div><div class="fact"><b>${VOC.length - learned}</b><span>kata belum dibuka</span></div></div></section>
  <div class="grid2"><div>${card}</div><div class="card"><h3>Daftar kata</h3><input type="text" id="vq" placeholder="Cari kata atau arti" style="width:100%;margin:10px 0"><div class="scroll" style="max-height:420px;overflow:auto"><table><tbody id="vlist"></tbody></table></div></div></div>`;
  const list = f => { $('#vlist').innerHTML = VOC.filter(v => !f || (v[0] + ' ' + v[2]).toLowerCase().includes(f)).map(v => `<tr><td><b>${esc(v[0])}</b> <span class="mute small">${esc(v[1])}</span></td><td>${esc(v[2])}</td><td class="n">${S.vocab[v[0]] ? 'kotak ' + S.vocab[v[0]].box : ''}</td></tr>`).join(''); };
  list(''); $('#vq').oninput = e => list(e.target.value.toLowerCase());
  const g = $('#vgo'); if (g) g.onclick = startVocab;
  const sh = $('#vshow'); if (sh) sh.onclick = () => { vs.show = true; render(); };
  const say = $('#vsay'); if (say) say.onclick = () => { const w = VOC.find(v => v[0] === vs.queue[vs.i]); speak([{ s: 'W', t: w[0] }, { s: 'W', t: w[3] }]); };
  const grade = ok => {
    const k = vs.queue[vs.i], c = S.vocab[k] || { box: 0 };
    c.box = ok ? Math.min(5, c.box + 1) : 0; c.due = addDays(today(), ok ? GAP[c.box] : 1); c.t = Date.now(); S.vocab[k] = c;
    if (ok) vs.ok++;
    vs.i++; vs.show = false; touch(1);
    if (vs.i >= vs.queue.length) { const t = vocabTask || `d${dayNow()}-vocab`; doneTask(t); vocabTask = null; }
    save(); render();
  };
  const a = $('#vok'); if (a) a.onclick = () => grade(true);
  const b = $('#vno'); if (b) b.onclick = () => grade(false);
}

/* ---------- hasil & progres ---------- */
function pageResult() {
  const att = S.attempts.find(a => a.id === resultId) || S.attempts[S.attempts.length - 1];
  if (!att) { view.innerHTML = `<div class="band"><h1>Belum ada hasil</h1><a class="btn pri" href="#latihan">Mulai latihan</a></div>`; return; }
  const c = att.items.reduce((s, x) => s + x[1], 0), n = att.items.length;
  const bySkill = {}; att.items.forEach(([k, ok]) => { const q = Q[k]; if (!q) return; const o = bySkill[q.skill] || (bySkill[q.skill] = { c: 0, n: 0 }); o.n++; o.c += ok; });
  const tg = S.settings.target;
  view.innerHTML = `<section class="band"><p class="dayno">${esc(att.title)} · ${esc(fmtDate(att.date))}</p><h1>${att.est ? `Perkiraan skor ${att.est}${att.est >= tg ? ': target tercapai' : `: kurang ${tg - att.est} poin dari target`}` : `${c} dari ${n} benar (${pct(c, n)}%)`}</h1>
   <div class="score" style="margin-top:18px">${att.est ? `<div class="big"><b>${att.est}</b><span>perkiraan skor total (310–677)</span></div>` : ''}${att.parts.map(p => `<div><b>${p.c}/${p.n}</b><span>${esc(SECN[p.sec])}${att.mock ? ` · skala ±${p.sc}` : ` · ${pct(p.c, p.n)}%`}</span></div>`).join('')}</div>
   ${att.mock ? '<p class="small mute" style="margin-top:10px">Skor adalah perkiraan berdasarkan pola tabel konversi TOEFL ITP, bukan skor resmi. Jumlah soal simulasi lebih sedikit dari ujian asli.</p>' : ''}</section>
  <div class="grid2"><div class="card"><h2>Pembahasan</h2>${att.items.map(([k, ok, ch], i) => { const q = Q[k]; if (!q) return ''; return `<div class="rev"><div class="h"><span class="chip ${ok ? 'ok' : 'red'}">${i + 1}. ${ok ? 'Benar' : 'Salah'}</span><span class="small mute">${esc(KINDN[q.kind])} · ${esc(skillName(q.skill))}</span></div>${q.kind === 'w' ? `<p>${esc(q.q).replace(/\{([A-D])\|([^}]*)\}/g, (m, l, t) => `<u class="seg">${t}</u><span class="segl">${l}</span>`)}</p>` : `<p>${q.group ? `<span class="mute small">${esc(q.group.title)}: </span>` : ''}${esc(q.q)}</p>${q.opts ? `<p class="small">Jawabanmu: <b>${ch >= 0 ? LET[ch] + '. ' + esc(q.opts[ch]) : 'kosong'}</b>${ok ? '' : ` · Kunci: <b>${LET[q.a]}. ${esc(q.opts[q.a])}</b>`}</p>` : ''}`}${q.kind === 'w' ? `<p class="small">Jawabanmu: <b>${ch >= 0 ? LET[ch] : 'kosong'}</b> · Kunci: <b>${LET[q.a]}</b></p>` : ''}<p class="small mute">${esc(q.exp)}</p>${q.kind === 'la' || q.kind === 'lbc' ? `<details><summary class="small">Transkrip</summary><div class="script">${lines(q).map(l => `<p><b>${esc(l.s)}</b>${esc(l.t)}</p>`).join('')}</div></details>` : ''}</div>`; }).join('')}</div>
  <div><div class="card"><h3>Per skill</h3><div class="bars" style="margin-top:12px">${Object.entries(bySkill).sort((a, b) => a[1].c / a[1].n - b[1].c / b[1].n).map(([s, o]) => barRow(s, o.c, o.n)).join('')}</div></div>
  <div class="card"><h3>Langkah berikutnya</h3><p class="small">Salah ${n - c} soal sudah masuk bank kesalahan. Baca catatan skill dengan bar merah, lalu kerjakan ulang.</p><div class="row" style="margin-top:10px"><a class="btn pri" href="#hari-ini">Kembali ke hari ini</a><button class="btn" data-quick="mis">Bank kesalahan</button></div></div></div></div>`;
}
const barRow = (s, c, n) => { const p = pct(c, n); return `<div class="bar"><span>${esc(s)} ${esc(skillName(s))}</span><span class="tr"><i class="${p < 50 ? 'lo' : p >= 80 ? 'hi' : ''}" style="width:${p}%"></i></span><span class="v">${p}% · ${n}</span></div>`; };
function pageProgress() {
  const st = skillStats(), ss = secStats(), e = estimate();
  const mocks = S.attempts.filter(a => a.est);
  const days = Math.max(30, diffDays(S.settings.start, S.settings.exam) + 1);
  const heat = Array.from({ length: days }, (_, i) => { const d = addDays(S.settings.start, i), v = S.activity[d] || 0; return `<i class="${v >= 40 ? 'l3' : v >= 15 ? 'l2' : v ? 'l1' : ''} ${d === today() ? 't' : ''}" title="${esc(d)}: ${v} aktivitas"></i>`; }).join('');
  const groups = [['listening', 'Listening'], ['structure', 'Structure'], ['written', 'Written Expression'], ['reading', 'Reading']];
  view.innerHTML = `<section class="band"><h1>${e ? `Perkiraan skormu ${e.v}, target ${S.settings.target}` : 'Progres belajar'}</h1><div class="facts" style="margin-top:14px">${['L', 'S', 'R'].map(k => `<div class="fact"><b>${ss[k].seen ? pct(ss[k].right, ss[k].seen) + '%' : '–'}</b><span>${esc(SECN[k])} (${ss[k].seen} jawaban)</span></div>`).join('')}<div class="fact"><b>${S.attempts.length}</b><span>sesi latihan selesai</span></div></div></section>
  <div class="grid2"><div class="card"><h2>Skor simulasi</h2><p class="small mute">Garis merah = target. Kerjakan simulasi di hari 1, 14, 21, 25, 28.</p><div class="fig" id="fig"><svg id="chart"></svg></div></div>
  <div class="card"><h2>Aktivitas harian</h2><p class="small mute">Dari ${esc(fmtDate(S.settings.start))} sampai ujian. Makin pekat, makin banyak soal/kartu.</p><div class="heat" style="margin-top:12px">${heat}</div><p class="small" style="margin-top:12px">Beruntun: <b>${streak()} hari</b></p></div></div>
  <div class="card" style="margin-top:16px"><h2>Penguasaan per skill</h2><div class="grid3" style="margin-top:14px">${groups.map(([g, n]) => `<div><h3 style="margin-bottom:10px">${n}</h3><div class="bars">${Object.keys(SK).filter(s => skillSec(s) === g).map(s => st[s] ? barRow(s, st[s].right, st[s].seen) : `<div class="bar"><span>${esc(s)} ${esc(skillName(s))}</span><span class="tr"></span><span class="v mute">belum</span></div>`).join('')}</div></div>`).join('')}</div></div>
  <div class="card" style="margin-top:16px"><h2>Riwayat</h2><div class="scroll"><table><thead><tr><th>Tanggal</th><th>Sesi</th><th class="n">Benar</th><th class="n">Skor</th><th></th></tr></thead><tbody>${S.attempts.slice().reverse().slice(0, 40).map(a => { const c = a.items.reduce((s, x) => s + x[1], 0); return `<tr><td>${esc(a.date)}</td><td>${esc(a.title)}</td><td class="n">${c}/${a.items.length}</td><td class="n">${a.est || ''}</td><td class="n"><button class="btn sm ghost" data-res="${a.id}">Lihat</button></td></tr>`; }).join('') || '<tr><td colspan="5" class="mute">Belum ada.</td></tr>'}</tbody></table></div></div>`;
  const svg = $('#chart'), fig = $('#fig');
  const draw = () => {
    const W = fig.clientWidth, H = fig.clientHeight, m = { l: 40, r: 16, t: 16, b: 28 };
    const lo = 310, hi = 677, y = v => m.t + (H - m.t - m.b) * (1 - (v - lo) / (hi - lo));
    const x = i => m.l + (mocks.length < 2 ? (W - m.l - m.r) / 2 : i * (W - m.l - m.r) / (mocks.length - 1));
    let s = [350, 400, 450, 500, 550, 600, 650].map(v => `<line x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${m.l - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="var(--mute)">${v}</text>`).join('');
    s += `<line x1="${m.l}" x2="${W - m.r}" y1="${y(S.settings.target)}" y2="${y(S.settings.target)}" stroke="var(--brick)" stroke-width="2" stroke-dasharray="6 4"/>`;
    if (!mocks.length) s += `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="var(--mute)" font-size="14">Belum ada simulasi</text>`;
    else { s += `<polyline fill="none" stroke="var(--ink)" stroke-width="3" points="${mocks.map((a, i) => `${x(i)},${y(a.est)}`).join(' ')}"/>` + mocks.map((a, i) => `<circle cx="${x(i)}" cy="${y(a.est)}" r="6" fill="var(--ink)"/><text x="${x(i)}" y="${y(a.est) - 12}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)" style="paint-order:stroke;stroke:var(--panel);stroke-width:4px">${a.est}</text><text x="${x(i)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="var(--mute)">${esc(a.date.slice(5))}</text>`).join(''); }
    svg.innerHTML = s;
  };
  draw();
  const ro = new ResizeObserver(draw); ro.observe(fig);
}
function pageSettings() {
  const st = S.settings, vo = tts.voices;
  const opt = sel => `<option value="">Otomatis</option>` + vo.map(v => `<option ${v.name === sel ? 'selected' : ''}>${esc(v.name)}</option>`).join('');
  view.innerHTML = `<section class="band"><h1>Pengaturan</h1></section><div class="grid2"><div class="card"><h2>Target & jadwal</h2><div style="display:grid;gap:14px;margin-top:14px">
   <label class="f">Target skor TOEFL ITP<input type="number" id="st" min="310" max="677" value="${st.target}"></label>
   <label class="f">Tanggal mulai roadmap (hari 1)<input type="date" id="ss" value="${esc(st.start)}"></label>
   <label class="f">Tanggal ujian<input type="date" id="se" value="${esc(st.exam)}"></label>
   <label class="f">Kata baru per hari<input type="number" id="sn" min="3" max="40" value="${st.newWords}"></label>
   <button class="btn pri" id="ssave">Simpan</button></div></div>
  <div><div class="card"><h2>Suara Listening</h2><p class="small mute">Suara dibuat oleh browser (Text-to-Speech). Paling bagus di Microsoft Edge (suara Natural/Online) atau Chrome. ${vo.length ? vo.length + ' suara Inggris terdeteksi.' : 'Belum ada suara terdeteksi.'}</p><div style="display:grid;gap:14px;margin-top:12px">
   <label class="f">Suara pria (M)<select id="vm">${opt(st.voiceM)}</select></label>
   <label class="f">Suara wanita (W)<select id="vw">${opt(st.voiceW)}</select></label>
   <label class="f">Kecepatan bicara: <span id="rv">${st.rate}</span><input type="range" id="sr" min="0.7" max="1.2" step="0.02" value="${st.rate}"></label>
   <button class="btn" id="vtest">Tes suara</button></div></div>
  ${syncCard()}
  <div class="card"><h2>Cadangan data</h2><p class="small mute">Progres selalu tersimpan di browser ini, dan juga di akunmu kalau sinkron aktif. File cadangan berguna sebagai pengaman tambahan.</p><div class="row" style="margin-top:10px"><button class="btn" id="exp">Unduh cadangan</button><label class="btn">Pulihkan dari file<input type="file" id="imp" accept=".json" hidden></label><button class="btn ghost" id="rst">Reset semua progres</button></div></div></div></div>`;
  bindSyncCard();
  $('#ssave').onclick = () => { S._sat = Date.now(); st.target = Math.min(677, Math.max(310, +$('#st').value || 500)); st.start = $('#ss').value || st.start; st.exam = $('#se').value || st.exam; st.newWords = Math.max(3, +$('#sn').value || 10); save(); toast('Tersimpan'); };
  $('#vm').onchange = e => { st.voiceM = e.target.value; save(); };
  $('#vw').onchange = e => { st.voiceW = e.target.value; save(); };
  $('#sr').oninput = e => { st.rate = +e.target.value; $('#rv').textContent = st.rate; save(); };
  $('#vtest').onclick = () => speak([{ s: 'W', t: 'Have you finished the reading assignment for tomorrow?' }, { s: 'M', t: "Not yet. I've barely started it." }, { s: 'N', t: 'What does the man mean?' }]);
  $('#exp').onclick = () => { const b = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `toefl30-cadangan-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
  $('#imp').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { const d = JSON.parse(t); if (!d.settings) throw 0; S = Object.assign(blank(), d); S._reset = Date.now(); save(); toast('Data dipulihkan'); render(); }).catch(() => toast('File cadangan tidak valid')); };
  $('#rst').onclick = e => { const b = e.target; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Klik lagi untuk hapus semua'; return; } S = blank(); S._reset = Date.now(); save(); toast('Progres direset'); render(); };
}

/* ---------- langkah berikutnya ---------- */
function nextCard(day) {
  const t = dayTasks(day); if (!t.length) return '';
  const i = t.findIndex(x => !S.tasks[x.key]), tot = t.reduce((s, x) => s + x.min, 0);
  if (i < 0) return `<div class="next done"><span class="hand">hari ini tuntas!</span><h2>Semua langkah selesai</h2><p>Tanamanmu sudah disiram penuh hari ini. Kalau masih semangat, pakai Latihan cepat atau kerjakan ulang bank kesalahan.</p></div>`;
  const x = t[i];
  return `<div class="next"><p class="dayno">Langkah ${i + 1} dari ${t.length} · ±${x.min} menit</p><h2>${esc(x.label)}</h2><p class="small mute">${esc(x.sub)}</p><p>${esc(x.how)}</p><div class="row" style="margin-top:12px"><button class="btn pri" data-run="${esc(x.key)}" data-day="${day}">Kerjakan sekarang</button><button class="btn ghost" data-ck="${esc(x.key)}">Sudah, tandai selesai</button></div><p class="small mute" style="margin-top:10px">Total hari ini ±${tot} menit. Waktu sempit? Kerjakan minimal langkah kosakata dan satu latihan, tanaman tetap tersiram.</p></div>`;
}

/* ---------- tanaman ---------- */
const STAGES = [[0, 'Biji'], [0.5, 'Kecambah'], [2, 'Tunas'], [4, 'Tanaman muda'], [7, 'Daun lebat'], [11, 'Kuncup bunga'], [15, 'Berbunga'], [20, 'Mulai berbuah'], [25, 'Berbuah lebat']];
function plantState() {
  const pts = RM.reduce((s, d) => { const p = dayProgress(d.d); return s + (p.n ? p.d / p.n : 0); }, 0);
  let st = 0; STAGES.forEach((x, i) => { if (pts >= x[0]) st = i; });
  const act = Object.keys(S.activity).filter(k => S.activity[k] > 0).sort();
  const last = act.length ? act[act.length - 1] : S.settings.start;
  const idle = Math.max(0, diffDays(last, today()));
  const nx = STAGES[st + 1];
  return { pts, st, name: STAGES[st][1], health: idle >= 3 ? 2 : idle >= 2 ? 1 : 0, idle, wateredToday: !!S.activity[today()], next: nx ? { name: nx[1], need: nx[0] - pts, frac: (pts - STAGES[st][0]) / (nx[0] - STAGES[st][0]) } : null };
}
function plantSVG(p, cls = '') {
  const st = p.st, h = p.health, wilt = h === 2, thirsty = h === 1;
  const leafC = wilt ? '#c2ad72' : thirsty ? '#93bd70' : '#63b26f', leafD = wilt ? '#9c8650' : thirsty ? '#6f9e55' : '#3f8a50', stemC = wilt ? '#a08f58' : '#4f9a5c';
  const H = [0, 16, 32, 52, 74, 94, 108, 114, 118][st], bx = 100, by = 160;
  const bend = wilt ? 24 : thirsty ? 9 : 0, tx = bx + bend, ty = by - H + (wilt ? H * 0.16 : 0);
  const c1x = bx - bend * 0.2, c1y = by - H * 0.62;
  const at = t => [(1 - t) ** 2 * bx + 2 * (1 - t) * t * c1x + t * t * tx, (1 - t) ** 2 * by + 2 * (1 - t) * t * c1y + t * t * ty];
  let back = '', plant = '';
  back += `<ellipse cx="100" cy="214" rx="46" ry="5" fill="#6b1a3a" opacity=".08"/>`;
  const pot = `<path d="M62 166 h76 l-8 44 h-60 z" fill="#ec8fb0"/><path d="M100 166 h38 l-8 44 h-30 z" fill="#d9577f" opacity=".35"/><rect x="55" y="156" width="90" height="15" rx="6" fill="#d9577f"/><rect x="58" y="158" width="84" height="4" rx="2" fill="#fff" opacity=".35"/><path d="M72 176 l4 28" stroke="#fff" stroke-opacity=".4" stroke-width="5" stroke-linecap="round"/><ellipse cx="100" cy="158" rx="39" ry="4.5" fill="#7a4632"/>`;
  if (st === 0) {
    plant = `<ellipse cx="100" cy="154" rx="8" ry="5.5" fill="#a86b3c"/><path d="M95 152 q5 -4 10 0" stroke="#7a4a26" stroke-width="1.4" fill="none"/>`;
    return `<svg viewBox="0 0 200 220" class="${cls}" role="img" aria-label="Tanaman: ${p.name}">${back}${plant}${pot}</svg>`;
  }
  plant += `<path d="M${bx} ${by} Q${c1x} ${c1y} ${tx} ${ty}" stroke="${stemC}" stroke-width="${3 + st * 0.45}" fill="none" stroke-linecap="round"/>`;
  const leaf = (x, y, a, sc) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a}) scale(${sc})"><path d="M0 0 Q14 -11 30 0 Q14 11 0 0" fill="${leafC}"/><path d="M0 0 Q14 11 30 0" fill="${leafD}" opacity=".35"/><path d="M2 0 L26 0" stroke="${leafD}" stroke-width="1.2"/></g>`;
  if (st === 1) { plant += leaf(tx, ty, wilt ? 60 : -40, 0.55) + leaf(tx, ty, wilt ? 120 : -140, 0.55); }
  const n = [0, 0, 2, 4, 6, 6, 6, 6, 6][st];
  const sc = 0.62 + 0.07 * Math.min(st, 6);
  const fruitPts = [];
  for (let i = 0; i < n; i++) {
    const t = 0.3 + 0.55 * (i / Math.max(1, n - 1)), [x, y] = at(t), s = i % 2 ? -1 : 1;
    const a = wilt ? (s > 0 ? 58 : 122) : thirsty ? (s > 0 ? 8 : 172) : (s > 0 ? -28 : -152);
    plant += leaf(x, y, a, sc * (1.05 - t * 0.3));
    fruitPts.push([x + s * 17 * sc, y + 10]);
  }
  if (st >= 2 && st < 5) plant += leaf(tx, ty, wilt ? 80 : -70, 0.5) + leaf(tx, ty, wilt ? 100 : -110, 0.5);
  if (st === 5) plant += `<ellipse cx="${tx}" cy="${ty - 6}" rx="7" ry="10" fill="${leafD}"/><ellipse cx="${tx}" cy="${ty - 12}" rx="5" ry="6" fill="${wilt ? '#d4b4bf' : '#f48fb1'}"/>`;
  const flower = (x, y, r) => { const pc = wilt ? '#dcc0ca' : '#f48fb1', pc2 = wilt ? '#cfaab6' : '#ef6f9b'; let f = ''; for (let k = 0; k < 5; k++) { const an = k * 72 * Math.PI / 180 - Math.PI / 2; f += `<circle cx="${(x + Math.cos(an) * r).toFixed(1)}" cy="${(y + Math.sin(an) * r).toFixed(1)}" r="${r * 0.95}" fill="${k % 2 ? pc2 : pc}"/>`; } return f + `<circle cx="${x}" cy="${y}" r="${r * 0.7}" fill="${wilt ? '#c9b36a' : '#f7c948'}"/><circle cx="${x - r * 0.2}" cy="${y - r * 0.2}" r="${r * 0.22}" fill="#fff" opacity=".6"/>`; };
  if (st >= 6) plant += flower(tx, ty - 8 + (wilt ? 6 : 0), 9);
  if (st >= 8 && fruitPts[4]) plant += flower(fruitPts[4][0], fruitPts[4][1] - 16, 6);
  const fruits = st === 7 ? [1, 2] : st >= 8 ? [0, 1, 2, 3, 5] : [];
  fruits.forEach(j => { const q = fruitPts[j]; if (!q) return; plant += `<path d="M${(q[0]).toFixed(1)} ${(q[1] - 8).toFixed(1)} v4" stroke="${leafD}" stroke-width="1.5"/><circle cx="${q[0].toFixed(1)}" cy="${(q[1]).toFixed(1)}" r="7" fill="${wilt ? '#b98290' : '#e0496b'}"/><circle cx="${(q[0] - 2.5).toFixed(1)}" cy="${(q[1] - 2.5).toFixed(1)}" r="2" fill="#fff" opacity=".7"/>`; });
  let extra = '';
  if (wilt) extra += `<g transform="translate(132 150) rotate(14) scale(.5)"><path d="M0 0 Q14 -11 30 0 Q14 11 0 0" fill="#b99a5e"/></g>`;
  if (!wilt && !thirsty && p.wateredToday) extra += `<path d="M150 70 q6 9 0 13 q-6 -4 0 -13z" fill="#7cc6e8"/><path d="M44 96 q5 7 0 10 q-5 -3 0 -10z" fill="#7cc6e8"/>`;
  if (!wilt && !thirsty && st >= 6) extra += `<path d="M160 40 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z" fill="#f7c948"/><path d="M38 60 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5z" fill="#f7c948"/>`;
  return `<svg viewBox="0 0 200 220" class="${cls}" role="img" aria-label="Tanaman: ${p.name}">${back}<g class="${wilt ? '' : 'sway'}">${plant}</g>${pot}${extra}</svg>`;
}
function plantCard() {
  const p = plantState();
  const msg = p.health === 2 ? `Tanamanmu layu karena ${p.idle} hari tidak belajar. Selesaikan satu langkah hari ini untuk menyiramnya, ia akan segar lagi.`
    : p.health === 1 ? 'Tanamanmu mulai haus: kemarin tidak ada latihan. Siram hari ini supaya besok tidak layu.'
    : p.wateredToday ? 'Segar! Sudah disiram hari ini. Setiap hari yang tuntas membuatnya tumbuh.'
    : 'Segar. Selesaikan langkah hari ini untuk menyiram dan menumbuhkannya.';
  const need = p.next ? String(Math.ceil(p.next.need * 10) / 10).replace('.', ',') : '';
  return `<div class="plant ${p.health === 2 ? 'wilt' : p.health === 1 ? 'thirsty' : ''}"><div class="pfig">${plantSVG(p)}</div><div><p class="dayno">Tanamanmu · tahap ${p.st + 1} dari ${STAGES.length}</p><h2>${esc(p.name)}</h2><p class="small">${esc(msg)}</p>${p.next ? `<div class="pbar"><i style="width:${Math.round(p.next.frac * 100)}%"></i></div><p class="small mute">${need} hari tuntas lagi menuju <b>${esc(p.next.name)}</b></p>` : '<p class="small mute">Sudah berbuah lebat. Rawat sampai hari ujian!</p>'}</div></div>`;
}

/* ---------- panduan ---------- */
function welcome() {
  S.guideSeen = true; save();
  modal(`<span class="hand">selamat datang!</span><h2>Begini cara pakainya</h2>
  <ol class="steps"><li><b>Atur target & tanggal ujian</b> di Pengaturan. Hari 1 roadmap dimulai hari ini.</li><li><b>Setiap hari buka Hari ini</b>, lalu ikuti kartu <i>Langkah berikutnya</i> dari atas ke bawah sampai semua tercentang.</li><li><b>Rawat tanamanmu.</b> Setiap langkah selesai menyiramnya, setiap hari tuntas membuatnya tumbuh sampai berbunga dan berbuah. Tiga hari tanpa latihan, ia layu.</li></ol>
  <div class="row" style="margin-top:16px"><a class="btn pri" href="#pengaturan" data-close>Atur target dulu</a><a class="btn" href="#panduan" data-close>Baca panduan lengkap</a><button class="btn ghost" data-close>Langsung mulai</button></div>`);
}
function pageGuide() {
  const stages = STAGES.map((s, i) => `<figure><div class="pfig sm">${plantSVG({ st: i, health: 0, name: s[1], wateredToday: false })}</div><figcaption><b>${esc(s[1])}</b><span>${s[0] ? String(s[0]).replace('.', ',') + ' hari tuntas' : 'awal'}</span></figcaption></figure>`).join('');
  const order = [['Kosakata', '10 menit', 'Pemanasan dengan kartu kata: tebak arti dulu, baru buka.'], ['Materi', '15 menit', 'Baca catatan skill hari ini, salin 1 pola ke buku.'], ['Video', '20 menit', 'Tonton 1 video, pause dan coba soal contohnya.'], ['Latihan', '20–40 menit', 'Kerjakan drill mode latihan, baca semua pembahasan.'], ['Bank kesalahan', '10 menit', 'Ulangi soal yang salah (muncul di hari review).']];
  view.innerHTML = `<section class="band"><h1>Panduan belajar</h1><span class="hand">ikuti urutannya, sisanya biar aplikasi yang atur</span><p class="goal">Kamu tidak perlu memikirkan harus belajar apa. Setiap hari cukup buka halaman Hari ini dan ikuti kartu Langkah berikutnya.</p></section>
  <div class="grid2"><div class="card"><h2>Urutan setiap hari</h2><ol class="steps big">${order.map(o => `<li><b>${o[0]}</b> <span class="chip">${o[1]}</span><br><span class="mute">${o[2]}</span></li>`).join('')}</ol><p class="small mute">Di hari tes (hari 1, 14, 21, 25, 28) urutannya: kosakata, lalu simulasi. Total ±1,5–2 jam per hari.</p></div>
  <div><div class="card"><h3>Versi minimum (hari berat)</h3><p>Kalau hanya punya 20 menit: kerjakan <b>kosakata</b> dan <b>satu latihan</b>. Tanaman tetap tersiram dan tidak layu. Sisanya kejar di hari berikutnya.</p></div>
  <div class="card"><h3>Kalau tertinggal</h3><p>Roadmap mengikuti tanggal. Kalau kemarin terlewat, kerjakan dulu tugas hari ini, lalu buka hari yang terlewat di Roadmap dan kerjakan latihannya saja. Jangan mengulang dari awal.</p></div>
  <div class="card"><h3>Empat minggu</h3><p><b>Minggu 1</b> pola Structure dasar dan Listening Part A. <b>Minggu 2</b> Written Expression dan percakapan panjang. <b>Minggu 3</b> 8 tipe soal Reading. <b>Minggu 4</b> simulasi penuh dan titik lemah.</p></div></div></div>
  <div class="card" style="margin-top:16px"><h2>Tanamanmu</h2><p class="goal">Tanaman tumbuh dari setiap hari yang tuntas (hari setengah selesai dihitung setengah). Dua hari tanpa latihan ia mulai haus, tiga hari layu. Begitu kamu belajar lagi, ia segar kembali.</p><div class="stages">${stages}</div>
  <div class="stages" style="margin-top:6px">${[0, 1, 2].map(hh => `<figure><div class="pfig sm">${plantSVG({ st: 6, health: hh, name: '', wateredToday: true })}</div><figcaption><b>${['Segar', 'Haus', 'Layu'][hh]}</b><span>${['belajar hari ini/kemarin', '2 hari tanpa latihan', '3+ hari tanpa latihan'][hh]}</span></figcaption></figure>`).join('')}</div></div>
  <div class="card" style="margin-top:16px"><h3>Tips kecil</h3><ul><li>Pakai Microsoft Edge dan headset supaya suara Listening paling jelas.</li><li>Dalam mode latihan audio boleh diulang; di mode tes dan simulasi hanya sekali, seperti ujian.</li><li>Unduh cadangan di Pengaturan seminggu sekali.</li><li>Tombol keyboard saat latihan: 1–4 atau A–D untuk menjawab, Enter untuk lanjut.</li></ul><button class="btn" id="rewel">Tampilkan sambutan lagi</button></div>`;
  $('#rewel').onclick = welcome;
}

/* ---------- sinkron laptop & HP (Firebase, login Google) ---------- */
// Progres disimpan di dokumen users/{uid}. Data lokal dan online digabung (tidak saling menimpa),
// jadi latihan yang dikerjakan offline di satu perangkat tidak hilang.
const FB = window.FIREBASE_CONFIG, FBV = '10.12.2';
let DEV = ''; try { DEV = localStorage.getItem('toefl30.dev') || Math.random().toString(36).slice(2); localStorage.setItem('toefl30.dev', DEV); } catch (e) { DEV = 'x'; }
const sync = { user: null, ref: null, on: false, timer: 0, status: FB && FB.apiKey ? 'Belum masuk' : 'Belum diaktifkan', unsub: null, ready: false };
function mergeState(a, b) {
  if (!b || !b.settings) return a; if (!a || !a.settings) return b;
  const ra = a._reset || 0, rb = b._reset || 0;
  if (rb > ra) return Object.assign(blank(), b);
  if (ra > rb) return a;
  const o = blank(), newer = (b._sat || 0) > (a._sat || 0) ? b : a;
  o.settings = Object.assign({}, a.settings, b.settings, newer.settings);
  o._sat = Math.max(a._sat || 0, b._sat || 0); o._reset = ra;
  o.guideSeen = !!(a.guideSeen || b.guideSeen);
  for (const k of new Set([...Object.keys(a.tasks || {}), ...Object.keys(b.tasks || {})])) o.tasks[k] = !!((a.tasks || {})[k] || (b.tasks || {})[k]);
  for (const k of new Set([...Object.keys(a.activity || {}), ...Object.keys(b.activity || {})])) o.activity[k] = Math.max((a.activity || {})[k] || 0, (b.activity || {})[k] || 0);
  const m = new Map(); [...(a.attempts || []), ...(b.attempts || [])].forEach(x => m.set(x.id, x)); o.attempts = [...m.values()].sort((x, y) => x.id - y.id);
  for (const k of new Set([...Object.keys(a.items || {}), ...Object.keys(b.items || {})])) { const x = (a.items || {})[k], y = (b.items || {})[k]; o.items[k] = !x ? y : !y ? x : (y.seen > x.seen || (y.seen === x.seen && (y.t || 0) > (x.t || 0))) ? y : x; }
  for (const k of new Set([...Object.keys(a.vocab || {}), ...Object.keys(b.vocab || {})])) { const x = (a.vocab || {})[k], y = (b.vocab || {})[k]; o.vocab[k] = !x ? y : !y ? x : ((y.t || 0) > (x.t || 0) || ((y.t || 0) === (x.t || 0) && y.box > x.box)) ? y : x; }
  return o;
}
function syncBadge() {
  const b = $('.saved'); if (!b) return;
  const on = sync.user && sync.on, err = /gagal|terputus|belum terkirim/i.test(sync.status);
  b.innerHTML = `<i class="${on ? (err ? 'warn' : 'on') : ''}"></i>${on ? (err ? 'Sinkron tertunda' : 'Tersinkron') : 'Tersimpan di perangkat ini'}`;
  b.title = sync.status;
  const s = $('#syncSt'); if (s) s.textContent = sync.status;
}
function setSync(t) { sync.status = t; syncBadge(); }
function loadScript(src) { return new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
async function initSync() {
  syncBadge();
  if (!FB || !FB.apiKey) return;
  try {
    for (const m of ['app', 'auth', 'firestore']) await loadScript(`https://www.gstatic.com/firebasejs/${FBV}/firebase-${m}-compat.js`);
    firebase.initializeApp(FB);
    sync.ready = true;
    firebase.auth().getRedirectResult().catch(e => setSync('Gagal masuk: ' + e.code));
    firebase.auth().onAuthStateChanged(u => {
      sync.user = u;
      if (u) startSync(); else { if (sync.unsub) sync.unsub(); sync.on = false; sync.ref = null; setSync('Belum masuk'); }
      if (location.hash === '#pengaturan') render();
    });
  } catch (e) { setSync('Sinkron tidak bisa dimuat (sedang offline?). Progres tetap tersimpan di perangkat ini.'); }
}
async function startSync() {
  sync.ref = firebase.firestore().collection('users').doc(sync.user.uid);
  setSync('Menyinkronkan…');
  try {
    const snap = await sync.ref.get();
    if (snap.exists) { S = mergeState(S, JSON.parse(snap.data().data || '{}')); localSave(); }
    sync.on = true;
    await pushNow();
    if (location.hash !== '#kuis') render();
    if (sync.unsub) sync.unsub();
    sync.unsub = sync.ref.onSnapshot(sn => {
      if (!sn.exists || sn.metadata.hasPendingWrites) return;
      const d = sn.data(); if (d.dev === DEV) return;
      S = mergeState(S, JSON.parse(d.data || '{}')); localSave();
      setSync('Tersinkron ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }));
      if (!['#kuis', '#pengaturan', '#kosakata'].includes(location.hash)) render();
    }, e => setSync('Sinkron terputus: ' + e.code));
  } catch (e) { setSync('Gagal sinkron: ' + (e.code || e.message)); }
}
function pushNow() {
  if (!sync.ref || !sync.on) return Promise.resolve();
  clearTimeout(sync.timer);
  setSync('Mengirim…');
  return sync.ref.set({ data: JSON.stringify(S), at: Date.now(), dev: DEV })
    .then(() => setSync('Tersinkron ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })))
    .catch(e => setSync('Belum terkirim (' + (e.code || 'offline') + '). Akan dicoba lagi saat menyimpan berikutnya.'));
}
window.__toeflSync = () => { if (!sync.on) return; clearTimeout(sync.timer); sync.timer = setTimeout(pushNow, 2500); };
function signIn() {
  if (!sync.ready) return toast('Sinkron belum siap. Periksa koneksi internet.');
  const p = new firebase.auth.GoogleAuthProvider();
  firebase.auth().signInWithPopup(p).catch(e => {
    if (['auth/popup-blocked', 'auth/operation-not-supported-in-this-environment', 'auth/cancelled-popup-request', 'auth/web-storage-unsupported'].includes(e.code)) firebase.auth().signInWithRedirect(p);
    else if (e.code !== 'auth/popup-closed-by-user') setSync('Gagal masuk: ' + e.code);
  });
}
function syncCard() {
  if (!FB || !FB.apiKey) return `<div class="card"><h2>Sinkron laptop & HP</h2><p class="small mute">Belum diaktifkan. Setelah proyek Firebase dibuat dan konfigurasinya dipasang, di sini akan muncul tombol Masuk dengan Google.</p></div>`;
  return `<div class="card"><h2>Sinkron laptop & HP</h2>${sync.user ? `<p>Masuk sebagai <b>${esc(sync.user.email || sync.user.displayName || 'akun Google')}</b>. Progres otomatis sama di semua perangkat yang masuk dengan akun ini.</p>` : `<p class="small">Masuk dengan akun Google yang sama di laptop dan HP. Progres di kedua perangkat akan digabung, tidak ada yang hilang.</p>`}
  <p class="small mute">Status: <span id="syncSt">${esc(sync.status)}</span></p><div class="row" style="margin-top:10px">${sync.user ? `<button class="btn pri" id="snow">Sinkronkan sekarang</button><button class="btn ghost" id="sout">Keluar</button>` : `<button class="btn pri" id="sin">Masuk dengan Google</button>`}</div></div>`;
}
function bindSyncCard() {
  const a = $('#sin'); if (a) a.onclick = signIn;
  const b = $('#snow'); if (b) b.onclick = () => (sync.on ? pushNow() : startSync());
  const c = $('#sout'); if (c) c.onclick = () => firebase.auth().signOut();
}

/* ---------- event global ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('button,[data-tab]'); if (!t) return;
  const d = t.dataset;
  if (d.ck) { if (S.tasks[d.ck]) S.tasks[d.ck] = false; else doneTask(d.ck); save(); render(); }
  else if (d.run) runTask(+d.day, d.run);
  else if (d.quick) { const q = d.quick; if (q === 'mis') startMistakes(); else startDrill({ sec: q, skills: null, n: q === 'r' ? 1 : 10 }); }
  else if (d.prac) { const s = d.prac; startDrill(s[0] === 'R' ? { sec: 'mix', skills: [s], n: 8 } : { sec: kindsOfSkill(s)[0], skills: kindsOfSkill(s)[0] === 'lbc' ? null : [s], n: kindsOfSkill(s)[0] === 'lbc' ? 2 : 8 }); }
  else if (d.done) { doneTask(d.done); save(); closeModal(); render(); }
  else if (d.tab) { learnTab = d.tab; render(); }
  else if (d.res) { resultId = +d.res; location.hash = '#hasil'; }
});
document.addEventListener('keydown', e => {
  if (location.hash !== '#kuis' || !ses || e.target.matches('input,select,textarea')) return;
  const k = e.key.toUpperCase(), i = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : LET.indexOf(k);
  if (i >= 0 && k.length === 1 && ses.parts[ses.pi].start) answer(i);
  else if (e.key === 'Enter' && $('#next') && !$('#next').disabled) next();
});
document.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
if (ses && !location.hash) location.hash = '#kuis';
render();
if (!S.guideSeen) welcome();
initSync();
}
