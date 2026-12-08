// Roadmap 30 hari TOEFL ITP (Listening, Structure & Written Expression, Reading).
// Urutan mengikuti pola buku Longman (skill demi skill) dan Barron's (diagnostik -> skill -> simulasi).
// drill: sec = la (Listening Part A), lbc (Listening Part B/C), s (Structure), w (Written Expression), r (Reading passage)
//        skills = daftar tag skill, atau "weak" = otomatis ambil skill terlemahmu, atau null = campur
//        n = jumlah soal (untuk r & lbc: jumlah bacaan/percakapan)
window.TOEFL = window.TOEFL || {};
TOEFL.roadmap = [
  // ===== MINGGU 1 — Fondasi: kalimat inti + Listening Part A =====
  { d: 1, w: 1, title: "Tes diagnostik & kenali format", goal: "Tahu posisi awalmu. Kerjakan tanpa kamus, jujur dengan waktu.",
    learn: [], mock: "mini", vocab: true,
    note: "TOEFL ITP: Listening 50 soal (35 menit), Structure 40 soal (25 menit), Reading 50 soal (55 menit). Skor 310–677. Catat skor diagnostikmu, itu titik nolmu." },
  { d: 2, w: 1, title: "Subjek & kata kerja + fokus kalimat kedua", goal: "Setiap klausa wajib punya subjek dan kata kerja. Di Part A, jawaban hampir selalu ada di ucapan orang kedua.",
    learn: ["S1", "L1"], drill: [{ sec: "s", skills: ["S1"], n: 6 }, { sec: "la", skills: ["L1"], n: 6 }], vocab: true },
  { d: 3, w: 1, title: "Appositive & reduced clause + bunyi mirip", goal: "Kenali frasa -ing/-ed yang menempel ke kata benda. Jangan pilih jawaban yang bunyinya mirip dengan yang kamu dengar.",
    learn: ["S2", "L2"], drill: [{ sec: "s", skills: ["S2"], n: 6 }, { sec: "la", skills: ["L2"], n: 6 }], vocab: true },
  { d: 4, w: 1, title: "Noun clause & adjective clause + ungkapan negatif", goal: "what/that/whether sebagai subjek atau objek; who/which/whose menerangkan kata benda. Pahami makna 'hardly', 'not un-'.",
    learn: ["S3", "S4", "L3"], drill: [{ sec: "s", skills: ["S3", "S4"], n: 10 }, { sec: "la", skills: ["L3"], n: 6 }], vocab: true },
  { d: 5, w: 1, title: "Adverb clause & connector + saran/niat", goal: "Bedakan although (klausa) dan despite (frasa). Tangkap 'Why don't you...' sebagai saran.",
    learn: ["S5", "L4"], drill: [{ sec: "s", skills: ["S5"], n: 6 }, { sec: "la", skills: ["L4"], n: 6 }], vocab: true },
  { d: 6, w: 1, title: "Inversi + idiom", goal: "Setelah kata negatif di awal kalimat (Seldom, Not until), susunan jadi seperti kalimat tanya. Hafalkan idiom percakapan kampus.",
    learn: ["S6", "L5"], drill: [{ sec: "s", skills: ["S6"], n: 6 }, { sec: "la", skills: ["L5"], n: 6 }], vocab: true },
  { d: 7, w: 1, title: "Review minggu 1", goal: "Ulangi semua soal yang salah, lalu kuis campuran. Target: akurasi Structure ≥ 60%.",
    learn: [], review: true, drill: [{ sec: "s", skills: ["S1", "S2", "S3", "S4", "S5", "S6"], n: 15 }, { sec: "la", skills: ["L1", "L2", "L3", "L4", "L5"], n: 10 }], vocab: true },

  // ===== MINGGU 2 — Structure lanjut + Written Expression + Listening lanjut =====
  { d: 8, w: 2, title: "Paralel & perbandingan + inferensi", goal: "Unsur yang dihubungkan and/but harus sejenis. Di Listening, tebak lokasi/profesi dari petunjuk kata.",
    learn: ["S7", "S8", "L6"], drill: [{ sec: "s", skills: ["S7", "S8"], n: 10 }, { sec: "la", skills: ["L6"], n: 6 }], vocab: true },
  { d: 9, w: 2, title: "Pasif & bentuk kata kerja + setuju/tidak setuju", goal: "be + V3 untuk pasif; modal + V1; have + V3. 'So do I' = setuju, 'I couldn't agree more' = sangat setuju.",
    learn: ["S9", "S10", "L7"], drill: [{ sec: "s", skills: ["S9", "S10"], n: 10 }, { sec: "la", skills: ["L7"], n: 6 }], vocab: true },
  { d: 10, w: 2, title: "Written Expression: agreement & paralel + pengandaian", goal: "Cari subjek sebenarnya (abaikan frasa preposisi di tengah). 'If only I had...' artinya kenyataannya tidak.",
    learn: ["W1", "W2", "L8"], drill: [{ sec: "w", skills: ["W1", "W2"], n: 10 }, { sec: "la", skills: ["L8"], n: 6 }], vocab: true },
  { d: 11, w: 2, title: "WE: perbandingan, tense, pasif", goal: "Periksa bentuk 'more + adj' vs '-er', 'than' vs 'as', V3 setelah have/be.",
    learn: ["W3", "W4", "W5"], drill: [{ sec: "w", skills: ["W3", "W4", "W5"], n: 12 }, { sec: "la", skills: null, n: 8 }], vocab: true },
  { d: 12, w: 2, title: "WE: kata benda & pronoun + Part B", goal: "Countable/uncountable, 'one of the + plural'. Pronoun harus cocok jumlah dan kasus. Mulai percakapan panjang.",
    learn: ["W6", "W7", "L9"], drill: [{ sec: "w", skills: ["W6", "W7"], n: 10 }, { sec: "lbc", skills: null, n: 2 }], vocab: true },
  { d: 13, w: 2, title: "WE: adjektiva/adverbia & word form + Part C", goal: "Adjektiva menerangkan kata benda, adverbia menerangkan kata kerja/adjektiva. Untuk kuliah (Part C), catat topik di kalimat pertama.",
    learn: ["W8", "W9", "L10"], drill: [{ sec: "w", skills: ["W8", "W9"], n: 10 }, { sec: "lbc", skills: null, n: 2 }], vocab: true },
  { d: 14, w: 2, title: "WE: artikel, preposisi, usage + mini tes", goal: "a/an/the, make vs do, like vs alike, redundansi. Tutup minggu dengan mini tes untuk melihat kemajuan.",
    learn: ["W10", "W11"], drill: [{ sec: "w", skills: ["W10", "W11"], n: 10 }], mock: "mini", review: true, vocab: true },

  // ===== MINGGU 3 — Reading + pemantapan =====
  { d: 15, w: 3, title: "Reading: main idea & detail", goal: "Main idea dari kalimat pertama tiap paragraf. Detail: cari kata kunci soal di bacaan (scanning), jangan baca ulang semuanya.",
    learn: ["R1", "R2"], drill: [{ sec: "r", skills: null, n: 2 }, { sec: "la", skills: null, n: 8 }], vocab: true },
  { d: 16, w: 3, title: "Reading: NOT/EXCEPT & vocab in context", goal: "Untuk EXCEPT, coret 3 pilihan yang ada di bacaan. Untuk kosakata, ganti kata dengan pilihan lalu baca kalimatnya.",
    learn: ["R3", "R4"], drill: [{ sec: "r", skills: null, n: 2 }, { sec: "s", skills: null, n: 10 }], vocab: true },
  { d: 17, w: 3, title: "Reading: reference & inference", goal: "Pronoun merujuk ke kata benda sebelumnya yang cocok jumlahnya. Inferensi = kesimpulan yang pasti benar dari teks, bukan opini.",
    learn: ["R5", "R6"], drill: [{ sec: "r", skills: null, n: 2 }, { sec: "w", skills: null, n: 10 }], vocab: true },
  { d: 18, w: 3, title: "Reading: tujuan penulis & lokasi + Part B/C", goal: "Tanya 'kenapa penulis menyebut X?'. Lanjut latihan percakapan dan kuliah panjang.",
    learn: ["R7", "R8"], drill: [{ sec: "r", skills: null, n: 2 }, { sec: "lbc", skills: null, n: 2 }], vocab: true },
  { d: 19, w: 3, title: "Reading berwaktu", goal: "Target ±11 menit per bacaan (55 menit / 5 bacaan). Kerjakan mode Tes.",
    learn: [], drill: [{ sec: "r", skills: null, n: 3, test: true }], review: true, vocab: true },
  { d: 20, w: 3, title: "Hari titik lemah", goal: "Aplikasi memilih 3 skill dengan akurasi terendah. Baca catatannya lagi, tonton videonya, lalu drill.",
    learn: "weak", drill: [{ sec: "mix", skills: "weak", n: 15 }], review: true, vocab: true },
  { d: 21, w: 3, title: "Simulasi penuh #1", goal: "Kondisi seperti ujian: satu kali duduk, tanpa jeda, headset. Bandingkan dengan skor diagnostik.",
    learn: [], mock: "full", vocab: true },

  // ===== MINGGU 4 — Simulasi & pemantapan =====
  { d: 22, w: 4, title: "Bedah simulasi #1", goal: "Kerjakan ulang setiap soal salah dan tulis alasannya. Soal salah adalah bahan belajar terbaikmu.",
    learn: "weak", review: true, drill: [{ sec: "mix", skills: "weak", n: 15 }], vocab: true },
  { d: 23, w: 4, title: "Drill Structure cepat", goal: "Target 40 soal dalam 25 menit = 37 detik per soal. Latih mengenali pola dalam 10 detik pertama.",
    learn: [], drill: [{ sec: "s", skills: null, n: 15, test: true }, { sec: "w", skills: null, n: 25, test: true }], vocab: true },
  { d: 24, w: 4, title: "Drill Listening intensif", goal: "Part A 15 soal + Part B/C. Fokus prediksi pertanyaan dari pilihan jawaban sebelum audio selesai.",
    learn: [], drill: [{ sec: "la", skills: null, n: 15, test: true }, { sec: "lbc", skills: null, n: 3 }], review: true, vocab: true },
  { d: 25, w: 4, title: "Simulasi penuh #2", goal: "Ulangi simulasi. Catat bagian mana yang waktunya habis.",
    learn: [], mock: "full", vocab: true },
  { d: 26, w: 4, title: "Titik lemah #2", goal: "Skill terlemah setelah dua simulasi. Video + catatan + drill.",
    learn: "weak", review: true, drill: [{ sec: "mix", skills: "weak", n: 20 }], vocab: true },
  { d: 27, w: 4, title: "Reading & Structure campuran berwaktu", goal: "Gabungan untuk stamina membaca.",
    learn: [], drill: [{ sec: "r", skills: null, n: 3, test: true }, { sec: "s", skills: null, n: 10, test: true }], vocab: true },
  { d: 28, w: 4, title: "Simulasi penuh #3", goal: "Simulasi terakhir. Skor ini adalah perkiraan terbaikmu.",
    learn: [], mock: "full", vocab: true },
  { d: 29, w: 4, title: "Review ringan", goal: "Baca ulang ringkasan semua skill, kosakata, dan bank kesalahan. Jangan belajar materi baru.",
    learn: "all", review: true, vocab: true },
  { d: 30, w: 4, title: "Siap ujian", goal: "Istirahat. Cek strategi ujian, perlengkapan, lokasi, dan tidur cukup.",
    learn: [], strategy: true }
];

TOEFL.weeks = {
  1: { name: "Fondasi", desc: "Pola kalimat inti Structure + Listening Part A" },
  2: { name: "Perluasan", desc: "Structure lanjut, Written Expression, Listening B/C" },
  3: { name: "Reading", desc: "8 tipe soal Reading + simulasi pertama" },
  4: { name: "Simulasi", desc: "Simulasi penuh, bedah kesalahan, titik lemah" }
};

TOEFL.routine = [
  ["10 menit", "Kosakata", "Kartu kata: kata akademik + kata simpananmu dari buku/film"],
  ["25 menit", "Fondasi", "Satu pelajaran grammar dasar: slide, pilihan ganda, esai, konteks"],
  ["20–30 menit", "Materi & video TOEFL", "Baca catatan skill hari ini, tonton 1 video"],
  ["30–40 menit", "Latihan TOEFL", "Drill soal sesuai roadmap, baca semua pembahasan"],
  ["10 menit", "Bank kesalahan", "Kerjakan ulang soal yang kemarin salah"],
  ["15 menit", "Membaca santai", "Buku level rendah, ketuk kata asing, simpan 5–8 kata"]
];

TOEFL.strategy = [
  ["Listening", "Baca 4 pilihan jawaban selagi audio berjalan untuk menebak pertanyaan. Di Part A, fokus ke ucapan orang kedua. Jawaban benar biasanya parafrase, bukan kata yang sama persis. Jangan terpaku pada soal yang terlewat, langsung lanjut."],
  ["Structure", "Pertama, cek apakah kalimat sudah punya subjek dan kata kerja utama. Hitung klausa: setiap klausa tambahan butuh penghubung. Maksimal ±37 detik per soal."],
  ["Written Expression", "Periksa 4 bagian bergaris: agreement, bentuk kata, paralel, pronoun, artikel. Kesalahan selalu tepat di salah satu bagian bergaris."],
  ["Reading", "Kerjakan soal main idea terakhir untuk setiap bacaan. Soal detail berurutan sesuai paragraf. ±1 menit per soal; jika waktu tinggal 5 menit, isi semua yang kosong."],
  ["Umum", "Tidak ada pengurangan nilai untuk jawaban salah: jangan pernah biarkan kosong. Pakai satu huruf tebakan yang sama untuk soal yang terpaksa ditebak."],
  ["Hari H", "Bawa KTP/identitas sesuai syarat lembaga, pensil 2B dan penghapus jika paper-based, datang 30 menit lebih awal, sarapan, cek headset saat sound check."]
];
