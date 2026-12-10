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
// found: progres Fondasi per pelajaran · fmiss: soal Fondasi yang pernah salah · words: kata yang kamu tambahkan sendiri
// books: rak buku (file-nya disimpan di perangkat, bukan di akun) · read: menit membaca per tanggal
const blank = () => ({ settings: { target: 500, start: today(), exam: addDays(today(), 30), rate: 0.92, newWords: 10, voiceM: '', voiceW: '', fFrom: 0 }, attempts: [], items: {}, tasks: {}, vocab: {}, activity: {}, found: {}, fmiss: {}, words: {}, books: {}, read: {} });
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
  // Fondasi & membaca ditambahkan mulai hari fitur ini dipakai, supaya hari lama yang sudah tuntas tidak berubah jadi setengah
  if (day >= (S.settings.fFrom || 1) && D.vocab) {
    if (D.mock !== 'full') { const nx = fNext(); t.push({ key: k('fondasi'), type: 'fondasi', label: 'Fondasi grammar', sub: nx ? `Pelajaran ${fNo(nx)}: ${nx.title}` : 'Semua pelajaran selesai: ulang soal yang salah' }); }
    t.push({ key: k('baca'), type: 'baca', label: 'Membaca santai', sub: '10–15 menit buku level rendah, simpan kata baru' });
  }
  if (D.strategy) t.push({ key: k('strategy'), type: 'strategy', label: 'Strategi ujian & checklist hari H', sub: 'Baca sekali, tutup buku, istirahat' });
  t.sort((a, b) => ORDER[a.type] - ORDER[b.type]);
  t.forEach(x => { x.how = HOW[x.type]; x.min = taskMin(x); });
  return t;
}
function doneTask(k) { if (!S.tasks[k]) { S.tasks[k] = true; touch(1); toast('Langkah selesai. Tanamanmu disiram!'); } }
const HOW = {
  vocab: 'Pemanasan otak. Setiap kartu adalah soal: coba ingat jawabannya dulu sebelum membuka pilihan. Kata yang salah diulang sampai benar.',
  learn: 'Baca catatan skill pelan-pelan. Salin satu pola atau rumus terpenting ke buku catatanmu sendiri.',
  learnall: 'Baca ulang ringkasan semua skill. Tandai skill yang masih terasa asing untuk diulang besok pagi.',
  video: 'Tonton satu video saja (boleh kecepatan 1.25x). Pause setiap ada contoh soal dan coba jawab sendiri dulu.',
  drill: 'Pakai mode latihan. Baca pembahasan setiap soal, termasuk yang benar, supaya polanya menempel.',
  mock: 'Siapkan headset, HP mode senyap, dan satu kali duduk tanpa jeda, seperti ujian sungguhan.',
  review: 'Kerjakan ulang soal yang pernah salah. Sebelum menjawab, ingat dulu kenapa dulu kamu salah.',
  strategy: 'Baca strategi sekali, siapkan perlengkapan ujian, lalu istirahat. Jangan belajar materi baru.',
  fondasi: 'Satu pelajaran grammar dasar: baca slide, kerjakan pilihan ganda dan esai, lalu lihat polanya di percakapan atau cerita. Tulis jawaban esai sendiri, jangan langsung lihat kunci.',
  baca: 'Buka buku di menu Baca, baca santai 10–15 menit. Ketuk hanya kata yang benar-benar menghalangi pemahaman, simpan 5–8 kata. Selesai otomatis setelah 10 menit.'
};
const ORDER = { vocab: 0, fondasi: 1, learnall: 2, learn: 2, video: 3, mock: 4, drill: 5, review: 6, baca: 7, strategy: 8 };
function taskMin(x) {
  if (x.type === 'drill') { const n = x.spec.n; return Math.max(10, Math.round(x.spec.sec === 'r' ? n * 13 : x.spec.sec === 'lbc' ? n * 6 : n * 1.3)); }
  return { vocab: 10, fondasi: 25, baca: 15, learn: 15, learnall: 30, video: 20, mock: x.mock === 'full' ? 120 : 40, review: 10, strategy: 10 }[x.type] || 10;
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
  else if (t.type === 'fondasi') { const nx = fNext(); if (nx) startLesson(nx.id, key); else { const m = fMiss(); startFReview(m.length ? shuffle(m).slice(0, 15) : fRandomKeys(10), 'Ulangan Fondasi', key); } }
  else if (t.type === 'baca') { const b = bookList()[0]; location.hash = b ? '#baca-' + b : '#baca'; }
}
function notesModal(skills, key) {
  modal(`<h2>Materi hari ini</h2><p class="mute">Buka materi lengkap tiap skill: penjelasan pelan-pelan dalam bahasa Indonesia, ciri untuk mengenali, contoh kalimat, langkah menjawab, jebakan, dan contoh soal yang dibahas langkah demi langkah.</p>` + skills.map(s => `<div class="rev"><div class="h"><span class="chip red">${esc(s)}</span><h3>${esc(skillName(s))}</h3></div><p class="small mute">${esc(lgLine(s))}</p><div class="row" style="margin-top:8px"><a class="btn pri" href="#skill-${esc(s)}" data-close="1">Buka materi lengkap</a><button class="btn sm" data-prac="${esc(s)}">Latihan skill ini</button></div><details style="margin-top:10px"><summary class="small">Ringkasan singkat</summary><p class="sum small" style="white-space:pre-line">${esc((SK[s] && SK[s].summary) || '')}</p></details></div>`).join(''));
  if (key) { doneTask(key); save(); render(); }
}
function videoModal(skills, key) {
  modal(`<h2>Video materi</h2><p class="mute">Pilih 1–2 video. Tonton dengan kecepatan 1.25× bila penjelasannya lambat, lalu catat 3 poin penting.</p>${vidList(videosFor(skills))}${key ? `<div class="row" style="margin-top:16px"><button class="btn pri" data-done="${esc(key)}">Sudah ditonton</button></div>` : ''}`);
}
function strategyModal() { modal(`<h2>Strategi ujian TOEFL ITP</h2>` + (T.strategy || []).map(([h, p]) => `<div class="rev"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')); }
function vidList(v) {
  if (!v.length) return '<p class="mute small">Belum ada video untuk skill ini.</p>';
  return `<ul class="vids">${v.map(x => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener"><span class="pl">${x.kind === 'playlist' ? 'PL' : x.kind === 'search' ? 'Cari' : '▶'}</span><span><b>${esc(x.title)}</b><small>${esc(x.channel || 'YouTube')} · ${x.lang === 'id' ? 'Bahasa Indonesia' : 'English'}${x.note ? ' · ' + esc(x.note) : ''}</small>${vidLg(x) ? `<small class="vlg">${esc(vidLg(x))}</small>` : ''}</span></a></li>`).join('')}</ul>`;
}

/* ---------- materi lengkap per skill (bahasa Indonesia) + lompat ke buku Longman ---------- */
// Isi: data/materi-*.js. Peta skill & halaman Longman: data/longman.js (buku tidak disalin; dibuka dari PDF milik sendiri di menu Baca).
const MT = T.materi || {}, LGM = T.longman || { off: 26, l: {}, sw: {}, r: {}, vid: {} };
const LGSN = { l: 'Listening', sw: 'Structure', r: 'Reading' };
const lgSec = s => String(s)[0] === 'L' ? 'l' : String(s)[0] === 'R' ? 'r' : 'sw';
const lgSecOfVid = v => v.section === 'listening' ? 'l' : v.section === 'reading' ? 'r' : 'sw';
function lgLine(s) {
  const ns = (MT[s] && MT[s].lg) || []; if (!ns.length) return '';
  const sec = lgSec(s), pg = ns.map(n => (LGM[sec][n] || [])[0]).filter(Boolean);
  return `Di buku Longman: ${LGSN[sec]} Skill ${ns.join(', ')} (hal. ${Math.min(...pg)}${pg.length > 1 ? '–' + Math.max(...pg) : ''})`;
}
function vidLg(v) {
  const m = LGM.vid && LGM.vid[v.id]; if (m == null) return '';
  const [n, said] = Array.isArray(m) ? m : [m, 'Skill ' + m], sec = lgSecOfVid(v), e = LGM[sec][n];
  if (!e) return '';
  const owner = Object.keys(MT).filter(k => lgSec(k) === sec && (MT[k].lg || []).includes(n));
  const app = owner.length ? `, bagian dari ${owner.join('/')} di aplikasi` : '';
  return said === 'Skill ' + n ? `Di video ini disebut Skill ${n} Longman (${LGSN[sec]}, hal. ${e[0]})${app}.` : `Video ini memakai penomoran buku lain: "${said}" di video = Longman ${LGSN[sec]} Skill ${n} (hal. ${e[0]})${app}.`;
}
const longmanBook = () => bookList().find(id => S.books[id].kind === 'pdf' && /longman/i.test(S.books[id].title));
let lgBack = null;
function openLongman(sec, n) {
  const e = LGM[sec] && LGM[sec][n]; if (!e) return;
  const id = longmanBook();
  if (!id) return modal(`<h2>Buka buku Longman</h2><p><b>${LGSN[sec]} Skill ${n}: ${esc(e[1])}</b> ada di <b>halaman ${e[0]}</b> buku (halaman ${e[0] + LGM.off} di file PDF).</p><p>Supaya tombol ini langsung membuka halamannya, tambahkan file PDF Longman sekali saja lewat menu <b>Baca</b> → <i>Pilih file PDF / TXT</i>. File tetap di perangkatmu, tidak diunggah. Aplikasi mengenalinya dari judul yang mengandung kata "Longman".</p><div class="row" style="margin-top:14px"><a class="btn pri" href="#baca" data-close="1">Ke menu Baca</a></div>`);
  const b = S.books[id]; b.page = Math.min(b.pages, e[0] + (b.lgOff != null ? b.lgOff : LGM.off)); b.t = Date.now(); save();
  lgBack = location.hash.startsWith('#skill-') ? location.hash : null; closeModal();
  if (rd && rd.id === id) rd.drawn = 0;
  location.hash = '#baca-' + id;
}
// teks Indonesia: **x** disorot, *x* = bahasa Inggris (bisa diketuk). Teks Inggris penuh: mtEn.
function mtFmt(t, allEn) {
  let bo = false, it = false, out = '';
  for (const tok of String(t ?? '').split(/(\*\*|\*)/)) {
    if (tok === '**') { bo = !bo; out += bo ? '<mark>' : '</mark>'; }
    else if (tok === '*') { it = !it; out += it ? '<i>' : '</i>'; }
    else out += allEn || it ? wrapWords(tok) : esc(tok);
  }
  return out + (it ? '</i>' : '') + (bo ? '</mark>' : '');
}
const mtId = t => mtFmt(t, false), mtEn = t => mtFmt(t, true);
const wSeg = t => esc(t).replace(/\{([A-D])\|([^}]*)\}/g, (m, l, x) => `<u class="seg">${x}</u><span class="segl">${l}</span>`);
const MT_ORDER = () => Object.keys(SK).filter(k => MT[k]);
let ms = null; // status halaman materi: { s, p: slide aktif, q: {soalIdx: {pick, step}} }
let mtMode = 'slide';
try { mtMode = localStorage.getItem('toefl30.mtmode') || 'slide'; } catch (e) { }
const MT_SEC = {
  pelan: ['📖', 'Penjelasan pelan-pelan', 'Penjelasan'], istilah: ['🔤', 'Istilah yang perlu kamu tahu', 'Istilah'],
  ciri: ['🔍', 'Rumus & ciri untuk mengenali', 'Ciri'], contoh: ['💬', 'Contoh kalimat & pembahasan', 'Contoh'],
  langkah: ['🪜', 'Langkah menjawab (tepat & cepat)', 'Langkah'], jebakan: ['⚠️', 'Jebakan yang perlu diwaspadai', 'Jebakan'],
  soal: ['✏️', 'Contoh soal dibahas', 'Contoh soal'], video: ['▶️', 'Video tambahan & latihan', 'Video']
};
const dly = i => `style="animation-delay:${Math.min(i, 8) * 90}ms"`;
function mtSlides(s) {
  const m = MT[s], kind = s[0], out = [];
  if (m) {
    const pl = m.pelan || [], per = 2, np = Math.ceil(pl.length / per);
    for (let k = 0; k < np; k++) out.push({ id: 'pelan', sub: np > 1 ? `${k + 1}/${np}` : '', body: pl.slice(k * per, k * per + per).map((p, i) => `<p class="mtp anim" ${dly(i)}>${mtId(p)}</p>`).join('') + (k === 0 ? '' : '') });
    if (m.istilah && m.istilah.length) out.push({ id: 'istilah', body: `<p class="small mute">Tebak dulu artinya, lalu ketuk kartu untuk membalik.</p><div class="flips">${m.istilah.map(([a, b], i) => `<button class="flip anim" ${dly(i)} data-flip="1"><span class="fr">${esc(a)}</span><span class="bk">${mtId(b)}</span><small>ketuk untuk membalik</small></button>`).join('')}</div><button class="btn sm ghost" data-flipall="1" style="margin-top:10px">Buka semua kartu</button>` });
    out.push({ id: 'ciri', h: kind === 'L' ? 'Tanda yang perlu didengar' : kind === 'R' ? 'Cara mengenali soalnya' : null, body: `<div class="ciris">${(m.ciri || []).map((c, i) => `<div class="cr anim" ${dly(i)}><span class="crn">${i + 1}</span><div>${mtId(c)}</div></div>`).join('')}</div>` });
    out.push({ id: 'contoh', body: `<p class="small mute">Baca kalimatnya, coba pahami sendiri, lalu buka arti dan pembahasannya.</p><div class="mex">${(m.contoh || []).map(([en, id, b], i) => `<div class="mexi anim" ${dly(i)}><div class="row between" style="flex-wrap:nowrap;align-items:start"><p class="en" data-tap>${mtEn(en)}</p><button class="btn sm ghost" data-mspk="${i}" title="Dengarkan">▶</button></div><button class="lnk" data-rv="1">Lihat arti & pembahasan ▾</button><div class="rv"><p class="small mute">${esc(plain(id))}</p><p class="small bh">💡 ${mtId(b)}</p></div></div>`).join('')}</div>` });
    out.push({ id: 'langkah', body: `<ol class="stepper">${(m.langkah || []).map((c, i) => `<li class="anim" ${dly(i)}><span class="sn">${i + 1}</span><div>${mtId(c)}</div></li>`).join('')}</ol>` });
    out.push({ id: 'jebakan', body: `<div class="jbk">${(m.jebakan || []).map(([h, b], i) => `<div class="jb anim" ${dly(i)}><b>⚠ ${mtId(h)}</b><p>${mtId(b)}</p></div>`).join('')}</div>` });
    (m.soal || []).forEach((q, i) => out.push({ id: 'soal', sub: `${i + 1}/${m.soal.length}`, body: (i === 0 ? `<p class="small mute">Coba jawab dulu, lalu buka pembahasannya satu langkah demi satu langkah.</p>` : '') + msHTML(s, q, i) }));
  }
  const oi = MT_ORDER().indexOf(s), ord = MT_ORDER();
  out.push({ id: 'video', body: `<p class="small mute">Tonton setelah membaca materi di atas, supaya penjelasan berbahasa Inggris di video lebih mudah diikuti. Nomor skill di judul video mengikuti buku Longman, bukan nomor di aplikasi ini.</p>${vidList(videosFor([s]).slice(0, 4))}<div class="finish anim"><b>🎉 Materi ${esc(s)} selesai dibaca!</b><p class="small">Sekarang kerjakan latihan. Soal yang salah otomatis masuk bank kesalahan untuk diulang.</p><div class="row" style="margin-top:10px"><button class="btn pri" data-prac="${esc(s)}">Latihan skill ini (8 soal)</button>${oi >= 0 && oi < ord.length - 1 ? `<a class="btn ghost" href="#skill-${ord[oi + 1]}">Materi berikutnya: ${ord[oi + 1]} ›</a>` : ''}</div></div>` });
  return out;
}
function slideHead(sl) { const d = MT_SEC[sl.id]; return `<h2 class="mth"><span class="mti">${d[0]}</span>${esc(sl.h || d[1])}${sl.sub ? ` <span class="chip">${sl.sub}</span>` : ''}</h2>`; }
function pageSkill(s) {
  const m = MT[s];
  if (!SK[s]) { location.hash = '#materi'; return; }
  if (!ms || ms.s !== s) ms = { s, q: {}, p: 0 };
  const sec = lgSec(s), src = `Materi ${s}: ${skillName(s)}`, slides = mtSlides(s);
  ms.p = Math.max(0, Math.min(slides.length - 1, ms.p));
  const lgBtns = m ? (m.lg || []).map(n => { const e = LGM[sec][n] || ['?', '']; return `<button class="lgb" data-lgo="${sec}:${n}"><b>Skill ${n}</b><span>${esc(e[1])}</span><small>hal. ${e[0]} · buka di PDF</small></button>`; }).join('') : '';
  const ids = [...new Set(slides.map(x => x.id))];
  let body;
  if (!m) body = `<div class="card"><p>Materi lengkap untuk skill ini sedang disiapkan. Sementara itu, baca ringkasannya:</p><p class="sum" style="white-space:pre-line">${esc(SK[s].summary || '')}</p></div>` + slides.map(sl => `<section class="card mt">${slideHead(sl)}${sl.body}</section>`).join('');
  else if (mtMode === 'all') body = slides.map((sl, i) => `<section class="card mt mt-${sl.id}" ${slides.findIndex(x => x.id === sl.id) === i ? `id="mt-${sl.id}"` : ''}>${slideHead(sl)}${sl.body}</section>`).join('');
  else {
    const sl = slides[ms.p], cur = sl.id;
    body = `<div class="mtprog"><div class="mtsteps">${ids.map(id => { const first = slides.findIndex(x => x.id === id), done = slides.map(x => x.id).lastIndexOf(id) < ms.p; return `<button class="mts ${id === cur ? 'on' : done ? 'done' : ''}" data-mjump="${first}" title="${esc(MT_SEC[id][2])}"><span>${done ? '✓' : MT_SEC[id][0]}</span><small>${esc(MT_SEC[id][2])}</small></button>`; }).join('')}</div><div class="pbar"><i style="width:${pct(ms.p + 1, slides.length)}%"></i></div><div class="small mute" style="margin-top:4px">Bagian ${ms.p + 1} dari ${slides.length}</div></div>
    <section class="card mt slide mt-${cur}" id="mtslide">${slideHead(sl)}${sl.body}</section>
    <div class="mtnav"><button class="btn" data-mnav="-1" ${ms.p ? '' : 'disabled'}>‹ Sebelumnya</button>${ms.p < slides.length - 1 ? `<button class="btn pri" data-mnav="1">Lanjut ›</button>` : ''}</div>`;
  }
  view.innerHTML = `<section class="band"><div class="row"><a class="btn sm ghost" href="#materi">‹ Semua materi</a><span class="chip red">${esc(s)}</span><span class="chip">${esc({ structure: 'Structure', written: 'Written Expression', listening: 'Listening', reading: 'Reading' }[skillSec(s)] || '')}</span></div><h1 style="margin-top:12px">${esc(skillName(s))}</h1>
  ${lgBtns ? `<details class="lgbox"><summary class="small"><b>📕 Di buku Longman:</b> ${esc(lgLine(s).replace('Di buku Longman: ', ''))} · ketuk untuk membuka halamannya</summary><div class="lgbs">${lgBtns}</div></details>` : ''}
  ${m ? `<div class="row mtmode"><span class="small mute">Tampilan:</span><button class="btn sm ${mtMode === 'slide' ? 'pri' : 'ghost'}" data-mmode="slide">Per bagian</button><button class="btn sm ${mtMode === 'all' ? 'pri' : 'ghost'}" data-mmode="all">Semua sekaligus</button></div>` : ''}
  ${m && mtMode === 'all' ? `<nav class="mtoc">${ids.map(id => `<a href="javascript:void 0" data-mgo="${id}">${MT_SEC[id][0]} ${MT_SEC[id][2]}</a>`).join('')}</nav>` : ''}</section><div data-src="${esc(src)}">${body}</div>`;
  bindSkill(s, slides);
}
function bindSkill(s, slides) {
  const m = MT[s] || {};
  const go = p => { ms.p = Math.max(0, Math.min(slides.length - 1, p)); stopSpeak(); pageSkill(s); const el = $('.mtprog'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  view.querySelectorAll('[data-mnav]').forEach(b => b.onclick = () => go(ms.p + +b.dataset.mnav));
  view.querySelectorAll('[data-mjump]').forEach(b => b.onclick = () => go(+b.dataset.mjump));
  view.querySelectorAll('[data-mmode]').forEach(b => b.onclick = () => { mtMode = b.dataset.mmode; try { localStorage.setItem('toefl30.mtmode', mtMode); } catch (e) { } pageSkill(s); });
  view.querySelectorAll('[data-mgo]').forEach(a => a.onclick = () => { const el = $('#mt-' + a.dataset.mgo); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  view.querySelectorAll('[data-mspk]').forEach(b => b.onclick = () => speak([{ s: 'W', t: plain(m.contoh[+b.dataset.mspk][0]).replace(/\*/g, '') }]));
  view.querySelectorAll('[data-lgo]').forEach(b => b.onclick = () => { const [sc, n] = b.dataset.lgo.split(':'); openLongman(sc, +n); });
  view.querySelectorAll('[data-flip]').forEach(b => b.onclick = () => b.classList.toggle('on'));
  view.querySelectorAll('[data-flipall]').forEach(b => b.onclick = () => view.querySelectorAll('.flip').forEach(f => f.classList.add('on')));
  view.querySelectorAll('[data-rv]').forEach(b => b.onclick = () => { const p = b.parentElement; p.classList.toggle('open'); b.textContent = p.classList.contains('open') ? 'Sembunyikan ▴' : 'Lihat arti & pembahasan ▾'; });
  bindMs(s);
}
document.addEventListener('keydown', e => {
  if (!location.hash.startsWith('#skill-') || mtMode !== 'slide' || !ms || e.target.matches('input,select,textarea') || !$('#modal').hidden) return;
  const b = e.key === 'ArrowRight' ? $('[data-mnav="1"]') : e.key === 'ArrowLeft' ? $('[data-mnav="-1"]') : null;
  if (b && !b.disabled) { e.preventDefault(); b.click(); }
});
function msHTML(s, q, i) {
  const st = ms.q[i] || {}, kind = s[0], done = st.pick != null, nStep = st.step || 0;
  let head = '';
  if (q.psg) head += `<div class="psg" data-tap>${mtEn(q.psg)}</div>`;
  else if (kind === 'R' && i > 0) head += `<p class="small mute">(Bacaan sama dengan soal di atas.)</p>`;
  if (q.dlg) head += `<div class="row" style="margin:6px 0"><button class="btn sm" data-msplay="${i}">▶ Putar percakapan</button><span class="small mute">Dengarkan dulu tanpa membaca. Teks muncul setelah kamu menjawab.</span></div>${done ? `<div class="dlg">${q.dlg.map(l => `<div class="ln ${l[0] === 'M' ? 'm' : 'w'}"><span class="who">${l[0] === 'M' ? 'Man' : 'Woman'}</span><div data-tap>${mtEn(l[1])}</div></div>`).join('')}</div>` : ''}`;
  const opts = kind === 'W'
    ? `<p class="en wq" data-tap>${wSeg(q.q)}</p><div class="msopts optsWE">${'ABCD'.split('').map((l, j) => `<button class="opt ${done ? (j === q.a ? 'right' : j === st.pick ? 'wrong' : '') : ''}" data-msp="${i}:${j}" ${done ? 'disabled' : ''}><span class="b">${l}</span></button>`).join('')}</div>`
    : `<p class="en wq" ${q.dlg ? '' : 'data-tap'}>${q.dlg ? esc(q.q) : mtEn(q.q)}</p><div class="msopts">${q.o.map((o, j) => `<button class="opt ${done ? (j === q.a ? 'right' : j === st.pick ? 'wrong' : '') : ''}" data-msp="${i}:${j}" ${done ? 'disabled' : ''}><span class="b">${LET[j]}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
  const res = done ? `<p class="small ${st.pick === q.a ? 'okt' : 'badt'}">${st.pick === q.a ? 'Benar!' : `Belum tepat. Jawaban yang benar: <b>${LET[q.a]}</b>${kind === 'W' && q.fix ? ` · perbaikan: ${mtId(q.fix)}` : ''}`}${st.pick === q.a && kind === 'W' && q.fix ? ` Perbaikan: ${mtId(q.fix)}` : ''}</p>` : '';
  const steps = q.steps.slice(0, nStep).map((t, j) => `<li>${mtId(t)}</li>`).join('');
  const more = nStep < q.steps.length ? `<button class="btn sm ${done ? 'pri' : ''}" data-mss="${i}">${nStep ? 'Langkah berikutnya' : done ? 'Lihat pembahasan langkah 1' : 'Lewati, lihat pembahasan'}</button>` : `<span class="small okt">Pembahasan selesai.</span>`;
  return `<div class="msq" id="msq-${i}"><div class="chip">Contoh soal ${i + 1}</div>${head}${opts}${res}${steps ? `<ol class="mtl steps msst">${steps}</ol>` : ''}<div class="row" style="margin-top:8px">${more}${nStep && nStep < q.steps.length ? `<button class="btn sm ghost" data-msall="${i}">Tampilkan semua</button>` : ''}</div></div>`;
}
function bindMs(s) {
  const m = MT[s]; if (!m) return;
  const redraw = i => { const el = $('#msq-' + i); if (el) { el.outerHTML = msHTML(s, m.soal[i], i); bindMs(s); } };
  view.querySelectorAll('[data-msp]').forEach(b => b.onclick = () => { const [i, j] = b.dataset.msp.split(':').map(Number); const st = ms.q[i] || (ms.q[i] = {}); st.pick = j; st.step = Math.max(st.step || 0, 1); redraw(i); });
  view.querySelectorAll('[data-mss]').forEach(b => b.onclick = () => { const i = +b.dataset.mss, st = ms.q[i] || (ms.q[i] = {}); st.step = (st.step || 0) + 1; if (st.pick == null && m.soal[i].dlg) st.pick = -1; redraw(i); });
  view.querySelectorAll('[data-msall]').forEach(b => b.onclick = () => { const i = +b.dataset.msall, st = ms.q[i] || (ms.q[i] = {}); st.step = m.soal[i].steps.length; redraw(i); });
  view.querySelectorAll('[data-msplay]').forEach(b => b.onclick = () => speak(m.soal[+b.dataset.msplay].dlg.map(l => ({ s: l[0], t: plain(l[1]).replace(/\*/g, '') }))));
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
  progres: pageProgress, pengaturan: pageSettings, panduan: pageGuide, kuis: renderQuiz, hasil: pageResult,
  fondasi: pageFondasi, baca: pageBaca
};
function render() {
  let h = location.hash.slice(1) || 'hari-ini';
  const dm = h.match(/^hari-(\d+)$/), fm = h.match(/^fondasi-(.+)$/), bm = h.match(/^baca-(.+)$/), km = h.match(/^skill-(.+)$/);
  rebuildVoc();
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + (dm ? 'roadmap' : fm ? 'fondasi' : bm ? 'baca' : km ? 'materi' : h)));
  if (h !== 'kuis' && !fm) stopSpeak();
  const pm = $('#plantMini'); if (pm) pm.innerHTML = plantSVG(plantState(), 'mini');
  if (dm) return pageDay(+dm[1]);
  if (fm) return pageFLesson(fm[1]);
  if (bm) return pageReader(bm[1]);
  if (km) return pageSkill(km[1]);
  lgBack = null;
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
   <div class="facts"><div class="fact"><b>${left >= 0 ? left : 0} hari</b><span>menuju ujian (${esc(parseYmd(S.settings.exam).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }))})</span></div><div class="fact"><b>${streak()} hari</b><span>beruntun belajar</span></div><div class="fact"><b>${mk}</b><span>soal di bank kesalahan</span></div><div class="fact"><b>${due}</b><span>kartu kata jatuh tempo</span></div><div class="fact"><b>${FL.filter(l => fDone(l.id)).length}/${FL.length}</b><span>pelajaran Fondasi</span></div><div class="fact"><b>${Math.round(S.read[today()] || 0)} mnt</b><span>membaca hari ini</span></div></div>
   ${missingNotice()}</div>
   <div class="herR">${plantCard()}${monthGrid(cur)}</div></section>
  <section class="grid2"><div class="card"><div class="row between"><h2>Tugas hari ini</h2><span class="chip red">${dayProgress(cur).d}/${dayProgress(cur).n} selesai</span></div>${nextCard(cur)}${taskList(cur)}</div>
   <div><div class="card"><h3>Rutinitas harian (±1,5–2 jam)</h3><div class="routine" style="margin-top:10px">${(T.routine || []).map(r => `<b>${esc(r[0])}</b><span><b>${esc(r[1])}</b>: ${esc(r[2])}</span>`).join('')}</div></div>
   <div class="card"><h3>Latihan cepat</h3><div class="row" style="margin-top:10px"><a class="btn" href="#fondasi">Fondasi</a><a class="btn" href="#baca">Baca buku</a><button class="btn" data-addw="1">+ Kata baru</button><button class="btn" data-quick="la">10 soal Listening</button><button class="btn" data-quick="s">10 soal Structure</button><button class="btn" data-quick="w">10 soal Written</button><button class="btn" data-quick="r">1 bacaan</button><button class="btn" data-quick="mis" ${mk ? '' : 'disabled'}>Bank kesalahan</button></div></div></div></section>`;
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
    body = sk.map(s => `<div class="card skill" id="sk-${esc(s)}"><div><div class="row"><span class="chip red">${esc(s)}</span>${st[s] ? `<span class="chip ${st[s].right / st[s].seen >= .75 ? 'ok' : st[s].right / st[s].seen < .5 ? 'red' : 'warn'}">akurasi ${pct(st[s].right, st[s].seen)}% dari ${st[s].seen} jawaban</span>` : '<span class="chip">belum dilatih</span>'}</div><h2 style="margin:10px 0 8px">${esc(skillName(s))}</h2>${MT[s] ? `<p class="small mute">${esc(lgLine(s))}</p>` : ''}<p class="sum">${esc((SK[s] || {}).summary || '')}</p><div class="row" style="margin-top:10px"><a class="btn sm pri" href="#skill-${esc(s)}">Materi lengkap</a><button class="btn sm" data-prac="${esc(s)}">Latihan skill ini</button></div></div><div><h3 style="margin-bottom:10px">Video</h3>${vidList(videosFor([s]).slice(0, 4))}</div></div>`).join('') || '<p class="mute">Materi belum tersedia.</p>';
  }
  view.innerHTML = `<section class="band"><h1>Materi & video</h1><span class="hand">baca 10 menit, tonton 1 video</span><p class="goal">Setiap skill punya materi lengkap berbahasa Indonesia: penjelasan pelan-pelan, ciri, contoh, langkah menjawab, jebakan, dan contoh soal yang dibahas. Video YouTube jadi tambahan setelahnya.</p><div class="tabs">${tabs.map(([k, n]) => `<button data-tab="${k}" class="${learnTab === k ? 'on' : ''}">${n}</button>`).join('')}</div></section>${body}`;
}

/* ---------- kosakata: kuis bertingkat + kotak Leitner ---------- */
// Tidak ada lagi tombol Hafal/Belum hafal: aplikasi memeriksa jawaban.
// Bentuk soal makin sulit sesuai kotak: pilih arti -> pilih kata / dengar -> lengkapi kalimat.
// Dek kartu = kosakata akademik bawaan + kata yang kamu tambahkan sendiri (dari buku, film, pelajaran).
let VOC = [], VMAP = {};
function rebuildVoc() {
  const mine = Object.entries(S.words || {}).filter(([, x]) => x && !x.del).map(([w, x]) => [w, x.pos || '', x.m || '', x.ex || '']);
  const own = new Set(mine.map(v => v[0]));
  VOC = [...(T.vocab || []).filter(v => !own.has(v[0])), ...mine];
  VMAP = Object.fromEntries(VOC.map(v => [v[0], v]));
}
rebuildVoc();
const GAP = [0, 1, 2, 4, 7, 15];
const vocabDue = () => VOC.filter(v => S.vocab[v[0]] && S.vocab[v[0]].due <= today());
const posOf = w => String(VMAP[w][1]).split('/')[0];
const KINDV = { arti: 'Pilih arti', kata: 'Pilih kata Inggris', dengar: 'Dengar lalu pilih', isi: 'Lengkapi kalimat' };
function clozeOf(w) {
  const ex = VMAP[w][3], stem = (w.length > 4 ? w.replace(/(e|y)$/, '') : w).replace(/[^a-z]/gi, '');
  if (!ex || stem.length < 2 || /\s/.test(w)) return null;
  const m = ex.match(new RegExp('\\b' + stem + '[a-z]*', 'i'));
  return m ? { form: m[0], before: ex.slice(0, m.index), after: ex.slice(m.index + m[0].length) } : null;
}
function vKind(w) {
  const c = S.vocab[w], b = c ? c.box : -1;
  if (b <= 1) return 'arti';
  if (b <= 3) return ('speechSynthesis' in window && Math.random() < 0.5) ? 'dengar' : 'kata';
  return clozeOf(w) ? 'isi' : 'kata';
}
function vOpts(w) {
  const p = posOf(w);
  const same = shuffle(VOC.filter(v => v[0] !== w && posOf(v[0]) === p)), other = shuffle(VOC.filter(v => v[0] !== w && posOf(v[0]) !== p));
  return shuffle([w, ...[...same, ...other].slice(0, 3).map(v => v[0])]);
}
const vItem = (w, kind) => ({ w, kind: kind || vKind(w), opts: vOpts(w), choice: null, typed: '', ok: null, mc: false, shown: false, played: false });
const optLabel = (it, o) => it.kind === 'arti' ? VMAP[o][2] : o;
function startVocab(mode = 'jadwal', pool) {
  let words;
  if (mode === 'jadwal') {
    const due = vocabDue().map(v => v[0]), fresh = VOC.filter(v => !S.vocab[v[0]]).slice(0, S.settings.newWords).map(v => v[0]);
    words = shuffle([...due, ...fresh]);
  } else words = (pool || []).slice();
  if (!words.length) { toast(mode === 'jadwal' ? 'Tidak ada kartu untuk hari ini. Coba Latihan ulang.' : 'Belum ada kata di kelompok ini.'); return; }
  vs = { mode, queue: words.map(w => vItem(w)), i: 0, first: {}, hist: [], peek: null };
  if (location.hash !== '#kosakata') location.hash = '#kosakata'; else render();
}
function reviewPool(kind) {
  const learned = VOC.map(v => v[0]).filter(w => S.vocab[w]);
  if (kind === 'sering') return learned.filter(w => S.vocab[w].miss || S.vocab[w].box === 0).sort((a, b) => (S.vocab[b].miss || 0) - (S.vocab[a].miss || 0)).slice(0, 20);
  if (kind === 'hari') return shuffle(learned.filter(w => S.vocab[w].d === today()));
  if (kind === 'mine') return shuffle(learned.filter(w => S.words[w] && !S.words[w].del)).slice(0, 25);
  return shuffle(learned).slice(0, 20);
}
function vAnswer(val) {
  const it = vs.queue[vs.i]; if (!it || it.ok !== null) return;
  let ok;
  if (it.kind === 'isi' && !it.mc) {
    const z = clozeOf(it.w), t = String(val || '').trim().toLowerCase();
    if (!t) return toast('Ketik jawabanmu dulu');
    it.typed = String(val).trim(); ok = t === it.w.toLowerCase() || (!!z && t === z.form.toLowerCase());
  } else { it.choice = val; ok = it.opts[val] === it.w; }
  it.ok = ok;
  const w = it.w, firstTime = !(w in vs.first);
  if (firstTime) vs.first[w] = ok;
  if (vs.mode === 'jadwal' || S.vocab[w]) {
    const c = S.vocab[w] || { box: 0 };
    if (!ok) c.miss = (c.miss || 0) + 1;
    if (vs.mode === 'jadwal' && firstTime) { c.box = ok ? Math.min(5, c.box + 1) : 0; c.due = addDays(today(), ok ? GAP[c.box] : 1); }
    c.t = Date.now(); c.d = today(); S.vocab[w] = c;
  }
  if (!ok) vs.queue.splice(Math.min(vs.i + 4, vs.queue.length), 0, vItem(w));
  touch(1); save(); render();
}
function vNext() {
  const it = vs.queue[vs.i]; if (!it || it.ok === null) return;
  vs.hist.push(it); vs.i++; vs.peek = null;
  if (vs.i >= vs.queue.length && vs.mode === 'jadwal') { doneTask(vocabTask || `d${dayNow()}-vocab`); vocabTask = null; save(); }
  render();
}
function wordCard(w, extra = '') {
  const v = VMAP[w], c = S.vocab[w], my = S.words[w] && !S.words[w].del ? S.words[w] : null;
  return `<div class="wcard"><div class="row between"><div><b class="ww">${esc(v[0])}</b> <span class="mute small">${esc(v[1])}</span></div><div class="row"><button class="btn sm ghost" data-say="${esc(w)}">Dengar</button>${my ? `<button class="btn sm ghost" data-wedit="${esc(w)}">Ubah</button>` : ''}</div></div><div class="m">${esc(v[2])}</div>${v[3] ? `<div class="ex">${esc(v[3])}</div>` : ''}${my && my.src ? `<p class="small mute">Dari: ${esc(my.src)}</p>` : ''}<p class="small mute">${c ?`Kotak ${c.box}${c.miss ? ` · salah ${c.miss}x` : ''}${c.due ? ` · muncul lagi ${esc(c.due === today() ? 'hari ini' : fmtDate(c.due))}` : ''}` : 'Belum dipelajari'}</p>${extra}</div>`;
}
function vocabModal(w) { if (VMAP[w]) modal(`<h2>Kartu kata</h2>${wordCard(w)}`); }
function vPrompt(it) {
  const v = VMAP[it.w];
  if (it.kind === 'arti') return `<p class="mute small">Apa arti kata ini?</p><div class="w">${esc(v[0])}</div><p class="mute">${esc(v[1])}</p><div class="row" style="justify-content:center"><button class="btn sm ghost" data-say="${esc(it.w)}">Dengar pelafalan</button></div>`;
  if (it.kind === 'kata') return `<p class="mute small">Kata Inggris apa yang artinya:</p><div class="m big">${esc(v[2])}</div><p class="mute">${esc(v[1])}</p>`;
  if (it.kind === 'dengar') return `<p class="mute small">Dengarkan, lalu pilih kata yang diucapkan</p><div class="row" style="justify-content:center"><button class="btn pri" id="vplay">Putar suara</button></div>`;
  const z = clozeOf(it.w);
  return `<p class="mute small">Lengkapi kalimat dengan kata yang artinya <b>${esc(v[2])}</b></p><p class="cloze">${esc(z.before)}<span class="gap">${it.ok === null ? '' : esc(z.form)}</span>${esc(z.after)}</p>${it.ok === null && !it.mc ? `<p class="small mute">Petunjuk: diawali huruf "${esc(z.form[0].toLowerCase())}", ${z.form.length} huruf</p>` : ''}`;
}
function vCardHTML() {
  if (!vs) {
    const learned = VOC.filter(v => S.vocab[v[0]]).length;
    return `<div class="flash"><div class="w">${vocabDue().length} kartu jatuh tempo</div><p class="mute">+ ${Math.min(S.settings.newWords, VOC.length - learned)} kata baru hari ini</p><p class="small">Setiap kartu berupa soal. Coba ingat jawabannya dulu, baru buka pilihan. Kata yang salah diulang di sesi yang sama sampai benar.</p><div class="row" style="justify-content:center"><button class="btn pri" id="vgo">Mulai sesi kosakata</button></div></div>`;
  }
  if (vs.peek !== null) {
    const it = vs.hist[vs.peek];
    const ans = it.kind === 'isi' && !it.mc ? (it.typed || '-') : optLabel(it, it.opts[it.choice]);
    return `<div class="flash left"><p class="mute small">Melihat kartu sebelumnya (${vs.peek + 1} dari ${vs.hist.length}) · ${esc(KINDV[it.kind])}</p><span class="chip ${it.ok ? 'ok' : 'red'}">${it.ok ? 'Benar' : 'Salah'} · jawabanmu: ${esc(ans)}</span>${wordCard(it.w)}<div class="row between"><button class="btn" id="vpp" ${vs.peek ? '' : 'disabled'}>Sebelumnya</button><button class="btn" id="vpn" ${vs.peek < vs.hist.length - 1 ? '' : 'disabled'}>Berikutnya</button><button class="btn pri" id="vback">Kembali ke soal</button></div></div>`;
  }
  if (vs.i >= vs.queue.length) {
    const words = [...new Set(vs.hist.map(x => x.w))], ok1 = words.filter(w => vs.first[w]), miss = words.filter(w => !vs.first[w]);
    const chips = ws => ws.map(w => `<button class="chip" data-vw="${esc(w)}">${esc(w)}</button>`).join(' ');
    return `<div class="flash left"><span class="hand">sesi selesai!</span><div class="w" style="font-size:clamp(32px,5vw,44px)">${ok1.length} dari ${words.length} benar di percobaan pertama</div>${miss.length ? `<p class="small"><b>Sempat salah</b> (sudah diulang sampai benar, muncul lagi besok):</p><div class="row">${chips(miss)}</div>` : '<p>Semua benar di percobaan pertama.</p>'}${ok1.length ? `<p class="small"><b>Langsung benar</b>:</p><div class="row">${chips(ok1)}</div>` : ''}<p class="small mute">Klik kata untuk melihat kartunya lagi.</p><div class="row">${miss.length ? `<button class="btn pri" id="vrep">Latih ulang yang sempat salah</button>` : ''}<button class="btn" id="vprev">Lihat kartu satu per satu</button><button class="btn ghost" id="vend">Tutup sesi</button></div></div>`;
  }
  const it = vs.queue[vs.i], c = S.vocab[it.w];
  const typing = it.kind === 'isi' && !it.mc, answered = it.ok !== null;
  let body = '';
  if (typing && !answered) body = `<div class="row" style="justify-content:center"><input type="text" id="vin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ketik katanya" style="max-width:260px"><button class="btn pri" id="vchk">Periksa</button></div><button class="btn sm ghost" id="vmc">Pakai pilihan ganda saja</button>`;
  else if (typing && answered) body = `<p>Jawabanmu: <b>${esc(it.typed)}</b></p>`;
  else if (!it.shown && !answered) body = `<p class="mute">Coba ingat jawabannya dulu…</p><div class="row" style="justify-content:center"><button class="btn pri" id="vshow">Tampilkan pilihan</button></div>`;
  else body = `<div class="opts">${it.opts.map((o, i) => { let cl = ''; if (answered) { if (o === it.w) cl = 'right'; else if (i === it.choice) cl = 'wrong'; } return `<button class="opt ${cl}" data-vo="${i}" ${answered ? 'disabled' : ''}><span class="b">${LET[i]}</span><span>${esc(optLabel(it, o))}</span></button>`; }).join('')}</div>`;
  const fb = answered ? `<div class="fb ${it.ok ? 'ok' : 'bad'}"><b>${it.ok ? 'Benar!' : `Belum tepat. Jawabannya: ${esc(it.w)}`}</b>${it.ok ? '' : ' Kata ini akan muncul lagi beberapa kartu lagi.'}${wordCard(it.w)}</div><div class="row" style="justify-content:flex-end"><button class="btn pri" id="vnext">Lanjut</button></div>` : '';
  return `<div class="flash"><div class="row between small mute"><span>${vs.mode === 'jadwal' ? 'Sesi harian' : 'Latihan ulang'} · kartu ${vs.i + 1} dari ${vs.queue.length}</span><span>${c ? 'kotak ' + c.box : 'kata baru'} · ${esc(KINDV[it.kind])}</span></div>${vPrompt(it)}${body}${fb}${vs.hist.length ? `<div class="row"><button class="btn sm ghost" id="vprev">‹ Kartu sebelumnya</button></div>` : ''}</div>`;
}
function pageVocab() {
  const learned = VOC.filter(v => S.vocab[v[0]]).length, master = VOC.filter(v => S.vocab[v[0]] && S.vocab[v[0]].box >= 4).length;
  const pools = [['mine', 'Kata-kataku'], ['sering', 'Sering salah'], ['hari', 'Dipelajari hari ini'], ['semua', 'Acak dari semua yang dipelajari']].map(([k, n]) => [k, n, reviewPool(k).length]);
  const mine = myWordList();
  view.innerHTML = `<section class="band"><h1>Kosakata</h1><span class="hand">kata yang kamu temukan tidak boleh hilang</span><p class="goal">${(T.vocab || []).length} kata akademik TOEFL ditambah ${mine.length} kata yang kamu simpan sendiri dari buku, film, dan pelajaran. Semuanya masuk satu dek kartu. Setiap kartu adalah soal yang diperiksa aplikasi, makin dikuasai makin menantang: pilih arti, lalu pilih kata atau dengar, lalu lengkapi kalimat.</p><div class="facts" style="max-width:760px"><div class="fact"><b>${learned}</b><span>kata sudah dipelajari</span></div><div class="fact"><b>${master}</b><span>kata dikuasai (kotak 4+)</span></div><div class="fact"><b>${mine.length}</b><span>kata simpananku</span></div></div></section>
  <div class="grid2"><div>${vCardHTML()}
  <div class="card addcard" style="margin-top:16px"><h3>Tambah kata baru</h3><p class="small mute">Ketemu kata asing saat membaca atau menonton film? Ketik di sini, artinya langsung dicarikan, lalu simpan ke kartu.</p><div class="row" style="margin-top:10px"><input type="text" id="qadd" placeholder="mis. squeak, give up" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:1 1 200px"><button class="btn pri" id="qaddb">Cari arti</button></div></div>
  <div class="card"><div class="row between"><h3>Kata-kataku (${mine.length})</h3><span class="small mute">terbaru di atas</span></div>${mine.length ? `<div class="scroll" style="max-height:380px;overflow:auto;margin-top:8px"><table><tbody>${mine.map(w => { const x = S.words[w], c = S.vocab[w]; return `<tr><td><button class="lnk" data-vw="${esc(w)}">${esc(w)}</button><div class="small mute">${esc(x.src || '')}</div></td><td>${esc(x.m)}</td><td class="n small">${c ? 'kotak ' + c.box : ''}</td></tr>`; }).join('')}</tbody></table></div>` : '<p class="small mute">Belum ada. Kata yang kamu simpan dari menu Baca, pelajaran Fondasi, atau tombol + Kata di atas akan muncul di sini.</p>'}</div></div>
  <div><div class="card"><h3>Latihan ulang</h3><p class="small mute">Ulangi kata kapan saja. Tidak mengubah kotak, jadi jadwal tetap rapi.</p><div class="row" style="margin-top:10px">${pools.map(([k, n, c]) => `<button class="btn" data-vpool="${k}" ${c ? '' : 'disabled'}>${n} (${c})</button>`).join('')}</div></div>
  <div class="card"><h3>Arti kotak</h3><table class="small"><tbody><tr><td>baru / 0–1</td><td>Pilih arti</td><td class="n">besok</td></tr><tr><td>2–3</td><td>Pilih kata / dengar</td><td class="n">2–4 hari</td></tr><tr><td>4–5</td><td>Lengkapi kalimat</td><td class="n">7–15 hari</td></tr></tbody></table><p class="small mute">Benar di percobaan pertama: kotak naik. Salah: kembali ke kotak 0 dan diulang di sesi yang sama.</p></div>
  <div class="card"><h3>Daftar kata</h3><input type="text" id="vq" placeholder="Cari kata atau arti" style="width:100%;margin:10px 0"><div class="scroll" style="max-height:420px;overflow:auto"><table><tbody id="vlist"></tbody></table></div></div></div></div>`;
  const list = f => { $('#vlist').innerHTML = VOC.filter(v => !f || (v[0] + ' ' + v[2]).toLowerCase().includes(f)).map(v => `<tr><td><button class="lnk" data-vw="${esc(v[0])}">${esc(v[0])}</button> <span class="mute small">${esc(v[1])}</span></td><td>${esc(v[2])}</td><td class="n">${S.vocab[v[0]] ? 'kotak ' + S.vocab[v[0]].box : ''}</td></tr>`).join(''); };
  list(''); $('#vq').oninput = e => list(e.target.value.toLowerCase());
  const on = (id, fn) => { const el = $(id); if (el) el.onclick = fn; };
  on('#vgo', () => startVocab('jadwal'));
  on('#qaddb', () => addWordModal($('#qadd').value));
  const qa = $('#qadd'); if (qa) qa.onkeydown = e => { if (e.key === 'Enter') addWordModal(qa.value); };
  on('#vshow', () => { vs.queue[vs.i].shown = true; render(); });
  on('#vnext', vNext);
  on('#vmc', () => { vs.queue[vs.i].mc = true; vs.queue[vs.i].shown = true; render(); });
  on('#vchk', () => vAnswer($('#vin').value));
  on('#vprev', () => { vs.peek = vs.hist.length - 1; render(); });
  on('#vpp', () => { vs.peek--; render(); });
  on('#vpn', () => { vs.peek++; render(); });
  on('#vback', () => { vs.peek = null; render(); });
  on('#vrep', () => startVocab('ulang', [...new Set(vs.hist.map(x => x.w))].filter(w => !vs.first[w])));
  on('#vend', () => { vs = null; render(); });
  view.querySelectorAll('[data-vo]').forEach(b => b.onclick = () => vAnswer(+b.dataset.vo));
  view.querySelectorAll('[data-vpool]').forEach(b => b.onclick = () => startVocab('ulang', reviewPool(b.dataset.vpool)));
  const inp = $('#vin'); if (inp) { inp.focus(); inp.onkeydown = e => { if (e.key === 'Enter') vAnswer(inp.value); }; }
  const it = vs && vs.peek === null && vs.queue[vs.i];
  const play = () => speak([{ s: 'W', t: it.w }]);
  on('#vplay', play);
  if (it && it.kind === 'dengar' && !it.played && it.ok === null) { it.played = true; play(); }
}
document.addEventListener('keydown', e => {
  if (location.hash !== '#kosakata' || !vs || vs.peek !== null || e.target.matches('input,select,textarea')) return;
  const it = vs.queue[vs.i]; if (!it) return;
  const i = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : LET.indexOf(e.key.toUpperCase());
  if (e.key === 'Enter') { if (it.ok !== null) vNext(); else if (!it.shown && !(it.kind === 'isi' && !it.mc)) { it.shown = true; render(); } }
  else if (i >= 0 && e.key.length === 1 && it.ok === null && (it.shown || it.mc) && !(it.kind === 'isi' && !it.mc)) vAnswer(i);
});

/* ---------- kata baru: cari arti otomatis lalu simpan ke kartu ---------- */
// Arti dicari lewat layanan terjemahan gratis (Google Translate publik, cadangan MyMemory) dan definisi
// Inggris dari dictionaryapi.dev. Hasil disimpan di perangkat supaya kata yang sama tidak dicari ulang.
const POSN = { noun: 'n', verb: 'v', adjective: 'adj', adverb: 'adv', pronoun: 'pron', preposition: 'prep', conjunction: 'conj', interjection: 'seru', phrase: 'frasa', abbreviation: 'singkatan' };
const DKEY = 'toefl30.dict';
let DICT = {}; try { DICT = JSON.parse(localStorage.getItem(DKEY)) || {}; } catch (e) { }
const cleanWord = s => String(s || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/^[^a-z]+|[^a-z]+$/g, '').replace(/\s+/g, ' ').trim();
const myWordList = () => Object.keys(S.words || {}).filter(w => S.words[w] && !S.words[w].del).sort((a, b) => (S.words[b].t || 0) - (S.words[a].t || 0));
function baseForms(w) {
  const c = [w];
  if (/ies$/.test(w)) c.push(w.slice(0, -3) + 'y');
  if (/ied$/.test(w)) c.push(w.slice(0, -3) + 'y');
  if (/ing$/.test(w)) { c.push(w.slice(0, -3)); c.push(w.slice(0, -3) + 'e'); if (/(.)\1ing$/.test(w)) c.push(w.slice(0, -4)); }
  if (/ed$/.test(w)) { c.push(w.slice(0, -2)); c.push(w.slice(0, -1)); if (/(.)\1ed$/.test(w)) c.push(w.slice(0, -3)); }
  if (/es$/.test(w)) c.push(w.slice(0, -2));
  if (/s$/.test(w) && !/ss$/.test(w)) c.push(w.slice(0, -1));
  if (/'s$/.test(w)) c.push(w.slice(0, -2));
  const u = [...new Set(c)].filter(x => x.length > 1).slice(0, 4);
  // untuk -ing/-ed coba bentuk dasarnya dulu (watching -> watch); untuk -s kata aslinya dulu (news tetap news)
  return /(ing|ed)$/.test(w) ? [...u.slice(1), w] : u;
}
function getJSON(u) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 8000);
  return fetch(u, { signal: c.signal }).then(r => { clearTimeout(t); if (!r.ok) throw r.status; return r.json(); });
}
async function lookup(q) {
  if (DICT[q]) return DICT[q];
  const r = { q, tr: '', senses: [], base: '', def: '', ex: '', phon: '', pos: '' };
  const g = getJSON(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=id&hl=en&dt=t&dt=bd&q=${encodeURIComponent(q)}`).then(j => {
    r.tr = (j[0] || []).map(x => x && x[0]).filter(Boolean).join('').trim();
    if (Array.isArray(j[1])) r.senses = j[1].map(b => ({ pos: POSN[b[0]] || b[0], words: (b[1] || []).slice(0, 6) })).filter(s => s.words.length);
  }).catch(() => { });
  const d = (async () => {
    if (/\s/.test(q)) return;
    for (const c of baseForms(q)) {
      try {
        const e = (await getJSON(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(c)}`))[0];
        const m = e.meanings[0], df = m.definitions.find(x => x.example) || m.definitions[0];
        Object.assign(r, { base: e.word, phon: e.phonetic || ((e.phonetics || []).find(p => p.text) || {}).text || '', pos: POSN[m.partOfSpeech] || m.partOfSpeech, def: df.definition, ex: df.example || '' });
        return;
      } catch (e) { }
    }
  })();
  await Promise.all([g, d]);
  if (!r.tr && !r.senses.length) {
    try { const t = ((await getJSON(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=en|id`)).responseData || {}).translatedText; if (t && t.toLowerCase() !== q) r.tr = t; } catch (e) { }
  }
  if (r.tr || r.senses.length || r.def) {
    DICT[q] = r; const ks = Object.keys(DICT); if (ks.length > 600) ks.slice(0, 100).forEach(k => delete DICT[k]);
    try { localStorage.setItem(DKEY, JSON.stringify(DICT)); } catch (e) { }
  }
  return r;
}
function meaningOf(r) {
  const out = [];
  if (r.tr && r.tr.toLowerCase() !== r.q) out.push(r.tr.toLowerCase());
  const sn = r.pos ? r.senses.find(x => x.pos === r.pos) : r.senses[0];
  (sn ? sn.words : []).forEach(w => { if (out.length < 3 && !out.includes(w)) out.push(w); });
  return out.join(', ');
}
let aw = null;
function addWordModal(word, sentence, src, edit) {
  const w = cleanWord(word), my = w && S.words[w] && !S.words[w].del ? S.words[w] : null;
  aw = { w, sentence: sentence || (my && my.ex) || '', src: src || (my && my.src) || localStorage.getItem('toefl30.src') || '', r: null, busy: false };
  modal(`<h2>${my ? 'Kata di kartumu' : 'Tambah kata baru'}</h2><div class="row" style="margin-top:12px"><input type="text" id="aw" value="${esc(w)}" placeholder="ketik kata atau frasa Inggris" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:1 1 220px"><button class="btn" id="awgo">Cari arti</button><button class="btn ghost" id="awsay">Dengar</button></div><div id="awres" style="margin-top:14px"></div>`);
  $('#awgo').onclick = () => { aw.w = cleanWord($('#aw').value); awSearch(); };
  $('#aw').onkeydown = e => { if (e.key === 'Enter') { aw.w = cleanWord($('#aw').value); awSearch(); } };
  $('#awsay').onclick = () => { const t = $('#aw').value.trim(); if (t) speak([{ s: 'W', t }]); };
  if (my && edit) awDraw(); else if (w) awSearch(); else { awDraw(); $('#aw').focus(); }
}
async function awSearch() {
  if (!aw.w) { toast('Ketik katanya dulu'); return; }
  aw.busy = true; aw.r = null; awDraw();
  const w = aw.w, r = await lookup(w);
  if (!aw || aw.w !== w) return;
  aw.busy = false; aw.r = r; awDraw();
}
function awDraw() {
  const box = $('#awres'); if (!box || !aw) return;
  if (aw.busy) { box.innerHTML = '<p class="mute">Mencari arti…</p>'; return; }
  const r = aw.r, my = S.words[aw.w] && !S.words[aw.w].del ? S.words[aw.w] : null;
  const base = r && r.base && r.base !== aw.w ? r.base : '';
  const m = my ? my.m : r ? meaningOf(r) : '';
  const pos = my ? my.pos : r ? (r.pos || (r.senses[0] && r.senses[0].pos) || (/\s/.test(aw.w) ? 'frasa' : '')) : '';
  const fail = r && !r.tr && !r.senses.length && !r.def;
  box.innerHTML = `${my ? `<p class="chip ok">Sudah ada di kartumu${S.vocab[aw.w] ? ` · kotak ${S.vocab[aw.w].box}` : ''}</p>` : ''}
  ${fail ? '<p class="notice" style="margin-top:0">Arti tidak ditemukan otomatis (mungkin sedang offline). Ketik artinya sendiri di bawah.</p>' : ''}
  ${base ? `<p class="small">Bentuk dasarnya: <b>${esc(base)}</b> <button class="btn sm" id="awbase">Simpan bentuk dasar</button></p>` : ''}
  ${r && (r.phon || r.def) ? `<p class="small mute">${r.phon ? esc(r.phon) + ' · ' : ''}${esc(r.def)}${r.ex ? ` <i>“${esc(r.ex)}”</i>` : ''}</p>` : ''}
  ${r && r.senses.length ? `<div class="senses">${r.senses.map(s => `<div><span class="mute small">${esc(s.pos)}</span> ${s.words.map(x => `<button class="chip" data-sense="${esc(x)}">${esc(x)}</button>`).join(' ')}</div>`).join('')}<p class="small mute">Ketuk arti di atas untuk menambah atau menghapusnya dari kartu.</p></div>` : ''}
  <div style="display:grid;gap:12px;margin-top:10px">
  <label class="f">Arti (boleh diubah)<input type="text" id="awm" value="${esc(m)}" placeholder="arti dalam bahasa Indonesia"></label>
  <div class="row" style="align-items:end"><label class="f" style="flex:0 0 130px">Jenis kata<select id="awp">${['', 'n', 'v', 'adj', 'adv', 'frasa', 'prep', 'conj', 'pron', 'seru'].map(p => `<option value="${p}" ${p === pos ? 'selected' : ''}>${p ? p : '-'}</option>`).join('')}${pos && !['', 'n', 'v', 'adj', 'adv', 'frasa', 'prep', 'conj', 'pron', 'seru'].includes(pos) ? `<option selected>${esc(pos)}</option>` : ''}</select></label>
  <label class="f" style="flex:1 1 200px">Sumber (judul buku/film, halaman)<input type="text" id="aws" value="${esc(aw.src)}" placeholder="mis. Geronimo hal. 14, film Up"></label></div>
  <label class="f">Kalimat tempat kamu menemukannya<textarea id="awx" rows="2" placeholder="salin kalimatnya supaya kartu punya konteks">${esc(aw.sentence || (r && r.ex) || '')}</textarea></label>
  <div class="row"><button class="btn pri" id="awsave">${my ? 'Simpan perubahan' : 'Tambah ke kartu kosakata'}</button>${my ? '<button class="btn ghost" id="awdel">Hapus dari kartuku</button>' : ''}</div></div>`;
  box.querySelectorAll('[data-sense]').forEach(b => b.onclick = () => {
    const inp = $('#awm'), cur = inp.value.split(',').map(x => x.trim()).filter(Boolean), v = b.dataset.sense;
    inp.value = (cur.includes(v) ? cur.filter(x => x !== v) : [...cur, v]).join(', ');
  });
  const bb = $('#awbase'); if (bb) bb.onclick = () => { aw.w = base; $('#aw').value = base; awSearch(); };
  $('#awsave').onclick = () => saveWord(aw.w, $('#awm').value.trim(), $('#awp').value, $('#awx').value.trim(), $('#aws').value.trim());
  const del = $('#awdel'); if (del) del.onclick = () => { if (!del.dataset.sure) { del.dataset.sure = 1; del.textContent = 'Klik lagi untuk menghapus'; return; } S.words[aw.w] = { del: true, t: Date.now() }; delete S.vocab[aw.w]; save(); rebuildVoc(); closeModal(); toast('Kata dihapus dari kartumu'); if (['#kosakata', '#baca'].includes(location.hash)) render(); };
}
function saveWord(w, m, pos, ex, src) {
  w = cleanWord(w);
  if (!w) return toast('Ketik katanya dulu');
  if (!m) { toast('Isi artinya dulu'); const i = $('#awm'); if (i) i.focus(); return; }
  const old = S.words[w] && !S.words[w].del ? S.words[w] : null;
  S.words[w] = { m, pos, ex, src, d: old ? old.d : today(), t: Date.now() };
  if (!S.vocab[w]) S.vocab[w] = { box: 0, due: today(), t: Date.now() };
  try { if (src) localStorage.setItem('toefl30.src', src); } catch (e) { }
  touch(1); save(); rebuildVoc(); closeModal();
  toast(old ? 'Kartu diperbarui' : `"${w}" masuk kartu kosakata, muncul di sesi kosakata hari ini`);
  if (['#kosakata', '#baca'].includes(location.hash)) render();
  const lst = $('#bwords'); if (lst) lst.innerHTML = bookWordsHTML();
}

/* ---------- teks yang bisa diketuk ---------- */
// Setiap kata dibungkus <span class="tw">. Ketuk satu kata atau blok beberapa kata untuk mencari arti.
const wrapWords = t => String(t).split(/([A-Za-z][A-Za-z'’]*(?:-[A-Za-z]+)*)/).map((x, i) => i % 2 ? `<span class="tw">${esc(x)}</span>` : esc(x)).join('');
const tapHTML = s => String(s ?? '').split(/\*\*([^*]+)\*\*/).map((x, i) => i % 2 ? `<mark>${wrapWords(x)}</mark>` : wrapWords(x)).join('');
const plain = s => String(s ?? '').replace(/\*\*/g, '');
function sentenceOf(block, word) {
  const txt = (block.textContent || '').replace(/\s+/g, ' ').trim();
  const ss = txt.match(/[^.!?]+[.!?"”’)]*/g) || [txt], re = new RegExp(`\\b${word.replace(/[^a-z' -]/gi, '')}\\b`, 'i');
  return (ss.find(s => re.test(s)) || txt).trim().slice(0, 300);
}
document.addEventListener('click', e => {
  const tw = e.target.closest('.tw'); if (!tw) return;
  const sel = window.getSelection && String(window.getSelection()).trim(); if (sel && /\s/.test(sel)) return;
  const blk = tw.closest('[data-tap]') || tw.parentElement, srcEl = tw.closest('[data-src]');
  addWordModal(tw.textContent, sentenceOf(blk, tw.textContent), srcEl ? srcEl.dataset.src : '');
});
const selBtn = document.createElement('button');
selBtn.className = 'selbtn'; selBtn.hidden = true; document.body.appendChild(selBtn);
function checkSel() {
  const s = window.getSelection(), t = s ? String(s).replace(/\s+/g, ' ').trim() : '';
  const node = s && s.anchorNode && (s.anchorNode.nodeType === 1 ? s.anchorNode : s.anchorNode.parentElement);
  const blk = node && node.closest && node.closest('[data-tap]');
  if (!blk || !/\s/.test(t) || t.length > 60) { selBtn.hidden = true; return; }
  selBtn.textContent = `Cari arti: “${t}”`; selBtn.hidden = false;
  selBtn.onclick = () => { const srcEl = blk.closest('[data-src]'); selBtn.hidden = true; addWordModal(t, sentenceOf(blk, t.split(' ')[0]), srcEl ? srcEl.dataset.src : ''); };
}
document.addEventListener('mouseup', () => setTimeout(checkSel, 10));
document.addEventListener('touchend', () => setTimeout(checkSel, 300));
document.addEventListener('selectionchange', () => { if (!String(window.getSelection() || '').trim()) selBtn.hidden = true; });

/* ---------- Fondasi: materi -> pilihan ganda -> esai -> konteks -> jembatan TOEFL ---------- */
const FL = (T.fondasi || []).slice().sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
const FMAP = Object.fromEntries(FL.map(l => [l.id, l]));
const fDone = id => !!(S.found[id] && S.found[id].done);
const fNext = () => FL.find(l => !fDone(l.id));
const fNo = L => +L.id.slice(1);
const fmt = s => esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
const fmtQ = s => esc(s).replace(/_{3,}/g, '<span class="blank"></span>').replace(/\*\*([^*]+)\*\*/g, '<u class="seg">$1</u>');
function fCards(L) {
  const c = [];
  L.slides.forEach((s, si) => {
    c.push({ t: 'learn', si });
    s.mc.forEach((x, i) => c.push({ t: 'q', si, key: `${L.id}:${si}:mc:${i}` }));
    s.es.forEach((x, i) => c.push({ t: 'q', si, key: `${L.id}:${si}:es:${i}` }));
    if (s.ctx) { c.push({ t: 'ctx', si }); (s.ctx.qs || []).forEach((x, i) => c.push({ t: 'q', si, key: `${L.id}:${si}:cq:${i}` })); }
  });
  if ((L.toefl || []).length) { c.push({ t: 'bridge' }); L.toefl.forEach((x, i) => c.push({ t: 'q', key: `${L.id}:t:tf:${i}` })); }
  c.push({ t: 'done' });
  return c;
}
function fItem(key) {
  const [id, si, kind, i] = String(key).split(':'), L = FMAP[id]; if (!L) return null;
  const s = si === 't' ? null : L.slides[+si];
  const x = kind === 'tf' ? (L.toefl || [])[+i] : !s ? null : kind === 'mc' ? s.mc[+i] : kind === 'es' ? s.es[+i] : kind === 'cq' ? s.ctx && (s.ctx.qs || [])[+i] : null;
  return x ? { L, s, x, es: kind === 'es', ctx: kind === 'cq' ? s.ctx : null, toefl: kind === 'tf' } : null;
}
const fMiss = () => Object.keys(S.fmiss).filter(k => S.fmiss[k].last === 0 && fItem(k));
const CONTR = [[/\bcan't\b/g, 'can not'], [/\bcannot\b/g, 'can not'], [/\bwon't\b/g, 'will not'], [/\bshan't\b/g, 'shall not'], [/\bain't\b/g, 'is not'], [/n't\b/g, ' not'], [/'m\b/g, ' am'], [/'re\b/g, ' are'], [/'ve\b/g, ' have'], [/'ll\b/g, ' will'], [/'d\b/g, ' would'], [/\b(he|she|it|that|there|what|who|where|here|how|when|why|this)'s\b/g, '$1 is'], [/\blet's\b/g, 'let us']];
function normAns(s) {
  s = String(s || '').toLowerCase().replace(/[’‘`´]/g, "'").replace(/[“”]/g, '"');
  CONTR.forEach(([r, v]) => { s = s.replace(r, v); });
  return s.replace(/\s*\/\s*/g, ' / ').replace(/[^a-z0-9'\/ ]+/g, ' ').replace(/\s+/g, ' ').trim();
}
let fr = null;
function startLesson(id, task) {
  const L = FMAP[id]; if (!L) { location.hash = '#fondasi'; return; }
  const st = S.found[id] || {}, cards = fCards(L);
  const resume = !st.done && st.ci > 0 && st.ci < cards.length - 1;
  fr = { id, title: `Pelajaran ${fNo(L)}: ${L.title}`, cards, i: resume ? st.ci : 0, res: resume ? Object.assign({}, st.res || {}) : {}, ans: {}, task: task || fr && fr.task || null };
  if (resume) toast(`Melanjutkan dari kartu ${fr.i + 1}`);
  if (location.hash !== '#fondasi-' + id) location.hash = '#fondasi-' + id; else render();
}
function startFReview(keys, title, task) {
  keys = keys.filter(fItem);
  if (!keys.length) { toast('Belum ada soal untuk diulang'); return; }
  fr = { id: 'ulang', title, cards: [...keys.map(key => ({ t: 'q', key })), { t: 'done' }], i: 0, res: {}, ans: {}, task: task || null };
  if (location.hash !== '#fondasi-ulang') location.hash = '#fondasi-ulang'; else render();
}
function fRandomKeys(n) {
  const keys = FL.filter(l => fDone(l.id)).flatMap(l => fCards(l).filter(c => c.t === 'q' && !c.key.includes(':es:')).map(c => c.key));
  const miss = shuffle(keys.filter(k => S.fmiss[k] && S.fmiss[k].n)), rest = shuffle(keys.filter(k => !(S.fmiss[k] && S.fmiss[k].n)));
  return shuffle([...miss.slice(0, Math.ceil(n / 2)), ...rest].slice(0, n));
}
function fRecord(key, ok) {
  if (key in fr.res && fr.id !== 'ulang') return;
  fr.res[key] = ok;
  const m = S.fmiss[key] || { n: 0 };
  S.fmiss[key] = { n: m.n + (ok ? 0 : 1), last: ok ? 1 : 0, t: Date.now() };
  if (fr.id !== 'ulang') { const st = S.found[fr.id] || {}; S.found[fr.id] = Object.assign(st, { ci: fr.i, res: fr.res, t: Date.now() }); }
  touch(1); save();
}
function fGo(d) {
  fr.i = Math.max(0, Math.min(fr.cards.length - 1, fr.i + d));
  if (fr.id !== 'ulang') { const st = S.found[fr.id] || {}; S.found[fr.id] = Object.assign(st, { ci: fr.i, res: fr.res, t: Date.now() }); }
  if (fr.cards[fr.i].t === 'done') fFinish(); else save();
  stopSpeak(); render(); window.scrollTo(0, 0);
}
function fTodayTask() { const t = dayTasks(dayNow()).find(x => x.type === 'fondasi'); return t && !S.tasks[t.key] ? t.key : null; }
function fFinish() {
  const qk = fr.cards.filter(c => c.t === 'q').map(c => c.key), c = qk.filter(k => fr.res[k]).length;
  fr.sum = { c, n: qk.length, miss: qk.filter(k => fr.res[k] === false) };
  if (fr.id !== 'ulang') {
    const st = S.found[fr.id] || {};
    S.found[fr.id] = { done: st.done || today(), best: Math.max(st.best || 0, pct(c, qk.length)), last: [c, qk.length], ci: 0, res: {}, t: Date.now() };
  }
  const tk = fr.task || fTodayTask();
  if (tk && !S.tasks[tk] && (fr.id !== 'ulang' || !fNext())) doneTask(tk);
  fr.task = null; save();
}
function fAnswer(v) {
  const card = fr.cards[fr.i]; if (card.t !== 'q') return;
  const it = fItem(card.key), a = fr.ans[card.key]; if (a && a.done) return;
  if (!it.es) { const ok = v === it.x.a; fr.ans[card.key] = { c: v, ok, done: true }; fRecord(card.key, ok); render(); return; }
  const t = String(v || '').trim();
  if (v !== null && !t) { toast('Tulis jawabanmu dulu'); return; }
  const ok = v !== null && it.x.a.some(x => normAns(x) === normAns(t));
  fr.ans[card.key] = { typed: v === null ? '' : t, ok, done: ok, gave: v === null };
  if (ok) fRecord(card.key, true);
  render();
}
function fJudge(ok) { const k = fr.cards[fr.i].key, a = fr.ans[k]; a.ok = ok; a.done = true; a.self = ok; fRecord(k, ok); render(); }
function ctxHTML(c, src, compact) {
  const body = c.type === 'dialog'
    ? `<div class="dlg">${c.lines.map(l => `<div class="ln ${l[0] === 'M' ? 'm' : 'w'}"><span class="who">${esc(l[1])}</span><div><div data-tap>${tapHTML(l[2])}</div>${compact ? '' : `<div class="trl">${esc(l[3])}</div>`}</div></div>`).join('')}</div>`
    : `<p class="story" data-tap>${tapHTML(c.text)}</p>${compact ? '' : `<details class="trd"><summary class="small">Lihat terjemahan</summary><p class="small">${esc(c.tr)}</p></details>`}`;
  return `<div class="ctx" data-src="${esc(src)}"><div class="row between"><span class="chip red">${c.type === 'dialog' ? 'Percakapan' : 'Cerita pendek'} · ${esc(c.title)}</span><button class="btn sm" data-fctx="1">Putar audio</button></div>${body}</div>`;
}
function fSpeakCtx(c) {
  if (c.type === 'dialog') speak(c.lines.map(l => ({ s: l[0], t: plain(l[2]) })));
  else speak((plain(c.text).match(/[^.!?]+[.!?"”]*/g) || [plain(c.text)]).map(t => ({ s: 'N', t: t.trim() })));
}
function pageFLesson(id) {
  if (!fr || fr.id !== id) { if (id === 'ulang') { location.hash = '#fondasi'; return; } startLesson(id); return; }
  const card = fr.cards[fr.i], L = FMAP[fr.id], nq = fr.cards.filter(c => c.t === 'q').length, dq = Object.keys(fr.res).length;
  const s = L && card.si != null ? L.slides[card.si] : null;
  const src = L ? `Fondasi ${fNo(L)}: ${L.title}` : 'Fondasi';
  const stage = card.t === 'learn' ? 'Materi' : card.t === 'ctx' ? 'Konteks' : card.t === 'bridge' ? 'Jembatan TOEFL' : card.t === 'done' ? 'Selesai' : (() => { const k = card.key.split(':')[2]; return { mc: 'Pilihan ganda', es: 'Esai', cq: 'Soal konteks', tf: 'Gaya soal TOEFL' }[k]; })();
  let html = '';
  if (card.t === 'learn') {
    html = `<div class="qcard slide">${card.si === 0 && L.why ? `<p class="why"><b>Kenapa penting untuk TOEFL?</b> ${esc(L.why)}</p>` : ''}<p class="dayno">Slide ${card.si + 1} dari ${L.slides.length} · ${esc(L.efe)}</p><h2>${esc(s.h)}</h2><p class="sum">${fmt(s.txt)}</p>${s.rule ? `<div class="rule">${fmt(s.rule)}</div>` : ''}<h3 style="margin-top:16px">Contoh</h3><ul class="exs" data-src="${esc(src)}">${s.ex.map(([en, idn]) => `<li><div><div data-tap>${tapHTML(en)}</div><div class="trl">${esc(idn)}</div></div><button class="btn sm ghost" data-fsay="${esc(plain(en))}">Dengar</button></li>`).join('')}</ul><p class="small mute">Ketuk kata yang belum kamu tahu untuk melihat artinya dan menyimpannya ke kartu.</p><div class="qnav"><button class="btn ghost" id="fprev" ${fr.i ? '' : 'disabled'}>Kembali</button><button class="btn pri" id="fnext">Paham, lanjut ke soal</button></div></div>`;
  } else if (card.t === 'ctx') {
    html = `<div class="qcard"><p class="dayno">Slide ${card.si + 1} · konteks</p><h2>Pola ini dalam kehidupan nyata</h2><p class="mute">Putar audionya, baca sambil mendengar, lalu perhatikan bagian yang disorot. Terjemahan ada di bawah setiap baris kalau kamu butuh.</p>${ctxHTML(s.ctx, src)}<div class="qnav"><button class="btn ghost" id="fprev">Kembali</button><button class="btn pri" id="fnext">${(s.ctx.qs || []).length ? 'Jawab pertanyaannya' : 'Lanjut'}</button></div></div>`;
  } else if (card.t === 'bridge') {
    html = `<div class="qcard"><span class="hand">jembatan ke TOEFL</span><h2>Begini pola ini muncul di soal TOEFL</h2><p>${esc(L.why)}</p><p class="mute">Soal berikut memakai kalimat akademik yang lebih panjang. Jangan panik dengan kata sulitnya: cari dulu subjek dan kata kerjanya, lalu pakai aturan yang barusan kamu latih.</p><div class="qnav"><button class="btn ghost" id="fprev">Kembali</button><button class="btn pri" id="fnext">Mulai ${L.toefl.length} soal</button></div></div>`;
  } else if (card.t === 'done') {
    const sm = fr.sum || { c: 0, n: 0, miss: [] }, nx = fNext();
    html = `<div class="qcard"><span class="hand">${fr.id === 'ulang' ? 'ulangan selesai!' : 'pelajaran selesai!'}</span><h2>${sm.c} dari ${sm.n} soal benar${sm.n ? ` (${pct(sm.c, sm.n)}%)` : ''}</h2>${sm.miss.length ? `<p>${sm.miss.length} soal yang salah masuk bank ulangan Fondasi. Ulangi besok atau sekarang sampai benar semua.</p>` : '<p>Semua benar. Polanya mulai menempel!</p>'}${fr.id !== 'ulang' ? '<p class="small mute">Tips: buka bab yang sama di PDF EFE atau tonton videonya di YouTube EFE Indonesia, lalu coba kerjakan exercise di sana tanpa melihat kunci.</p>' : ''}<div class="row" style="margin-top:12px">${sm.miss.length ? '<button class="btn pri" id="frep">Ulang yang salah sekarang</button>' : ''}${nx && fr.id !== nx.id ? `<button class="btn ${sm.miss.length ? '' : 'pri'}" id="fnx">Pelajaran ${fNo(nx)}: ${esc(nx.title)}</button>` : ''}<a class="btn ghost" href="#fondasi">Daftar pelajaran</a><a class="btn ghost" href="#hari-ini">Hari ini</a></div></div>`;
  } else {
    const it = fItem(card.key), x = it.x, a = fr.ans[card.key];
    let pre = '';
    if (it.ctx) pre = ctxHTML(it.ctx, src, true);
    if (it.toefl) pre = `<p><span class="chip warn">Gaya soal TOEFL</span></p>`;
    if (fr.id === 'ulang') pre = `<p class="small mute">${esc(it.L.title)}</p>` + pre;
    let body;
    if (!it.es) {
      body = `<p class="qtext">${fmtQ(x.q)}</p><div class="opts">${x.o.map((o, i) => { let c = ''; if (a) { if (i === x.a) c = 'right'; else if (i === a.c) c = 'wrong'; } return `<button class="opt ${c}" data-fo="${i}" ${a ? 'disabled' : ''}><span class="b">${LET[i]}</span><span>${esc(o)}</span></button>`; }).join('')}</div>${a ? `<div class="fb ${a.ok ? 'ok' : 'bad'}"><b>${a.ok ? 'Benar!' : `Belum tepat. Jawabannya ${LET[x.a]}: ${esc(x.o[x.a])}.`}</b> ${fmt(x.e)}</div>` : ''}`;
    } else {
      const model = `<ul class="model">${x.a.slice(0, 3).map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
      body = `<p class="qtext">${fmtQ(x.q)}</p>${!a || (!a.done && !a.gave && !a.typed) ? `<textarea id="fes" rows="2" placeholder="Tulis jawabanmu dalam bahasa Inggris" autocapitalize="sentences" spellcheck="false"></textarea><div class="row" style="margin-top:10px"><button class="btn pri" id="fchk">Periksa</button><button class="btn ghost" id="fgive">Belum tahu, lihat jawaban</button></div><p class="small mute">Huruf besar/kecil dan tanda titik tidak dihitung. Bentuk singkat seperti don't = do not dianggap sama.</p>`
        : a.ok && !a.self ? `<div class="fb ok"><b>Benar!</b> Jawabanmu: ${esc(a.typed)}${x.a.length > 1 ? `<p class="small">Jawaban lain yang juga diterima:</p>${model}` : ''}<p>${fmt(x.e)}</p></div>`
        : `<div class="fb ${a.done ? (a.ok ? 'ok' : 'bad') : ''}">${a.gave ? '<b>Tidak apa-apa. Pelajari jawabannya:</b>' : `<b>Bandingkan jawabanmu</b><p>Jawabanmu: <i>${esc(a.typed)}</i></p><p class="small">Jawaban contoh:</p>`}${model}<p>${fmt(x.e)}</p>${!a.done ? (a.gave ? '<div class="row"><button class="btn" data-fj="0">Mengerti, lanjut</button></div>' : '<p class="small mute">Aplikasi tidak menemukan jawaban yang sama persis. Kalau artinya sama dan grammarnya benar, nilai sendiri.</p><div class="row"><button class="btn" data-fj="0">Jawabanku salah, aku mengerti</button><button class="btn" data-fj="1">Jawabanku juga benar</button></div>') : `<p class="small"><b>${a.ok ? 'Dihitung benar.' : 'Dihitung salah, masuk bank ulangan.'}</b></p>`}</div>`}`;
    }
    const done = a && a.done;
    html = `<div class="qcard">${pre}${body}<div class="qnav"><button class="btn ghost" id="fprev" ${fr.i ? '' : 'disabled'}>Kembali</button><button class="btn pri" id="fnext" ${done ? '' : 'disabled'}>Lanjut</button></div></div>`;
  }
  view.innerHTML = `<div class="qtop"><div><div class="t">${esc(fr.title)}</div><div class="small mute">${esc(stage)} · kartu ${fr.i + 1} dari ${fr.cards.length} · ${dq}/${nq} soal dijawab</div></div><div class="row"><a class="btn sm ghost" href="#fondasi">Keluar</a></div><div class="fbar"><i style="width:${pct(fr.i, fr.cards.length - 1)}%"></i></div></div><div class="qwrap" style="max-width:820px">${html}</div>`;
  const on = (sel, fn) => { const el = $(sel); if (el) el.onclick = fn; };
  on('#fnext', () => fGo(1)); on('#fprev', () => fGo(-1));
  on('#fchk', () => fAnswer($('#fes').value)); on('#fgive', () => fAnswer(null));
  on('#frep', () => startFReview(fr.sum.miss, 'Ulang soal yang salah'));
  on('#fnx', () => startLesson(fNext().id));
  view.querySelectorAll('[data-fo]').forEach(b => b.onclick = () => fAnswer(+b.dataset.fo));
  view.querySelectorAll('[data-fj]').forEach(b => b.onclick = () => fJudge(b.dataset.fj === '1'));
  view.querySelectorAll('[data-fsay]').forEach(b => b.onclick = () => speak([{ s: 'W', t: b.dataset.fsay }]));
  view.querySelectorAll('[data-fctx]').forEach(b => b.onclick = () => fSpeakCtx(s ? s.ctx : fItem(card.key).ctx));
  const ta = $('#fes'); if (ta) { ta.focus(); ta.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); fAnswer(ta.value); } }; }
}
document.addEventListener('keydown', e => {
  if (!fr || !location.hash.startsWith('#fondasi-') || e.target.matches('input,select,textarea') || $('#modal').hidden === false) return;
  const card = fr.cards[fr.i], k = e.key.toUpperCase(), i = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : LET.indexOf(k);
  if (e.key === 'Enter') { const b = $('#fnext'); if (b && !b.disabled) fGo(1); }
  else if (i >= 0 && k.length === 1 && card.t === 'q' && !fItem(card.key).es && !fr.ans[card.key]) fAnswer(i);
});
function pageFondasi() {
  const done = FL.filter(l => fDone(l.id)).length, miss = fMiss().length, nx = fNext();
  const all = Object.values(S.fmiss), acc = all.length ? pct(all.filter(m => m.last).length, all.length) : null;
  const card = L => {
    const st = S.found[L.id] || {}, n = fCards(L).filter(c => c.t === 'q').length;
    const status = st.done ? `<span class="chip ok">selesai${st.last ? ` · ${st.last[0]}/${st.last[1]}` : ''}</span>` : st.ci ? '<span class="chip warn">sedang dipelajari</span>' : nx && nx.id === L.id ? '<span class="chip red">berikutnya</span>' : '';
    return `<div class="lcard ${st.done ? 'done' : ''}"><div class="row between"><span class="num">${fNo(L)}</span>${status}</div><h3>${esc(L.title)}</h3><p class="small mute">${esc(L.efe)} · ${L.slides.length} slide · ${n} soal</p><button class="btn sm ${nx && nx.id === L.id ? 'pri' : ''}" data-flesson="${L.id}">${st.done ? 'Ulangi' : st.ci ? 'Lanjutkan' : 'Mulai'}</button></div>`;
  };
  const lv = n => FL.filter(l => l.lv === n);
  view.innerHTML = `<section class="band"><h1>Fondasi bahasa Inggris</h1><span class="hand">pelan-pelan, sampai menempel</span><p class="goal">Grammar dasar sebelum TOEFL, mengikuti urutan materi EFE Level 1 dan 2. Setiap slide: baca materi singkat, langsung latihan pilihan ganda dan esai, lalu lihat pola itu dipakai dalam percakapan atau cerita. Di akhir setiap pelajaran ada soal gaya TOEFL supaya kamu lihat hubungannya.</p>
  <div class="facts" style="max-width:760px"><div class="fact"><b>${done}/${FL.length}</b><span>pelajaran selesai</span></div><div class="fact"><b>${miss}</b><span>soal di bank ulangan</span></div><div class="fact"><b>${acc == null ? '–' : acc + '%'}</b><span>soal fondasi terakhir benar</span></div></div></section>
  ${!FL.length ? '<div class="notice">Data pelajaran Fondasi belum ditemukan.</div>' : ''}
  <div class="grid2"><div>${nx ? `<div class="next"><p class="dayno">Pelajaran berikutnya</p><h2>${fNo(nx)}. ${esc(nx.title)}</h2><p class="small mute">${esc(nx.efe)}</p><p>${esc(nx.why)}</p><div class="row" style="margin-top:10px"><button class="btn pri" data-flesson="${nx.id}">${(S.found[nx.id] || {}).ci ? 'Lanjutkan' : 'Mulai'}</button></div></div>` : `<div class="next done"><span class="hand">semua pelajaran selesai!</span><p>Sekarang rutin ulang bank soal yang salah dan review acak supaya tidak lupa.</p></div>`}
  ${[1, 2].map(n => lv(n).length ? `<h2 style="margin:26px 0 12px">Level ${n}</h2><div class="lgrid">${lv(n).map(card).join('')}</div>` : '').join('')}</div>
  <div><div class="card"><h3>Ulangan</h3><p class="small mute">Soal yang pernah salah dikumpulkan di bank ulangan. Ulangi sampai benar supaya polanya menempel.</p><div class="row" style="margin-top:10px"><button class="btn pri" id="frm" ${miss ? '' : 'disabled'}>Ulang yang salah (${miss})</button><button class="btn" id="frr" ${done ? '' : 'disabled'}>Review acak 10 soal</button></div></div>
  <div class="card"><h3>Alur satu pelajaran</h3><ol class="steps"><li><b>Materi</b>: baca penjelasan dan contoh, tekan Dengar untuk pelafalan.</li><li><b>Pilihan ganda</b>: jawab, baca pembahasan walaupun benar.</li><li><b>Esai</b>: tulis sendiri kalimatnya. Menulis membuat pola lebih menempel daripada memilih.</li><li><b>Konteks</b>: percakapan atau cerita pendek yang memakai pola itu.</li><li><b>Jembatan TOEFL</b>: 2 soal gaya TOEFL dari pola yang sama.</li></ol></div>
  <div class="card"><h3>Dipadukan dengan PDF EFE</h3><p class="small">Setelah selesai satu pelajaran di sini, buka bab yang sama di PDF EFE (tertulis di kartu pelajaran) dan kerjakan exercise-nya. Kalau masih bingung, tonton penjelasan bab itu di YouTube EFE Indonesia.</p></div></div></div>`;
  view.querySelectorAll('[data-flesson]').forEach(b => b.onclick = () => startLesson(b.dataset.flesson));
  const a = $('#frm'); if (a) a.onclick = () => startFReview(shuffle(fMiss()).slice(0, 20), 'Ulang soal Fondasi yang salah');
  const b = $('#frr'); if (b) b.onclick = () => startFReview(fRandomKeys(10), 'Review acak Fondasi');
}

/* ---------- Baca: rak buku + pembaca dengan kata yang bisa diketuk ---------- */
// File buku disimpan di IndexedDB perangkat ini (terlalu besar untuk disinkron). Judul, halaman terakhir,
// dan menit membaca ikut tersinkron ke akun.
const idb = (() => {
  let p;
  const open = () => p || (p = new Promise((ok, no) => { const r = indexedDB.open('toefl30-files', 1); r.onupgradeneeded = () => r.result.createObjectStore('files'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
  const tx = (mode, fn) => open().then(db => new Promise((ok, no) => { const t = db.transaction('files', mode), r = fn(t.objectStore('files')); t.oncomplete = () => ok(r && r.result); t.onerror = () => no(t.error); }));
  return { get: k => tx('readonly', s => s.get(k)), set: (k, v) => tx('readwrite', s => s.put(v, k)), del: k => tx('readwrite', s => s.delete(k)) };
})();
const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
async function pdfLib() {
  if (!window.pdfjsLib) {
    await loadScript(PDFJS + 'pdf.min.js');
    // worker dari domain lain diblokir browser, jadi dibungkus blob lokal yang memanggil importScripts
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = URL.createObjectURL(new Blob([`importScripts(${JSON.stringify(PDFJS + 'pdf.worker.min.js')});`], { type: 'text/javascript' }));
  }
  return window.pdfjsLib;
}
const bookList = () => Object.keys(S.books || {}).filter(id => S.books[id] && !S.books[id].del).sort((a, b) => (S.books[b].t || 0) - (S.books[a].t || 0));
const cleanTitle = n => String(n).replace(/\.(pdf|txt)$/i, '').replace(/[_ ]*\(?z[-_ ]?library.*$/i, '').replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim() || 'Buku tanpa judul';
function paginate(text) {
  const paras = String(text).replace(/\r/g, '').split(/\n\s*\n/).map(p => p.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean), pages = [];
  let cur = [];
  paras.forEach(p => { if (cur.join(' ').length + p.length > 1600 && cur.length) { pages.push(cur); cur = []; } cur.push(p); });
  if (cur.length) pages.push(cur);
  return pages.length ? pages : [['(teks kosong)']];
}
async function addBookFile(f) {
  if (!f) return;
  const id = 'b' + Date.now().toString(36), isPdf = /pdf$/i.test(f.type) || /\.pdf$/i.test(f.name);
  toast('Menyiapkan buku…');
  try {
    let pages;
    if (isPdf) {
      const buf = await f.arrayBuffer(), lib = await pdfLib();
      const doc = await lib.getDocument({ data: buf.slice(0) }).promise; pages = doc.numPages; doc.destroy();
      await idb.set(id, new Blob([buf], { type: 'application/pdf' }));
    } else { const text = await f.text(); pages = paginate(text).length; await idb.set(id, text); }
    S.books[id] = { title: cleanTitle(f.name), kind: isPdf ? 'pdf' : 'text', pages, page: 1, mins: 0, added: today(), t: Date.now() };
    save(); location.hash = '#baca-' + id;
  } catch (e) { toast('Buku gagal dibuka. Pastikan file PDF/TXT dan ada koneksi internet untuk pembuka PDF.'); }
}
async function addBookText(title, text) {
  if (!text.trim()) return toast('Tempel teksnya dulu');
  const id = 'b' + Date.now().toString(36);
  await idb.set(id, text);
  S.books[id] = { title: title.trim() || 'Teks ' + fmtDate(today()), kind: 'text', pages: paginate(text).length, page: 1, mins: 0, added: today(), t: Date.now() };
  save(); location.hash = '#baca-' + id;
}
function bookWordsHTML() {
  const b = rd && S.books[rd.id]; if (!b) return '';
  const ws = myWordList().filter(w => (S.words[w].src || '').startsWith(b.title)).slice(0, 30);
  return ws.length ? ws.map(w => `<button class="chip" data-vw="${esc(w)}">${esc(w)} · ${esc(S.words[w].m)}</button>`).join(' ') : '<span class="small mute">Belum ada kata yang disimpan dari buku ini.</span>';
}
function pageBaca() {
  const ids = bookList(), mt = Math.round(S.read[today()] || 0), tot = Math.round(Object.values(S.read).reduce((s, v) => s + v, 0));
  const fromBooks = myWordList().filter(w => ids.some(id => (S.words[w].src || '').startsWith(S.books[id].title))).length;
  view.innerHTML = `<section class="band"><h1>Membaca</h1><span class="hand">sedikit tiap hari, lama-lama terbiasa</span><p class="goal">Baca 10–15 menit sehari dari buku level rendah. Tujuannya membiasakan mata dan otak dengan bahasa Inggris, bukan menerjemahkan semuanya. Ketuk kata yang menghalangi pemahaman atau muncul berulang, simpan 5–8 kata per sesi, sisanya tebak dari konteks.</p>
  <div class="facts" style="max-width:760px"><div class="fact"><b>${mt} mnt</b><span>membaca hari ini (target 15)</span></div><div class="fact"><b>${tot} mnt</b><span>total waktu membaca</span></div><div class="fact"><b>${fromBooks}</b><span>kata disimpan dari buku</span></div></div></section>
  <div class="grid2"><div class="card"><h2>Rak bukuku</h2>${ids.length ? `<div class="shelf">${ids.map(id => { const b = S.books[id]; return `<div class="book"><div><b>${esc(b.title)}</b><div class="small mute">${b.kind === 'pdf' ? 'PDF' : 'Teks'} · halaman ${b.page} dari ${b.pages} · ${Math.round(b.mins || 0)} menit dibaca</div><div class="pbar"><i style="width:${pct(b.page, b.pages)}%"></i></div></div><div class="row"><a class="btn sm pri" href="#baca-${id}">${b.page > 1 ? 'Lanjut baca' : 'Mulai baca'}</a><button class="btn sm ghost" data-bren="${id}">Ubah judul</button><button class="btn sm ghost" data-bdel="${id}">Hapus</button></div></div>`; }).join('')}</div>` : '<p class="mute">Rak masih kosong. Tambahkan buku PDF atau tempel teks di sebelah.</p>'}</div>
  <div><div class="card"><h3>Tambah buku</h3><p class="small mute">PDF atau TXT dari perangkatmu. File disimpan di perangkat ini saja (tidak diunggah). Di HP, tambahkan file yang sama sekali lagi; halaman terakhir tetap tersinkron.</p><label class="btn pri" style="margin-top:10px">Pilih file PDF / TXT<input type="file" id="bfile" accept=".pdf,.txt,application/pdf,text/plain" hidden></label></div>
  <div class="card"><h3>Tempel teks</h3><p class="small mute">Untuk artikel, cerita pendek, atau subtitle film.</p><div style="display:grid;gap:10px;margin-top:10px"><input type="text" id="btitle" placeholder="Judul"><textarea id="btext" rows="4" placeholder="Tempel teks bahasa Inggris di sini"></textarea><button class="btn" id="bpaste">Simpan sebagai bacaan</button></div></div>
  <div class="card"><h3>Kata dari film</h3><p class="small">Saat menonton, catat kata asing lewat tombol <b>+ Kata</b> di bagian atas layar. Isi sumbernya dengan judul film supaya kamu ingat konteksnya.</p></div></div></div>`;
  $('#bfile').onchange = e => addBookFile(e.target.files[0]);
  $('#bpaste').onclick = () => addBookText($('#btitle').value, $('#btext').value);
  view.querySelectorAll('[data-bdel]').forEach(b => b.onclick = () => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Klik lagi untuk hapus'; return; } const id = b.dataset.bdel; S.books[id] = { del: true, t: Date.now() }; idb.del(id).catch(() => { }); if (rd && rd.id === id) rd = null; save(); render(); });
  view.querySelectorAll('[data-bren]').forEach(b => b.onclick = () => { const id = b.dataset.bren; modal(`<h2>Ubah judul</h2><div class="row" style="margin-top:12px"><input type="text" id="bnt" value="${esc(S.books[id].title)}" style="flex:1"><button class="btn pri" id="bns">Simpan</button></div><p class="small mute">Judul dipakai sebagai sumber kata yang kamu simpan dari buku ini.</p>`); $('#bns').onclick = () => { const t = $('#bnt').value.trim(); if (t) { S.books[id].title = t; S.books[id].t = Date.now(); save(); } closeModal(); render(); }; });
}
let rd = null, rmode = 'both';
try { rmode = localStorage.getItem('toefl30.rmode') || 'both'; } catch (e) { }
async function openBook(id) {
  if (rd && rd.id === id && (rd.doc || rd.pages || rd.missing)) return rd;
  if (rd && rd.doc) try { rd.doc.destroy(); } catch (e) { }
  rd = { id, loading: true };
  const data = await idb.get(id).catch(() => null);
  if (!rd || rd.id !== id) return null;
  if (!data) { rd = { id, missing: true }; return rd; }
  if (S.books[id].kind === "pdf") { const lib = await pdfLib(); const doc = await lib.getDocument({ data: await data.arrayBuffer() }).promise; rd = { id, doc, n: doc.numPages }; }
  else { const pages = paginate(data); rd = { id, pages, n: pages.length }; }
  return rd;
}
function pageReader(id) {
  const b = S.books[id]; if (!b || b.del) { location.hash = '#baca'; return; }
  view.innerHTML = `<div class="qtop rtop"><div><div class="t">${esc(b.title)}</div><div class="small mute">Membaca hari ini: <b id="rmin">${Math.round(S.read[today()] || 0)}</b> menit · target 15</div></div>
  <div class="row"><button class="btn sm" id="rp">‹</button><span class="small"><input type="number" id="rpg" min="1" max="${b.pages}" value="${b.page}" style="width:4.6em;min-height:36px"> / ${b.pages}</span><button class="btn sm" id="rn">›</button>${b.kind === 'pdf' ? `<select id="rmode" style="min-height:36px"><option value="both" ${rmode === 'both' ? 'selected' : ''}>Halaman + teks</option><option value="page" ${rmode === 'page' ? 'selected' : ''}>Halaman asli</option><option value="text" ${rmode === 'text' ? 'selected' : ''}>Teks saja</option></select>` : ''}${lgBack ? `<a class="btn sm pri" href="${esc(lgBack)}">‹ Kembali ke materi ${esc(lgBack.slice(7))}</a>` : ''}<a class="btn sm ghost" href="#baca">Rak</a></div></div>
  <div class="reader ${b.kind === 'pdf' ? 'm-' + rmode : 'm-text'}" id="reader"><div class="rpage" id="rpage"><p class="mute">Membuka buku…</p></div><div class="rtext card" id="rtext" data-src="${esc(b.title)} hal. ${b.page}"><p class="mute">Memuat teks…</p></div></div>
  <div class="card" style="margin-top:16px"><div class="row between"><h3>Kata dari buku ini</h3><div class="row"><input type="text" id="rq" placeholder="cari kata/frasa" autocomplete="off" autocapitalize="off" spellcheck="false" style="min-height:38px"><button class="btn sm" id="rqb">Cari arti</button><button class="btn sm pri" id="rdone">Selesai membaca hari ini</button></div></div><div class="row" id="bwords" style="margin-top:10px"></div></div>`;
  const go = p => { p = Math.max(1, Math.min(b.pages, p | 0 || 1)); if (p === b.page && rd && rd.drawn === p) return; b.page = p; b.t = Date.now(); save(); $('#rpg').value = p; drawPage(); window.scrollTo(0, 0); };
  $('#rp').onclick = () => go(b.page - 1); $('#rn').onclick = () => go(b.page + 1);
  $('#rpg').onchange = e => go(+e.target.value);
  const md = $('#rmode'); if (md) md.onchange = e => { rmode = e.target.value; try { localStorage.setItem('toefl30.rmode', rmode); } catch (x) { } $('#reader').className = 'reader m-' + rmode; drawPage(); };
  $('#rqb').onclick = () => addWordModal($('#rq').value, '', `${b.title} hal. ${b.page}`);
  $('#rq').onkeydown = e => { if (e.key === 'Enter') addWordModal(e.target.value, '', `${b.title} hal. ${b.page}`); };
  $('#rdone').onclick = () => { const t = dayTasks(dayNow()).find(x => x.type === 'baca'); if (t && !S.tasks[t.key]) { doneTask(t.key); save(); } else toast('Catatan membaca hari ini tersimpan'); location.hash = '#hari-ini'; };
  drawPage().catch(e => { console.error('drawPage', e); const el = $('#rpage'); if (el) el.innerHTML = `<p class="notice">Halaman gagal ditampilkan: ${esc(e && e.message || e)}</p>`; });
}
async function drawPage() {
  const id = (location.hash.match(/^#baca-(.+)$/) || [])[1], b = S.books[id]; if (!b) return;
  const pg = $('#rpage'), tx = $('#rtext');
  let r;
  try { r = await openBook(id); } catch (e) { pg.innerHTML = '<p class="notice">Buku gagal dibuka. Pembuka PDF butuh internet saat pertama kali dipakai.</p>'; return; }
  if (!r || !$('#rpage')) return;
  $('#bwords').innerHTML = bookWordsHTML();
  if (r.missing) {
    pg.innerHTML = `<div class="notice">File buku ini belum ada di perangkat ini (misalnya kamu menambahkannya di perangkat lain). Pilih file yang sama untuk melanjutkan dari halaman ${b.page}.</div><label class="btn pri" style="margin-top:12px">Pilih file<input type="file" id="rfix" hidden accept=".pdf,.txt"></label>`;
    tx.innerHTML = '';
    $('#rfix').onchange = async e => { const f = e.target.files[0]; if (!f) return; await idb.set(id, b.kind === 'pdf' ? new Blob([await f.arrayBuffer()], { type: 'application/pdf' }) : await f.text()); rd = null; drawPage(); };
    return;
  }
  const p = Math.min(b.page, r.n); tx.dataset.src = `${b.title} hal. ${p}`; r.drawn = p;
  if (r.pages) { pg.innerHTML = ''; tx.innerHTML = r.pages[p - 1].map(x => `<p data-tap>${tapHTML(x)}</p>`).join('') + tapHint(); return; }
  const page = await r.doc.getPage(p);
  // teks dan gambar halaman dimuat terpisah, supaya teks tetap muncul walau gambar halaman lambat
  const pText = rmode === 'page' ? Promise.resolve(tx.innerHTML = '') : page.getTextContent().then(tc => {
    let s = ''; tc.items.forEach(it => { s += it.str; if (it.hasEOL) s += '\n'; });
    const paras = s.replace(/-\n(?=[a-z])/g, '').split(/\n\s*\n/).map(x => x.replace(/\s*\n\s*/g, ' ').replace(/\s+/g, ' ').trim()).filter(x => /[a-z]{2}/i.test(x));
    if (S.books[id].page !== p || !$('#rtext')) return;
    tx.innerHTML = paras.length ? paras.map(x => `<p data-tap>${tapHTML(x)}</p>`).join('') + tapHint() : '<p class="mute">Halaman ini tidak punya teks yang bisa dibaca aplikasi (misalnya halaman gambar). Kalau ada kata asing, ketik di kotak cari di bawah.</p>';
  });
  if (rmode !== 'text') {
    const w = Math.max(280, pg.clientWidth - 2), vp1 = page.getViewport({ scale: 1 }), sc = w / vp1.width, dpr = Math.min(2, window.devicePixelRatio || 1);
    const vp = page.getViewport({ scale: sc * dpr }), cv = document.createElement('canvas');
    cv.width = vp.width; cv.height = vp.height; cv.style.width = w + 'px'; cv.style.height = (vp.height / dpr) + 'px';
    pg.innerHTML = '<p class="mute">Menggambar halaman…</p>';
    // intent 'print' tidak menunggu requestAnimationFrame, jadi tetap jalan di tab/panel yang tidak sedang digambar
    await page.render({ canvasContext: cv.getContext('2d'), viewport: vp, intent: 'print' }).promise;
    if (S.books[id].page === p && $('#rpage')) { pg.innerHTML = ''; pg.appendChild(cv); }
  } else pg.innerHTML = '';
  await pText;
}
const tapHint = () => '<p class="small mute">Ketuk kata untuk melihat artinya. Blok beberapa kata (frasa) lalu tekan tombol Cari arti di bawah layar. Teks diambil otomatis dari PDF, jadi kadang ada huruf yang keliru; cocokkan dengan halaman aslinya.</p>';
// hitung menit membaca: hanya saat halaman pembaca terbuka dan ada gerakan dalam 3 menit terakhir
let rdAct = Date.now(), rdSec = 0;
['scroll', 'click', 'keydown', 'touchstart', 'mousemove', 'wheel'].forEach(ev => document.addEventListener(ev, () => { rdAct = Date.now(); }, { passive: true }));
setInterval(() => {
  if (!location.hash.startsWith('#baca-') || document.hidden || Date.now() - rdAct > 180000) return;
  if (++rdSec < 60) return;
  rdSec = 0;
  const k = today(); S.read[k] = (S.read[k] || 0) + 1;
  const b = rd && S.books[rd.id]; if (b) { b.mins = (b.mins || 0) + 1; b.t = Date.now(); }
  touch(1);
  if (S.read[k] >= 10) { const t = dayTasks(dayNow()).find(x => x.type === 'baca'); if (t && !S.tasks[t.key]) doneTask(t.key); }
  save(); const el = $('#rmin'); if (el) el.textContent = Math.round(S.read[k]);
}, 1000);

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
  return `<div class="next"><p class="dayno">Langkah ${i + 1} dari ${t.length} · ±${x.min} menit</p><h2>${esc(x.label)}</h2><p class="small mute">${esc(x.sub)}</p><p>${esc(x.how)}</p><div class="row" style="margin-top:12px"><button class="btn pri" data-run="${esc(x.key)}" data-day="${day}">Kerjakan sekarang</button><button class="btn ghost" data-ck="${esc(x.key)}">Sudah, tandai selesai</button></div><p class="small mute" style="margin-top:10px">Total hari ini ±${tot} menit. Waktu sempit? Kerjakan minimal kosakata, Fondasi, dan membaca 10 menit. Tanaman tetap tersiram.</p></div>`;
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
  const order = [['Kosakata', '10 menit', 'Kuis kartu kata: ingat dulu, baru buka pilihan. Kata simpanan dari buku dan film ikut muncul di sini.'], ['Fondasi', '25 menit', 'Satu pelajaran grammar dasar (urutan EFE Level 1 lalu 2): slide, pilihan ganda, esai, lalu percakapan/cerita.'], ['Materi TOEFL', '15 menit', 'Baca catatan skill hari ini, salin 1 pola ke buku.'], ['Video', '20 menit', 'Tonton 1 video, pause dan coba soal contohnya.'], ['Latihan', '20–40 menit', 'Kerjakan drill mode latihan, baca semua pembahasan.'], ['Bank kesalahan', '10 menit', 'Ulangi soal yang salah (muncul di hari review).'], ['Membaca santai', '15 menit', 'Baca buku level rendah di menu Baca. Ketuk kata asing dan simpan ke kartu. Selesai otomatis setelah 10 menit.']];
  view.innerHTML = `<section class="band"><h1>Panduan belajar</h1><span class="hand">ikuti urutannya, sisanya biar aplikasi yang atur</span><p class="goal">Kamu tidak perlu memikirkan harus belajar apa. Setiap hari cukup buka halaman Hari ini dan ikuti kartu Langkah berikutnya.</p></section>
  <div class="grid2"><div class="card"><h2>Urutan setiap hari</h2><ol class="steps big">${order.map(o => `<li><b>${o[0]}</b> <span class="chip">${o[1]}</span><br><span class="mute">${o[2]}</span></li>`).join('')}</ol><p class="small mute">Di hari simulasi penuh, Fondasi diliburkan: kosakata, simulasi, lalu membaca santai. Total ±2–2,5 jam per hari.</p></div>
  <div><div class="card"><h3>Versi minimum (hari berat)</h3><p>Kalau hanya punya 40 menit: kerjakan <b>kosakata</b>, <b>Fondasi</b>, dan <b>membaca 10 menit</b>. Selama dasarmu belum kuat, ketiganya lebih penting daripada drill TOEFL. Tanaman tetap tersiram.</p></div>
  <div class="card"><h3>Fondasi dulu, TOEFL tetap jalan</h3><p>Pelajaran Fondasi mengikuti urutan PDF EFE: Level 1 (pronoun sampai present perfect) lalu Level 2 (passive voice, relative pronoun, short answer), ditutup Jurus S-V untuk membedah kalimat panjang. Satu pelajaran per hari, jadi selesai dalam ±3 minggu. Soal yang salah masuk bank ulangan Fondasi.</p></div>
  <div class="card"><h3>Kata dari buku & film</h3><p>Tekan <b>+ Kata</b> di bagian atas layar kapan saja, atau ketuk kata di menu Baca dan di pelajaran Fondasi. Artinya dicari otomatis (butuh internet), lalu kata masuk dek kartu dan muncul di sesi kosakata hari itu juga.</p></div>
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
  const later = f => { for (const k of new Set([...Object.keys(a[f] || {}), ...Object.keys(b[f] || {})])) { const x = (a[f] || {})[k], y = (b[f] || {})[k]; o[f][k] = !x ? y : !y ? x : (y.t || 0) > (x.t || 0) ? y : x; } };
  ['fmiss', 'words', 'books'].forEach(later);
  for (const k of new Set([...Object.keys(a.found || {}), ...Object.keys(b.found || {})])) { const x = (a.found || {})[k], y = (b.found || {})[k]; const n = !x ? y : !y ? x : (y.t || 0) > (x.t || 0) ? y : x; o.found[k] = Object.assign({}, n, { done: (x && x.done) || (y && y.done) || null, best: Math.max((x && x.best) || 0, (y && y.best) || 0) }); }
  for (const k of new Set([...Object.keys(a.read || {}), ...Object.keys(b.read || {})])) o.read[k] = Math.max((a.read || {})[k] || 0, (b.read || {})[k] || 0);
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
      if (!['#kuis', '#pengaturan', '#kosakata'].includes(location.hash) && !/^#(fondasi|baca|skill)-/.test(location.hash) && $('#modal').hidden) render();
    }, e => setSync('Sinkron terputus: ' + e.code));
  } catch (e) { setSync('Gagal sinkron: ' + (e.code || e.message)); }
}
function pushNow() {
  if (!sync.ref || !sync.on) return Promise.resolve();
  clearTimeout(sync.timer);
  setSync('Mengirim…');
  return sync.ref.set({ data: JSON.stringify(S), at: Date.now(), dev: DEV }, { merge: true })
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
  else if (d.vw) vocabModal(d.vw);
  else if (d.say && VMAP[d.say]) speak([{ s: 'W', t: VMAP[d.say][0] }, ...(VMAP[d.say][3] ? [{ s: 'W', t: VMAP[d.say][3] }] : [])]);
  else if (d.wedit) addWordModal(d.wedit, '', '', true);
  else if (d.addw) addWordModal('');
});
document.addEventListener('keydown', e => {
  if (location.hash !== '#kuis' || !ses || e.target.matches('input,select,textarea')) return;
  const k = e.key.toUpperCase(), i = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : LET.indexOf(k);
  if (i >= 0 && k.length === 1 && ses.parts[ses.pi].start) answer(i);
  else if (e.key === 'Enter' && $('#next') && !$('#next').disabled) next();
});
document.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
if (ses && !location.hash) location.hash = '#kuis';
if (!S.settings.fFrom) { S.settings.fFrom = dayNow(); save(); }
$('#addW').onclick = () => addWordModal('');
render();
if (!S.guideSeen) welcome();
initSync();
}
