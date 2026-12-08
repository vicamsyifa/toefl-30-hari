// Jalur Fondasi: grammar dasar sebelum TOEFL, mengikuti urutan topik EFE Adult Level 1 & 2.
// Penjelasan, contoh, soal, dan percakapan ditulis sendiri (bukan salinan slide EFE).
// Skema satu pelajaran:
// { id, lv, title, efe, why, slides: [ { h, txt, rule?, ex: [[en, id]], mc: [{q,o,a,e}], es: [{q,a:[..],e}],
//   ctx: { type: 'dialog', title, lines: [[suara M/W, nama, en, id]], qs: [{q,o,a,e}] }
//      | { type: 'story', title, text, tr, qs } } ], toefl: [{q,o,a,e}] }
// **teks** = disorot sebagai pola target.
window.TOEFL = window.TOEFL || {};
(TOEFL.fondasi = TOEFL.fondasi || []).push(
{
  id: "F01", lv: 1, title: "Subject & Object Pronoun", efe: "EFE Level 1 · Bab 1",
  why: "Di TOEFL Written Expression sering ada pronoun di posisi yang salah, misalnya 'him' dipakai sebagai subjek. Kuncinya satu: lihat posisinya terhadap verb.",
  slides: [
    {
      h: "Subject pronoun: pelaku, letaknya SEBELUM verb",
      txt: "Pronoun (kata ganti) dipakai supaya kita tidak mengulang nama yang sama terus.\n**Subject pronoun** adalah pelaku kalimat, jadi letaknya **sebelum** kata kerja (verb).\nI = saya · you = kamu/kalian · we = kami/kita · they = mereka · he = dia (laki-laki) · she = dia (perempuan) · it = benda/hewan tunggal.",
      rule: "Subject pronoun + Verb",
      ex: [["Rina likes coffee. **She** drinks it every morning.", "Rina suka kopi. Dia meminumnya setiap pagi."], ["My brother and I live in Malang. **We** rent a small house.", "Kakakku dan aku tinggal di Malang. Kami menyewa rumah kecil."], ["The cats are hungry. **They** want food.", "Kucing-kucing itu lapar. Mereka ingin makan."]],
      mc: [
        { q: "Andi is a teacher. ___ teaches English.", o: ["He", "Him", "His", "They"], a: 0, e: "Kosongnya ada SEBELUM verb 'teaches', jadi butuh subject pronoun. Andi laki-laki dan satu orang: He." },
        { q: "My sister and I love music. ___ go to concerts every month.", o: ["Us", "We", "They", "Our"], a: 1, e: "'My sister and I' = kami, dan posisinya sebelum verb 'go', jadi 'We'. 'Us' adalah object pronoun." },
        { q: "I have a bicycle. ___ is red.", o: ["He", "Its", "It", "Them"], a: 2, e: "Sepeda = benda tunggal, posisinya subjek sebelum 'is', jadi 'It'. 'Its' artinya 'miliknya'." }
      ],
      es: [
        { q: "Ganti kata yang ditebalkan dengan pronoun: **Budi and Sari** study in the library.", a: ["They study in the library"], e: "Budi and Sari = dua orang = they." },
        { q: "Terjemahkan: Dia (perempuan) bekerja di bank.", a: ["She works in a bank", "She works at a bank", "She works at the bank", "She works in the bank"], e: "Dia perempuan = She. Subjek he/she/it membuat verb mendapat -s: works." }
      ],
      ctx: {
        type: "dialog", title: "Kenalan di kelas",
        lines: [
          ["W", "Lia", "Who is that man near the door?", "Siapa pria di dekat pintu itu?"],
          ["M", "Dodi", "That's Mr. Hadi. **He** is our new teacher.", "Itu Pak Hadi. Dia guru baru kita."],
          ["W", "Lia", "Oh, and the two girls next to him?", "Oh, lalu dua gadis di sebelahnya?"],
          ["M", "Dodi", "**They** are from Bandung. **We** have the same class on Monday.", "Mereka dari Bandung. Kita punya kelas yang sama hari Senin."]
        ],
        qs: [{ q: "In the dialog, 'They' refers to...", o: ["Mr. Hadi", "Lia and Dodi", "the two girls", "the students in Bandung"], a: 2, e: "'They' menggantikan 'the two girls' yang baru disebut Lia." }]
      }
    },
    {
      h: "Object pronoun: penerima, letaknya SESUDAH verb atau preposisi",
      txt: "**Object pronoun** menerima tindakan. Letaknya **sesudah verb** atau **sesudah preposisi** (with, to, for, at, about...).\nme · you · us · them · him · her · it\nTrik cepat: kalau kosongnya sesudah verb/preposisi, pakai object pronoun. Kalau sebelum verb, pakai subject pronoun.",
      rule: "Verb / preposisi + Object pronoun",
      ex: [["Citra knows **me**.", "Citra mengenal aku."], ["I call my parents. I call **them** every night.", "Aku menelepon orang tuaku. Aku menelepon mereka setiap malam."], ["This gift is for **you**.", "Hadiah ini untukmu."], ["Please sit with **us**.", "Silakan duduk bersama kami."]],
      mc: [
        { q: "Mr. Adam helps everyone. Everyone likes ___.", o: ["he", "his", "him", "they"], a: 2, e: "Kosongnya sesudah verb 'likes', jadi object pronoun. Mr. Adam laki-laki: him." },
        { q: "Can you explain this lesson to ___? I don't understand.", o: ["I", "me", "my", "mine"], a: 1, e: "Sesudah preposisi 'to' wajib object pronoun: me." },
        { q: "Sinta and I need help. Can you help ___?", o: ["us", "we", "our", "they"], a: 0, e: "Sinta and I = kami. Sesudah verb 'help' pakai object pronoun: us." }
      ],
      es: [
        { q: "Ganti kata yang ditebalkan dengan pronoun: I visit **my grandmother** every week.", a: ["I visit her every week"], e: "My grandmother = perempuan, posisi objek sesudah verb 'visit' = her." },
        { q: "Perbaiki kesalahannya: Him plays football every Sunday.", a: ["He plays football every Sunday"], e: "Posisinya sebelum verb 'plays', jadi harus subject pronoun 'He', bukan 'Him'." }
      ],
      ctx: {
        type: "story", title: "Kucing di rumah Rudi",
        text: "Rudi has a cat. **It** is small and white. Every morning, Rudi feeds **it** and plays with **it**. Rudi's sisters love the cat too. **They** take photos of **it** all the time. The cat follows **them** everywhere.",
        tr: "Rudi punya seekor kucing. Kucing itu kecil dan putih. Setiap pagi Rudi memberinya makan dan bermain dengannya. Kakak-kakak perempuan Rudi juga sayang kucing itu. Mereka memotretnya terus. Kucing itu mengikuti mereka ke mana-mana.",
        qs: [
          { q: "In 'The cat follows them everywhere', 'them' refers to...", o: ["the photos", "Rudi's sisters", "Rudi and the cat", "the mornings"], a: 1, e: "'Them' adalah object pronoun untuk kakak-kakak Rudi yang disebut sebelumnya." },
          { q: "Why is 'it' (not 'its') used in 'Rudi feeds it'?", o: ["because 'it' is after the verb 'feeds'", "because the cat is a girl", "because 'it' means 'miliknya'", "because Rudi is the subject"], a: 0, e: "'it' adalah pronoun objek sesudah verb. 'its' berarti 'miliknya' dan harus diikuti kata benda." }
        ]
      }
    }
  ],
  toefl: [
    { q: "The scientists published their results after ___ had checked the data twice.", o: ["them", "they", "their", "themselves"], a: 1, e: "Setelah 'after' ada klausa baru yang butuh subjek untuk verb 'had checked', jadi 'they'. Ini pola TOEFL: cek posisi pronoun terhadap verb." },
    { q: "Pilih bagian yang SALAH: Between you and **I** (A), the **results** (B) of the test **were** (C) not **surprising** (D).", o: ["I", "results", "were", "surprising"], a: 0, e: "'Between' adalah preposisi, jadi harus diikuti object pronoun: between you and me. Gaya soal Written Expression." }
  ]
},
{
  id: "F02", lv: 1, title: "Possessive Adjective", efe: "EFE Level 1 · Bab 2",
  why: "TOEFL Written Expression suka menjebak dengan its/it's, their/they're, dan possessive yang tidak cocok dengan kata yang dirujuk (misalnya 'its' untuk benda jamak). Kuncinya: possessive selalu diikuti kata benda.",
  slides: [
    {
      h: "Possessive adjective: milik siapa? Selalu diikuti kata benda",
      txt: "**Possessive adjective** menunjukkan kepemilikan, dan letaknya **sebelum kata benda** (noun).\nI → **my** (punyaku) · you → **your** (punyamu) · he → **his** (punya dia laki-laki) · she → **her** (punya dia perempuan) · it → **its** (punya benda/hewan) · we → **our** (punya kami/kita) · they → **their** (punya mereka).\nIngat: pilih berdasarkan **pemiliknya**, bukan bendanya. 'Andi dan ibunya' = Andi and **his** mother.",
      rule: "Possessive adjective + Noun",
      ex: [["This is **my** bag.", "Ini tasku."], ["Rizal loves **his** mother.", "Rizal sayang ibunya."], ["Dina and Tari clean **their** room every Saturday.", "Dina dan Tari membersihkan kamar mereka setiap Sabtu."], ["We like **our** new teacher.", "Kami suka guru baru kami."]],
      mc: [
        { q: "Dina has a new phone. ___ phone is black.", o: ["She", "Her", "Hers", "His"], a: 1, e: "Kosongnya ada sebelum kata benda 'phone', jadi butuh possessive adjective. Pemiliknya Dina (perempuan): Her." },
        { q: "We love ___ teacher. She is very kind.", o: ["us", "we", "our", "ours"], a: 2, e: "Sebelum kata benda 'teacher' harus possessive adjective. Pemiliknya 'we', jadi 'our'." },
        { q: "The students bring ___ books to class every day.", o: ["their", "they", "them", "there"], a: 0, e: "Pemiliknya 'the students' (jamak) dan sesudahnya ada kata benda 'books', jadi 'their'. 'There' artinya 'di sana'." }
      ],
      es: [
        { q: "Terjemahkan: Ini adalah tas saya.", a: ["This is my bag"], e: "Tas saya = my bag. Possessive 'my' diletakkan sebelum kata benda." },
        { q: "Terjemahkan: Nama dia (laki-laki) adalah Rizal.", a: ["His name is Rizal"], e: "Nama dia (laki-laki) = his name. Bukan 'he name'." },
        { q: "Perbaiki kesalahannya: Andi washes he car every Sunday.", a: ["Andi washes his car every Sunday"], e: "Sebelum kata benda 'car' butuh possessive. Pemiliknya Andi (laki-laki): his car." }
      ],
      ctx: {
        type: "dialog", title: "Charger siapa ini? (di kos)",
        lines: [
          ["M", "Fajar", "Nisa, is this **your** charger?", "Nisa, ini charger-mu?"],
          ["W", "Nisa", "No, it isn't. **My** charger is white. Maybe it's Tono's.", "Bukan. Charger-ku putih. Mungkin punya Tono."],
          ["M", "Fajar", "No, **his** charger is in **his** room.", "Bukan, charger dia ada di kamarnya."],
          ["W", "Nisa", "Then ask Rina and Sari. **Their** room is next to the kitchen.", "Kalau begitu tanya Rina dan Sari. Kamar mereka di sebelah dapur."]
        ],
        qs: [{ q: "Whose charger is white?", o: ["Fajar's", "Nisa's", "Tono's", "Rina's"], a: 1, e: "Nisa berkata 'My charger is white'. 'My' di sini adalah milik Nisa." }]
      }
    },
    {
      h: "Jebakan: its vs it's, their/there/they're, her vs she",
      txt: "Kata-kata ini bunyinya mirip tapi artinya beda:\n**its** = miliknya (benda/hewan) → its color\n**it's** = it is → It's hot.\n**their** = milik mereka → their house\n**there** = di sana / ada → over there, there is\n**they're** = they are → They're happy.\nTrik: ganti dengan 'it is' atau 'they are'. Kalau masih masuk akal, pakai **it's / they're**. Kalau sesudahnya kata benda milik seseorang, pakai **its / their**.\nJangan tertukar juga dengan subject pronoun: **She** is my sister (pelaku) vs **Her** name is Maya (milik).",
      rule: "its / their + Noun · it's = it is · they're = they are",
      ex: [["The cat sleeps in **its** box.", "Kucing itu tidur di kotaknya."], ["**It's** cold today.", "Hari ini dingin."], ["**They're** students. **Their** class starts at eight.", "Mereka mahasiswa. Kelas mereka mulai jam delapan."], ["My keys are over **there**.", "Kunciku ada di sana."]],
      mc: [
        { q: "The company changed ___ logo last year.", o: ["it's", "it", "its", "it is"], a: 2, e: "Sesudahnya ada kata benda 'logo' milik perusahaan, jadi 'its'. 'It's' = it is, tidak masuk akal: 'it is logo'." },
        { q: "Toni and Ani are my friends. ___ very funny.", o: ["Their", "They're", "There", "Them"], a: 1, e: "Ganti dengan 'They are very funny' → masuk akal. Jadi 'They're'. Sesudahnya bukan kata benda, jadi bukan 'Their'." },
        { q: "Maya lives with ___ brother in Medan.", o: ["her", "she", "hers", "he"], a: 0, e: "Sebelum kata benda 'brother' butuh possessive. Pemiliknya Maya: her brother. 'She' adalah subjek, bukan milik." },
        { q: "I can see your bag. It's over ___.", o: ["their", "they're", "them", "there"], a: 3, e: "'Over there' = di sana (tempat). Tidak ada kata benda milik sesudahnya, jadi bukan 'their'." }
      ],
      es: [
        { q: "Perbaiki kesalahannya: The cat drinks it's milk.", a: ["The cat drinks its milk"], e: "Susu milik kucing = its milk. 'It's' = it is, jadi salah di sini." },
        { q: "Pilih yang benar lalu tulis kalimatnya: (Their / There / They're) house is near the campus.", a: ["Their house is near the campus"], e: "Sesudahnya ada kata benda 'house' milik mereka, jadi 'Their'." },
        { q: "Terjemahkan: Hari ini panas.", a: ["It is hot today", "Today it is hot"], e: "Kalimat cuaca memakai 'It is' (boleh disingkat It's), bukan 'Its'." }
      ],
      ctx: {
        type: "story", title: "Kos Bu Sri",
        text: "Bu Sri has a big house near the campus. **Its** garden is full of flowers. Five students live **there**. **They're** from different cities. **Their** rooms are small but clean. **It's** a nice place to live.",
        tr: "Bu Sri punya rumah besar dekat kampus. Kebunnya penuh bunga. Lima mahasiswa tinggal di sana. Mereka dari kota yang berbeda-beda. Kamar mereka kecil tapi bersih. Itu tempat yang nyaman untuk ditinggali.",
        qs: [
          { q: "In 'Its garden is full of flowers', 'Its' refers to...", o: ["Bu Sri's house", "the campus", "the students", "the flowers"], a: 0, e: "'Its' = milik benda tunggal yang baru disebut, yaitu rumah Bu Sri." },
          { q: "Which word in the story means 'they are'?", o: ["Their", "There", "They're", "Its"], a: 2, e: "'They're' adalah singkatan dari 'they are'. 'Their' = milik mereka, 'there' = di sana." }
        ]
      }
    }
  ],
  toefl: [
    { q: "The giraffe uses ___ long neck to reach leaves at the tops of tall trees.", o: ["it's", "its", "their", "his"], a: 1, e: "Sebelum kata benda 'neck' butuh possessive. Pemiliknya 'the giraffe' (satu hewan), jadi 'its'. 'It's' = it is." },
    { q: "Pilih bagian yang SALAH: Honeybees **communicate** (A) the location of food **to** (B) other members of **its** (C) **colony** (D) through a special dance.", o: ["communicate", "to", "its", "colony"], a: 2, e: "Pemiliknya 'honeybees' (jamak), jadi harus 'their colony', bukan 'its'. Cek selalu possessive cocok dengan kata yang dirujuk." }
  ]
},
{
  id: "F03", lv: 1, title: "Cardinal & Ordinal Numbers", efe: "EFE Level 1 · Bab 3",
  why: "Bacaan TOEFL sering menyebut tahun dan abad (the nineteenth century), dan Listening sering menguji angka mirip seperti fifteen/fifty. Structure juga menjebak dengan 'two hundreds' yang salah.",
  slides: [
    {
      h: "Cardinal number: jumlah (one, two, three...)",
      txt: "**Cardinal number** dipakai untuk menghitung jumlah: one, two, three, ten, twenty, one hundred...\n**-teen vs -ty**: 13–19 berakhiran -teen (thir**TEEN**, tekanan di belakang), 30, 40, 50... berakhiran -ty (**THIR**ty, tekanan di depan). Dengarkan baik-baik!\nEjaan yang sering salah: **forty** (bukan fourty), **fifteen**, **fifty**.\n**hundred / thousand / million** TIDAK pakai -s kalau ada angka di depannya: two **hundred** people. Tapi **hundreds of** people = ratusan orang (tanpa angka).\nAngka lebih dari satu + kata benda jamak: five **students**.",
      rule: "Angka + hundred/thousand (tanpa -s) + Noun jamak",
      ex: [["There are **two hundred** students in this school.", "Ada dua ratus siswa di sekolah ini."], ["My grandmother is **seventy** years old.", "Nenekku berumur tujuh puluh tahun."], ["The bus ticket costs **fifteen thousand** rupiah.", "Tiket bus harganya lima belas ribu rupiah."], ["**Hundreds of** people came to the concert.", "Ratusan orang datang ke konser itu."]],
      mc: [
        { q: "The library has five ___ books.", o: ["thousands", "thousand", "thousand of", "thousands of"], a: 1, e: "Ada angka 'five' di depannya, jadi 'thousand' tanpa -s dan tanpa 'of': five thousand books." },
        { q: "Anton is 14. He is ___ years old.", o: ["forty", "four", "fourteen", "fourty"], a: 2, e: "14 = fourteen (berakhiran -teen). Forty = 40. 'Fourty' ejaan yang salah." },
        { q: "My class has twenty ___.", o: ["student", "a student", "student's", "students"], a: 3, e: "Jumlahnya lebih dari satu (twenty), jadi kata bendanya jamak: students." },
        { q: "___ of fans waited outside the stadium.", o: ["Hundred", "Hundreds", "Two hundreds", "A hundreds"], a: 1, e: "Tanpa angka pasti, 'ratusan' = hundreds of. 'Two hundreds' salah karena ada angka, harus 'two hundred'." }
      ],
      es: [
        { q: "Tulis dalam bahasa Inggris (dengan kata): 250 orang", a: ["two hundred and fifty people", "two hundred fifty people", "two hundred and fifty persons", "two hundred fifty persons"], e: "250 = two hundred (and) fifty. 'Hundred' tanpa -s karena ada angka 'two'." },
        { q: "Perbaiki kesalahannya: There are three hundreds students in my school.", a: ["There are three hundred students in my school"], e: "Ada angka 'three', jadi 'hundred' tanpa -s." },
        { q: "Terjemahkan: Saya punya dua belas buku.", a: ["I have twelve books", "I have got twelve books", "I've got twelve books"], e: "Dua belas = twelve, dan 'books' jamak karena lebih dari satu." }
      ],
      ctx: {
        type: "dialog", title: "Bayar di warung",
        lines: [
          ["W", "Bu Ani", "The fried rice is **fifteen thousand** rupiah.", "Nasi gorengnya lima belas ribu rupiah."],
          ["M", "Rafi", "Sorry, **fifteen** or **fifty**?", "Maaf, lima belas atau lima puluh?"],
          ["W", "Bu Ani", "**Fifteen**. One, five. And the iced tea is **five thousand**.", "Lima belas. Satu, lima. Dan es tehnya lima ribu."],
          ["M", "Rafi", "OK, so the total is **twenty thousand**. Here you are.", "Oke, jadi totalnya dua puluh ribu. Ini uangnya."]
        ],
        qs: [{ q: "How much is the fried rice?", o: ["Rp 5.000", "Rp 50.000", "Rp 20.000", "Rp 15.000"], a: 3, e: "Bu Ani bilang 'fifteen thousand' (15.000). Rafi sempat ragu dengan 'fifty' karena bunyinya mirip." }]
      }
    },
    {
      h: "Ordinal number: urutan (first, second, third...)",
      txt: "**Ordinal number** menunjukkan urutan: first (1st), second (2nd), third (3rd), fourth (4th), fifth (5th), ... ninth, twelfth, twentieth, twenty-first.\nDipakai untuk:\n• **tanggal**: the fifth of May / May 5th\n• **lantai**: the third floor\n• **abad**: the nineteenth century (= tahun 1800-an!)\nBiasanya didahului **the**.\n**Tahun** dibaca dua-dua: 1999 = nineteen ninety-nine, 2015 = twenty fifteen. Tahun 2000–2009: two thousand five (2005).",
      rule: "the + Ordinal + Noun (the third floor, the nineteenth century)",
      ex: [["My office is on the **fifth** floor.", "Kantorku di lantai lima."], ["Her birthday is on **the twelfth** of March.", "Ulang tahunnya tanggal dua belas Maret."], ["Many factories were built in **the nineteenth century**.", "Banyak pabrik dibangun pada abad ke-19."], ["I was born in **nineteen ninety-nine**.", "Aku lahir tahun 1999."]],
      mc: [
        { q: "January is the ___ month of the year.", o: ["one", "oneth", "first", "firstly"], a: 2, e: "Ini urutan (bulan ke-1), jadi ordinal: first. 'Oneth' tidak ada." },
        { q: "The years 1801–1900 are in the ___ century.", o: ["eighteenth", "eighteen", "nineteen", "nineteenth"], a: 3, e: "Tahun 1800-an = abad ke-19 (karena tahun 1–100 adalah abad pertama). Abad pakai ordinal: nineteenth." },
        { q: "My room is on the ___ floor. (lantai 3)", o: ["three", "third", "thirdth", "threeth"], a: 1, e: "Lantai menunjukkan urutan, jadi ordinal. 3 → third (bentuk khusus)." },
        { q: "How do people usually say the year 2015?", o: ["twenty fifteen", "two thousand one five", "twenty one five", "two zero one five"], a: 0, e: "Tahun dibaca dua-dua: 20 | 15 = twenty fifteen." }
      ],
      es: [
        { q: "Terjemahkan: Kantor saya ada di lantai dua.", a: ["My office is on the second floor"], e: "Lantai dua = the second floor (ordinal, pakai 'the' dan preposisi 'on')." },
        { q: "Tulis dalam kata bahasa Inggris: abad ke-21", a: ["the twenty-first century", "twenty-first century", "the twenty first century", "twenty first century"], e: "21 sebagai urutan = twenty-first. Abad = century." },
        { q: "Tulis tahun 1990 dalam kata (cara biasa membacanya).", a: ["nineteen ninety"], e: "Dibaca dua-dua: 19 | 90 = nineteen ninety." }
      ],
      ctx: {
        type: "story", title: "Perpustakaan tua di kampus",
        text: "Our campus library is very old. People built it in **1925**, early in **the twentieth century**. It has **four** floors. The **first** floor has old newspapers. My favorite place is the **third** floor because it is quiet.",
        tr: "Perpustakaan kampus kami sangat tua. Orang membangunnya tahun 1925 (nineteen twenty-five), di awal abad ke-20. Gedungnya punya empat lantai. Lantai satu berisi koran-koran lama. Tempat favoritku lantai tiga karena tenang.",
        qs: [
          { q: "When did people build the library?", o: ["in the nineteenth century", "in the twentieth century", "in the twenty-first century", "in the fourth century"], a: 1, e: "Tahun 1925 = tahun 1900-an = abad ke-20 (the twentieth century)." },
          { q: "Which floor is quiet?", o: ["the first floor", "the fourth floor", "the second floor", "the third floor"], a: 3, e: "Cerita bilang 'the third floor because it is quiet'." }
        ]
      }
    }
  ],
  toefl: [
    { q: "Alexander Graham Bell received a patent for the telephone in the late ___ century.", o: ["nineteen", "nineteenth", "nineteenths", "ninetieth"], a: 1, e: "Abad memakai ordinal: the nineteenth century (tahun 1876 ada di 1800-an). 'Nineteen' adalah cardinal." },
    { q: "Pilih bagian yang SALAH: The **ancient** (A) city had **several** (B) **thousands** (C) **inhabitants** (D) at its peak.", o: ["ancient", "several", "thousands", "inhabitants"], a: 2, e: "Ada penentu jumlah 'several' sebelum 'thousand' dan langsung diikuti kata benda, jadi tanpa -s: several thousand inhabitants. Sama seperti 'two hundred people'." }
  ]
},
{
  id: "F04", lv: 1, title: "Simple Present Tense", efe: "EFE Level 1 · Bab 4",
  why: "Soal subject-verb agreement (subjek tunggal + verb -s, subjek jamak + verb tanpa -s) muncul hampir di setiap tes TOEFL. Bacaan akademik juga banyak memakai simple present untuk fakta.",
  slides: [
    {
      h: "Kebiasaan dan fakta: he/she/it + verb-s/es",
      txt: "**Simple present** dipakai untuk **kebiasaan** (every day, usually, always) dan **fakta** umum.\nI / you / we / they / kata benda jamak + **V1** (polos).\nHe / she / it / kata benda tunggal + **V1 + s/es**.\nEjaan: -es setelah s, sh, ch, x, o (watches, goes) · konsonan + y → -ies (study → studies) · have → **has**.",
      rule: "I/You/We/They + V1 · He/She/It + V1-s/es",
      ex: [["I **drink** tea every morning.", "Aku minum teh setiap pagi."], ["My father **reads** the newspaper after breakfast.", "Ayahku membaca koran setelah sarapan."], ["Water **boils** at 100 degrees Celsius.", "Air mendidih pada 100 derajat Celsius."], ["Sinta **studies** English every night.", "Sinta belajar bahasa Inggris setiap malam."]],
      mc: [
        { q: "My mother ___ in a hospital.", o: ["work", "works", "working", "is work"], a: 1, e: "Subjek 'my mother' = she (tunggal), jadi verb + s: works." },
        { q: "The sun ___ in the east.", o: ["rise", "rising", "rises", "rised"], a: 2, e: "Ini fakta, subjek 'the sun' = it (tunggal), jadi rises." },
        { q: "Budi and Tari ___ to campus by motorcycle.", o: ["go", "goes", "going", "is go"], a: 0, e: "'Budi and Tari' = they (jamak), jadi verb polos tanpa -s: go." },
        { q: "Rudi ___ his homework after dinner.", o: ["do", "dos", "doing", "does"], a: 3, e: "Subjek Rudi = he. 'Do' berakhiran -o, jadi ditambah -es: does." }
      ],
      es: [
        { q: "Terjemahkan: Dia (perempuan) menonton TV setiap malam.", a: ["She watches TV every night", "She watches television every night"], e: "She + watch + es (karena berakhiran -ch): watches." },
        { q: "Perbaiki kesalahannya: My brother play football every Sunday.", a: ["My brother plays football every Sunday"], e: "'My brother' = he (tunggal), jadi verb + s: plays." },
        { q: "Ubah subjeknya menjadi 'He': I have two cats.", a: ["He has two cats"], e: "Untuk he/she/it, 'have' berubah menjadi 'has'." }
      ],
      ctx: {
        type: "story", title: "Hari-hari Pak Joko",
        text: "Pak Joko **lives** in Yogyakarta. He **wakes** up at five every morning. He **opens** his small warung at six. His wife **cooks** rice and vegetables. Many students **eat** there every day.",
        tr: "Pak Joko tinggal di Yogyakarta. Dia bangun jam lima setiap pagi. Dia membuka warung kecilnya jam enam. Istrinya memasak nasi dan sayur. Banyak mahasiswa makan di sana setiap hari.",
        qs: [{ q: "Why is it 'Many students eat' and not 'eats'?", o: ["because 'students' is plural", "because it is a habit", "because it is in the past", "because 'eat' is an irregular verb"], a: 0, e: "Subjek jamak (students = they) memakai verb polos tanpa -s." }]
      }
    },
    {
      h: "Negatif dan pertanyaan: do / does + V1 polos",
      txt: "**Negatif**: I/you/we/they + **don't** (do not) + V1 · he/she/it + **doesn't** (does not) + V1.\n**Pertanyaan**: **Do / Does** + subjek + V1?\nJawaban singkat: Yes, she does. / No, they don't.\nPenting: -s cukup muncul **sekali**. Kalau sudah ada **does/doesn't**, verb-nya kembali polos: She doesn't **like** (bukan likes).",
      rule: "Subjek + don't/doesn't + V1 · Do/Does + subjek + V1?",
      ex: [["I **don't eat** meat.", "Aku tidak makan daging."], ["Rina **doesn't drink** coffee.", "Rina tidak minum kopi."], ["**Do** you **live** near here?", "Apakah kamu tinggal dekat sini?"], ["**Does** your brother **work** in Jakarta? — Yes, he **does**.", "Apakah kakakmu bekerja di Jakarta? — Ya."]],
      mc: [
        { q: "Dimas ___ like spicy food.", o: ["don't", "doesn't", "isn't", "not"], a: 1, e: "Subjek Dimas = he, dan 'like' adalah verb biasa, jadi negatifnya doesn't." },
        { q: "___ your parents speak Javanese?", o: ["Does", "Are", "Do", "Is"], a: 2, e: "'Your parents' = they (jamak) dan ada verb 'speak', jadi pakai Do." },
        { q: "Does Lina ___ in a bank?", o: ["works", "working", "worked", "work"], a: 3, e: "Sesudah 'does', verb kembali polos: work. -s sudah dipakai oleh 'does'." },
        { q: "My cat doesn't ___ fish.", o: ["eat", "eats", "eating", "to eat"], a: 0, e: "Sesudah 'doesn't' pakai V1 polos: eat." }
      ],
      es: [
        { q: "Ubah ke kalimat negatif: She drives to work.", a: ["She does not drive to work"], e: "She → doesn't, dan 'drives' kembali polos: drive." },
        { q: "Ubah ke kalimat tanya: They study in the library.", a: ["Do they study in the library"], e: "They → Do di depan, verb tetap polos: Do they study...?" },
        { q: "Perbaiki kesalahannya: Does he likes rice?", a: ["Does he like rice"], e: "Sesudah 'does', verb harus polos: like." }
      ],
      ctx: {
        type: "dialog", title: "Ngobrol di kantor",
        lines: [
          ["M", "Hendra", "**Do** you **take** the bus to the office, Wulan?", "Kamu naik bus ke kantor, Wulan?"],
          ["W", "Wulan", "No, I **don't**. I **ride** my motorcycle. **Does** your wife **drive**?", "Tidak. Aku naik motor. Istrimu menyetir mobil?"],
          ["M", "Hendra", "No, she **doesn't drive**. She **walks** to her school. It's close.", "Tidak, dia tidak menyetir. Dia jalan kaki ke sekolahnya. Dekat."],
          ["W", "Wulan", "That's nice. She **doesn't get** stuck in traffic.", "Enak ya. Dia tidak terjebak macet."]
        ],
        qs: [{ q: "How does Hendra's wife go to her school?", o: ["She drives.", "She takes the bus.", "She walks.", "She rides a motorcycle."], a: 2, e: "Hendra bilang 'She walks to her school'." }]
      }
    }
  ],
  toefl: [
    { q: "The roots of a tree ___ water and minerals from the soil.", o: ["absorbs", "absorb", "absorbing", "to absorb"], a: 1, e: "Subjek utamanya 'the roots' (jamak), bukan 'a tree'. Jadi verb polos: absorb. Jebakan TOEFL: kata benda di antara subjek dan verb." },
    { q: "Pilih bagian yang SALAH: The population of large cities **grow** (A) **quickly** (B) **because** (C) many people **move** (D) there for work.", o: ["grow", "quickly", "because", "move"], a: 0, e: "Subjeknya 'the population' (tunggal), bukan 'cities'. Jadi verb harus 'grows'. 'Many people move' sudah benar karena 'people' jamak." }
  ]
},
{
  id: "F05", lv: 1, title: "The Verb to be", efe: "EFE Level 1 · Bab 5",
  why: "TOEFL sering menguji pilihan is/are sesuai subjek, there is/there are, dan kesalahan 'to be + verb biasa' seperti 'are agree'. Semuanya berawal dari aturan dasar to be.",
  slides: [
    {
      h: "am / is / are: sebelum kata sifat, kata benda, atau tempat",
      txt: "**To be** dipakai kalau sesudah subjek ada **kata sifat** (tired, happy), **kata benda** (a nurse), atau **tempat** (in the library).\nI **am** · he/she/it **is** · you/we/they **are**.\n**Negatif**: tambah **not** → I'm not, isn't, aren't.\n**Pertanyaan**: pindahkan to be ke depan → **Is** she a nurse?\nMasa lampau (sekilas): I/he/she/it **was**, you/we/they **were**.",
      rule: "Subjek + am/is/are + adjective / noun / tempat",
      ex: [["I **am** tired.", "Aku lelah."], ["Dewi **is** a nurse.", "Dewi seorang perawat."], ["We **are** in the library.", "Kami di perpustakaan."], ["Are you hungry? — No, **I'm not**.", "Kamu lapar? — Tidak."], ["Yesterday the shop **was** closed.", "Kemarin tokonya tutup."]],
      mc: [
        { q: "My parents ___ in Surabaya now.", o: ["is", "am", "are", "be"], a: 2, e: "'My parents' = they (jamak), jadi are. Sesudahnya tempat (in Surabaya), jadi memang butuh to be." },
        { q: "___ Andi a student?", o: ["Are", "Is", "Does", "Am"], a: 1, e: "Andi = he, dan sesudahnya kata benda 'a student', jadi to be: Is. Bukan 'Does' karena tidak ada verb biasa." },
        { q: "Yesterday I ___ sick, but today I am fine.", o: ["am", "were", "is", "was"], a: 3, e: "'Yesterday' = masa lampau. Untuk I, bentuk lampaunya was." },
        { q: "The rooms in this kos ___ very clean.", o: ["aren't", "isn't", "don't", "doesn't"], a: 0, e: "Subjek 'the rooms' jamak dan sesudahnya kata sifat 'clean', jadi aren't." }
      ],
      es: [
        { q: "Terjemahkan: Saya bukan dokter.", a: ["I am not a doctor"], e: "Negatif to be: I am not + kata benda." },
        { q: "Ubah ke kalimat tanya: They are from Bali.", a: ["Are they from Bali"], e: "Pindahkan 'are' ke depan subjek: Are they...?" },
        { q: "Terjemahkan: Mereka di kantin.", a: ["They are in the canteen", "They are at the canteen", "They are in the cafeteria", "They are at the cafeteria"], e: "Bahasa Indonesia tidak menulis 'adalah', tapi bahasa Inggris wajib pakai to be sebelum tempat: They are..." }
      ],
      ctx: {
        type: "dialog", title: "Telepon dari ibu",
        lines: [
          ["W", "Ibu", "Where **are** you, Arif?", "Kamu di mana, Arif?"],
          ["M", "Arif", "**I'm** at the kos, Bu. **I'm** a little tired.", "Aku di kos, Bu. Aku agak capek."],
          ["W", "Ibu", "**Is** your friend Dani there too?", "Temanmu Dani juga di sana?"],
          ["M", "Arif", "No, he **isn't**. He **is** at the library. Yesterday we **were** busy with a test.", "Tidak. Dia di perpustakaan. Kemarin kami sibuk ujian."]
        ],
        qs: [{ q: "Where is Dani?", o: ["at the kos", "at home", "at the library", "at the test"], a: 2, e: "Arif berkata 'He is at the library'." }]
      }
    },
    {
      h: "Jangan pakai am/is/are + verb biasa · there is / there are",
      txt: "Kesalahan umum: **I am agree**, **She is work**. Verb biasa (agree, work, like, live) **tidak butuh** am/is/are.\nPilih salah satu: I **agree** (verb) atau I **am** happy (to be + kata sifat).\n**There is / There are** = 'ada':\n• **There is** + benda tunggal atau tak terhitung (a cat, some water)\n• **There are** + benda jamak (three banks)",
      rule: "Subjek + V1 (bukan am/is/are + V1) · There is + tunggal · There are + jamak",
      ex: [["I **agree** with you. (bukan: I am agree)", "Aku setuju denganmu."], ["She **works** at a bank. (bukan: She is work)", "Dia bekerja di bank."], ["**There is** a cat under the table.", "Ada seekor kucing di bawah meja."], ["**There are** three banks on this street.", "Ada tiga bank di jalan ini."]],
      mc: [
        { q: "I ___ with your idea.", o: ["am agree", "agree", "is agree", "agrees"], a: 1, e: "'Agree' adalah verb biasa, jadi tidak perlu am. Subjek I: agree (tanpa -s)." },
        { q: "There ___ two cups on the table.", o: ["is", "am", "be", "are"], a: 3, e: "Bendanya 'two cups' (jamak), jadi There are." },
        { q: "There ___ a mosque near my house.", o: ["is", "are", "have", "has"], a: 0, e: "Bendanya 'a mosque' (tunggal), jadi There is. 'There have' bukan cara bilang 'ada'." },
        { q: "My brother ___ in a factory.", o: ["is work", "working", "works", "is works"], a: 2, e: "'Work' adalah verb biasa, jadi tanpa is. Subjek he: works." }
      ],
      es: [
        { q: "Perbaiki kesalahannya: I am live in Bandung.", a: ["I live in Bandung"], e: "'Live' adalah verb biasa, jadi 'am' dibuang." },
        { q: "Terjemahkan: Ada banyak buku di tas saya.", a: ["There are many books in my bag", "There are a lot of books in my bag", "There are lots of books in my bag"], e: "Books jamak, jadi There are." },
        { q: "Perbaiki kesalahannya: There is five students in the room.", a: ["There are five students in the room"], e: "'Five students' jamak, jadi harus There are." }
      ],
      ctx: {
        type: "story", title: "Desaku",
        text: "My village **is** small and quiet. **There is** a river behind my house. **There are** many rice fields around it. The people **are** friendly. My neighbors **work** on the farm every day.",
        tr: "Desaku kecil dan tenang. Ada sungai di belakang rumahku. Ada banyak sawah di sekitarnya. Orang-orangnya ramah. Tetanggaku bekerja di ladang setiap hari.",
        qs: [
          { q: "Why does the story say 'My neighbors work', not 'My neighbors are work'?", o: ["because 'work' is a verb, so it doesn't need 'are'", "because the neighbors are friendly", "because 'are' is only for the past", "because 'work' is a place"], a: 0, e: "'Work' adalah verb biasa, jadi tidak boleh didahului are." },
          { q: "What is behind the writer's house?", o: ["rice fields", "a river", "a farm", "a school"], a: 1, e: "'There is a river behind my house.'" }
        ]
      }
    }
  ],
  toefl: [
    { q: "In the desert, ___ very little rain during most of the year.", o: ["there is", "it is", "there are", "they are"], a: 0, e: "Butuh arti 'ada', dan 'rain' tidak terhitung, jadi there is. 'There are' untuk benda jamak." },
    { q: "Pilih bagian yang SALAH: Most **scientists** (A) **are agree** (B) that regular **exercise** (C) improves **health** (D).", o: ["scientists", "are agree", "exercise", "health"], a: 1, e: "'Agree' adalah verb biasa, jadi tidak boleh ada 'are': Most scientists agree. Sama seperti kesalahan 'I am agree'." }
  ]
},
{
  id: "F06", lv: 1, title: "Question Words", efe: "EFE Level 1 · Bab 6",
  why: "TOEFL Listening penuh pertanyaan what/why/where, dan Structure sering menguji urutan kata setelah question word (kapan pakai do/does, kapan tidak). How many vs how much juga sering jadi jebakan.",
  slides: [
    {
      h: "Question word + to be atau + do/does",
      txt: "What = apa · Who = siapa · Where = di mana · When = kapan · Why = mengapa · How = bagaimana.\nPolanya ada dua:\n• Kalau tidak ada verb biasa → **QW + am/is/are + subjek**: Where **is** the station?\n• Kalau ada verb biasa → **QW + do/does + subjek + V1**: Where **do** you **live**?\nJangan tulis 'Why you are late?'. To be atau do/does harus **sebelum** subjek.",
      rule: "QW + am/is/are + subjek...? · QW + do/does + subjek + V1?",
      ex: [["**Where is** the bus station?", "Di mana terminal bus?"], ["**Where do** you **live**?", "Kamu tinggal di mana?"], ["**What time does** the class **start**?", "Jam berapa kelasnya mulai?"], ["**Why are** you sad?", "Kenapa kamu sedih?"]],
      mc: [
        { q: "Where ___ your sister work?", o: ["is", "do", "does", "are"], a: 2, e: "Ada verb biasa 'work', jadi pakai do/does. 'Your sister' = she, jadi does." },
        { q: "What ___ your name?", o: ["is", "does", "do", "are"], a: 0, e: "Tidak ada verb biasa, dan 'your name' tunggal, jadi to be: is." },
        { q: "When ___ they usually go to the market?", o: ["does", "are", "is", "do"], a: 3, e: "Ada verb biasa 'go' dan subjek 'they', jadi do." },
        { q: "___ is your birthday? — On June 10th.", o: ["Where", "When", "Who", "Why"], a: 1, e: "Jawabannya tanggal (waktu), jadi pertanyaannya When." }
      ],
      es: [
        { q: "Terjemahkan: Di mana kamu tinggal?", a: ["Where do you live"], e: "Ada verb 'live', jadi Where + do + you + live." },
        { q: "Buat pertanyaan untuk bagian yang ditebalkan: Siti works **in a hospital**.", a: ["Where does Siti work"], e: "Tempat → Where. Siti = she, jadi does, lalu verb polos 'work'." },
        { q: "Perbaiki kesalahannya: Why you are late?", a: ["Why are you late"], e: "To be harus sebelum subjek dalam pertanyaan: Why are you...?" }
      ],
      ctx: {
        type: "dialog", title: "Kenalan di kampus",
        lines: [
          ["M", "Yoga", "Hi! **What is** your name?", "Hai! Siapa namamu?"],
          ["W", "Putri", "I'm Putri. **Where do** you **come** from?", "Aku Putri. Kamu dari mana?"],
          ["M", "Yoga", "I come from Lampung. **Why are** you here so early?", "Aku dari Lampung. Kenapa kamu datang sepagi ini?"],
          ["W", "Putri", "My first class starts at seven. **When does** your class **start**?", "Kelas pertamaku mulai jam tujuh. Kelasmu mulai kapan?"],
          ["M", "Yoga", "At nine. So I have time for breakfast!", "Jam sembilan. Jadi aku sempat sarapan!"]
        ],
        qs: [{ q: "Why is Putri at the campus early?", o: ["She wants breakfast.", "Her class starts at seven.", "She lives near the campus.", "She comes from Lampung."], a: 1, e: "Putri menjawab 'My first class starts at seven'." }]
      }
    },
    {
      h: "Which, whose, how many/much/long · Who sebagai subjek vs objek",
      txt: "**Which** = yang mana (pilih dari beberapa) · **Whose** + benda = milik siapa · **How many** + benda jamak (bisa dihitung) · **How much** + benda tak terhitung atau harga · **How long** = berapa lama.\n**Who sebagai subjek** (menanyakan pelaku): TANPA do/does, verb langsung (+s): **Who lives** here?\n**Who sebagai objek** (menanyakan penerima): pakai do/does: **Who do** you **call** every night?\nHati-hati: **whose** (milik siapa) ≠ **who's** (who is).",
      rule: "Who + V-s (subjek) · Who + do/does + subjek + V1 (objek)",
      ex: [["**How many** students are in your class?", "Berapa mahasiswa di kelasmu?"], ["**How much** is this shirt?", "Berapa harga kemeja ini?"], ["**Whose** bag is this?", "Tas siapa ini?"], ["**Who called** you last night? — My mother called me.", "Siapa yang meneleponmu tadi malam? — Ibuku."], ["**Who do** you **meet** every Sunday? — I meet my grandmother.", "Siapa yang kamu temui setiap Minggu? — Nenekku."]],
      mc: [
        { q: "___ sugar do you want in your tea?", o: ["How many", "How much", "How long", "Which"], a: 1, e: "'Sugar' tidak bisa dihitung satu-satu, jadi How much." },
        { q: "___ lives in that big house? — Mr. Darto.", o: ["Who does", "Who do", "Who", "Whose"], a: 2, e: "Yang ditanya pelakunya (subjek), jadi Who langsung + verb 'lives', tanpa does." },
        { q: "___ phone is this? — It's Rina's.", o: ["Who", "Who's", "Which", "Whose"], a: 3, e: "Menanyakan pemilik + kata benda 'phone': Whose. 'Who's' = who is." },
        { q: "___ does the trip take? — About three hours.", o: ["How long", "How much", "How many", "When"], a: 0, e: "Jawabannya durasi (three hours), jadi How long." }
      ],
      es: [
        { q: "Terjemahkan: Berapa saudara kandung yang kamu punya?", a: ["How many brothers and sisters do you have", "How many siblings do you have", "How many brothers and sisters have you got", "How many siblings have you got"], e: "Saudara bisa dihitung (jamak), jadi How many + do you have." },
        { q: "Buat pertanyaan dengan Who untuk bagian yang ditebalkan: **Tono** cleans the kitchen every day.", a: ["Who cleans the kitchen every day"], e: "Yang ditanya subjek (Tono), jadi Who + cleans, tanpa does." },
        { q: "Perbaiki kesalahannya: How many money do you need?", a: ["How much money do you need"], e: "'Money' tidak bisa dihitung langsung, jadi How much." }
      ],
      ctx: {
        type: "story", title: "Payung yang tertinggal",
        text: "After class, Bu Rina finds a blue umbrella on a chair. She asks, \"**Whose** umbrella is this?\" Nobody answers. Then she asks, \"**Who sits** in this chair?\" Dodi says, \"Lina does. But she is at home now.\"",
        tr: "Setelah kelas, Bu Rina menemukan payung biru di sebuah kursi. Dia bertanya, \"Payung siapa ini?\" Tidak ada yang menjawab. Lalu dia bertanya, \"Siapa yang duduk di kursi ini?\" Dodi menjawab, \"Lina. Tapi dia sudah di rumah sekarang.\"",
        qs: [
          { q: "Why is there no 'does' in 'Who sits in this chair?'", o: ["because 'Who' is the subject of 'sits'", "because it is in the past", "because the chair is singular", "because Bu Rina is a teacher"], a: 0, e: "Who menanyakan pelaku (subjek), jadi langsung diikuti verb tanpa do/does." },
          { q: "Whose umbrella is it, probably?", o: ["Bu Rina's", "Dodi's", "Lina's", "Nobody's"], a: 2, e: "Payungnya ada di kursi Lina, jadi kemungkinan milik Lina." }
        ]
      }
    }
  ],
  toefl: [
    { q: "Scientists are still studying ___ some birds migrate thousands of kilometers each year.", o: ["why do", "why", "do why", "why does"], a: 1, e: "Ini bukan pertanyaan langsung, tapi bagian dari kalimat biasa, jadi tidak pakai do/does: why + subjek + verb. Ingat aturan dasar: do/does hanya untuk pertanyaan langsung." },
    { q: "Pilih bagian yang SALAH: Geologists can estimate **how much** (A) **years** (B) it **took** (C) for the canyon **to form** (D).", o: ["how much", "years", "took", "to form"], a: 0, e: "'Years' bisa dihitung (jamak), jadi harus 'how many years'. How much hanya untuk benda tak terhitung." }
  ]
}
);
