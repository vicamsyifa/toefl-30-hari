// Jalur Fondasi bagian B: tenses dasar (EFE Adult Level 1, Bab 7-11). Skema: lihat data/fondasi-a.js.
window.TOEFL = window.TOEFL || {};
(TOEFL.fondasi = TOEFL.fondasi || []).push(
{
  id: "F07", lv: 1, title: "Present Continuous Tense", efe: "EFE Level 1 · Bab 7",
  why: "Di TOEFL sering muncul bentuk 'be + V-ing' yang rusak, misalnya 'is build' atau 'developing' tanpa 'are'. Kalau kamu hafal rumus am/is/are + V-ing, kesalahan ini langsung kelihatan.",
  slides: [
    {
      h: "am / is / are + V-ing: kejadian yang SEDANG berlangsung",
      txt: "Present continuous dipakai untuk kegiatan yang **sedang terjadi sekarang**.\nKata penanda: **now, right now, at the moment, Look!, Listen!**\nPasangannya: I → **am** · he/she/it → **is** · you/we/they → **are**.\nEjaan -ing: make → mak**ing** (buang e) · run → ru**nning**, swim → swi**mming** (huruf akhir digandakan) · study → study**ing** (biasa).",
      rule: "Subject + am/is/are + V-ing",
      ex: [["Look! The baby **is sleeping**.", "Lihat! Bayinya sedang tidur."], ["I **am cooking** dinner right now.", "Aku sedang memasak makan malam sekarang."], ["They **are playing** football at the moment.", "Mereka sedang bermain sepak bola saat ini."], ["Tono **is running** to the bus stop.", "Tono sedang berlari ke halte bus."]],
      mc: [
        { q: "Be quiet! Dina ___ for her exam now.", o: ["studies", "is studying", "study", "are studying"], a: 1, e: "Ada 'now' = sedang terjadi, jadi pakai be + V-ing. Dina = she, jadi 'is studying'." },
        { q: "Look! The children ___ in the rain.", o: ["are running", "is running", "runs", "are runing"], a: 0, e: "'Look!' menandakan sedang terjadi. The children = mereka, jadi 'are'. Ejaan run → running (n digandakan)." },
        { q: "Right now we ___ lunch at the warung.", o: ["eat", "eating", "are eating", "is eating"], a: 2, e: "'Right now' = sedang. We pasangannya 'are'. 'eating' saja salah karena tidak ada be." },
        { q: "I ___ a letter to my mother at the moment.", o: ["writing", "is writing", "am writeing", "am writing"], a: 3, e: "'At the moment' = sedang. I pasangannya 'am'. Ejaan write → writing (e dibuang)." }
      ],
      es: [
        { q: "Terjemahkan: Saya sedang memasak nasi goreng sekarang.", a: ["I am cooking fried rice now", "I am cooking fried rice right now", "I am cooking nasi goreng now", "I am cooking nasi goreng right now", "Now I am cooking fried rice", "Right now I am cooking fried rice"], e: "Sedang + sekarang = present continuous: I am + cooking." },
        { q: "Perbaiki kesalahannya: She is swiming in the pool now.", a: ["She is swimming in the pool now"], e: "swim berakhir vokal + konsonan, jadi m digandakan: swimming." },
        { q: "Lengkapi dengan bentuk yang benar: Tom (make) ___ coffee in the kitchen right now.", a: ["Tom is making coffee in the kitchen right now"], e: "'Right now' = sedang. Tom = he → is. make → making (e dibuang)." }
      ],
      ctx: {
        type: "dialog", title: "Telepon sore hari",
        lines: [
          ["W", "Sari", "Hi, Budi! What **are** you **doing**?", "Hai, Budi! Kamu lagi ngapain?"],
          ["M", "Budi", "I **am watching** a football match on TV.", "Aku lagi nonton pertandingan sepak bola di TV."],
          ["W", "Sari", "Is your brother with you?", "Kakakmu bersamamu?"],
          ["M", "Budi", "No, he **is sleeping** in his room. And you?", "Tidak, dia sedang tidur di kamarnya. Kamu sendiri?"],
          ["W", "Sari", "I **am waiting** for the bus near the campus.", "Aku sedang menunggu bus dekat kampus."]
        ],
        qs: [{ q: "What is Budi's brother doing?", o: ["watching TV", "sleeping", "waiting for the bus", "playing football"], a: 1, e: "Budi berkata 'he is sleeping in his room', jadi kakaknya sedang tidur." }]
      }
    },
    {
      h: "Negatif, pertanyaan, dan kata kerja yang tidak memakai -ing",
      txt: "**Negatif**: tambah **not** sesudah am/is/are → I am not / isn't / aren't + V-ing.\n**Pertanyaan**: pindahkan am/is/are ke depan → **Are** you **listening**?\nJangan pakai do/does di present continuous.\n**Stative verbs** (perasaan, pikiran, keinginan) biasanya TIDAK memakai -ing walaupun sekarang: **know, like, love, want, need, understand, believe**.",
      rule: "S + am/is/are + not + V-ing · Am/Is/Are + S + V-ing?",
      ex: [["He **isn't working** today.", "Dia tidak sedang bekerja hari ini."], ["**Are** you **listening** to me?", "Kamu sedang mendengarkan aku?"], ["I **know** the answer. (bukan: I am knowing)", "Aku tahu jawabannya."], ["She **wants** a new phone now.", "Dia ingin HP baru sekarang."]],
      mc: [
        { q: "Sorry, I ___ this word. What does it mean?", o: ["am not understanding", "don't understand", "not understand", "am not understand"], a: 1, e: "'Understand' adalah stative verb (kegiatan pikiran), jadi tidak memakai -ing. Negatifnya: don't understand." },
        { q: "___ they playing badminton now?", o: ["Do", "Is", "Are", "Does"], a: 2, e: "Ada 'playing' (V-ing), jadi pertanyaannya pakai be, bukan do. They pasangannya 'Are'." },
        { q: "Rani ___ TV now. She is reading a book.", o: ["isn't watching", "doesn't watching", "aren't watching", "not watching"], a: 0, e: "Rani = she → is. Negatif present continuous: isn't + V-ing. 'doesn't' tidak dipakai dengan V-ing." },
        { q: "Right now Andi ___ a cold drink. It is very hot.", o: ["is wanting", "want", "wanting", "wants"], a: 3, e: "'Want' adalah stative verb, jadi tetap simple present walaupun ada 'right now'. Andi = he → wants." }
      ],
      es: [
        { q: "Ubah ke kalimat negatif: They are eating at the canteen.", a: ["They are not eating at the canteen"], e: "Tambahkan 'not' sesudah 'are': are not (aren't) eating." },
        { q: "Ubah ke kalimat tanya: She is reading a novel.", a: ["Is she reading a novel"], e: "Pindahkan 'is' ke depan subjek: Is she reading...?" },
        { q: "Perbaiki kesalahannya: I am knowing the answer.", a: ["I know the answer"], e: "'Know' adalah stative verb, jadi tidak memakai -ing: I know." }
      ],
      ctx: {
        type: "story", title: "Sore di kos",
        text: "It is five o'clock in the afternoon. Dewi **is sitting** in her room at the kos. She **is not studying**; she **is listening** to music. Her roommate, Ayu, **is cooking** instant noodles. Dewi **likes** the smell, and now she **wants** some noodles too.",
        tr: "Sekarang jam lima sore. Dewi sedang duduk di kamarnya di kos. Dia tidak sedang belajar; dia sedang mendengarkan musik. Teman sekamarnya, Ayu, sedang memasak mi instan. Dewi suka baunya, dan sekarang dia juga ingin mi.",
        qs: [
          { q: "What is Ayu doing?", o: ["studying", "listening to music", "cooking noodles", "sleeping"], a: 2, e: "Ceritanya berkata 'Ayu, is cooking instant noodles'." },
          { q: "Why does the story say 'she wants', not 'she is wanting'?", o: ["because 'want' is a stative verb", "because it happens every day", "because Dewi is a student", "because 'want' is a past verb"], a: 0, e: "'Want' menunjukkan keinginan (stative verb), jadi tidak memakai -ing walaupun terjadi sekarang." }
        ]
      }
    }
  ],
  toefl: [
    { q: "At present, many scientists ___ new ways to store solar energy.", o: ["develop are", "developing", "are developing", "is developed"], a: 2, e: "'At present' = sekarang. Subjek jamak 'scientists' butuh 'are' + V-ing. 'developing' tanpa be bukan kata kerja lengkap." },
    { q: "Pilih bagian yang SALAH: Currently, the city **is** (A) **build** (B) a new bridge **across** (C) the **river** (D).", o: ["is", "build", "across", "river"], a: 1, e: "Sesudah 'is' untuk kegiatan yang sedang berlangsung harus V-ing: is building. Rumusnya tetap be + V-ing." }
  ]
},
{
  id: "F08", lv: 1, title: "Simple Past Tense", efe: "EFE Level 1 · Bab 8",
  why: "TOEFL sering memberi penanda waktu lampau (in 1869, ago, last century) lalu menguji apakah verb-nya sudah V2. Kesalahan 'did not knew' juga sering muncul di Written Expression.",
  slides: [
    {
      h: "V2 beraturan (-ed) dan was/were",
      txt: "Simple past dipakai untuk kejadian yang **sudah selesai** di waktu lampau.\nKata penanda: **yesterday, last night/week/year, ... ago, in 2019**.\nKata kerja beraturan: tambah **-ed** → work**ed**, play**ed**. Ejaan: study → stud**ied** (y jadi i), stop → sto**pped** (huruf akhir digandakan).\nUntuk 'be': I/he/she/it → **was** · you/we/they → **were**.",
      rule: "Subject + V2 / was / were + ... yesterday / last ... / ... ago / in 2019",
      ex: [["I **watched** a movie last night.", "Aku menonton film tadi malam."], ["We **visited** our grandmother two days ago.", "Kami mengunjungi nenek dua hari yang lalu."], ["She **was** sick yesterday.", "Dia sakit kemarin."], ["They **were** students in 2019.", "Mereka masih mahasiswa pada tahun 2019."]],
      mc: [
        { q: "We ___ very tired last night.", o: ["was", "are", "were", "be"], a: 2, e: "'Last night' = lampau. We pasangannya 'were', bukan 'was'." },
        { q: "Dimas ___ football with his friends yesterday.", o: ["plays", "played", "playing", "is playing"], a: 1, e: "'Yesterday' menandakan masa lampau, jadi pakai V2: played." },
        { q: "My mother ___ the house two hours ago.", o: ["cleaned", "cleans", "is cleaning", "clean"], a: 0, e: "'Two hours ago' = sudah lewat, jadi simple past: cleaned." },
        { q: "She ___ English at a course in 2020.", o: ["studys", "studyed", "studies", "studied"], a: 3, e: "'In 2020' = tahun yang sudah lewat. study berakhir konsonan + y, jadi y → i + ed: studied." }
      ],
      es: [
        { q: "Terjemahkan: Saya bekerja di kantor kemarin.", a: ["I worked at the office yesterday", "I worked in the office yesterday", "Yesterday I worked at the office", "Yesterday I worked in the office", "I worked at my office yesterday"], e: "Ada 'kemarin', jadi work → worked (V2)." },
        { q: "Ubah ke simple past dengan 'last Sunday': They play tennis every Sunday.", a: ["They played tennis last Sunday"], e: "Waktu lampau 'last Sunday' → play menjadi played." },
        { q: "Perbaiki kesalahannya: I was study at home last night.", a: ["I studied at home last night", "I was studying at home last night"], e: "'was' tidak boleh diikuti V1. Pakai V2 saja: I studied (atau was + V-ing: was studying)." }
      ],
      ctx: {
        type: "dialog", title: "Senin pagi di kantor",
        lines: [
          ["W", "Rina", "How **was** your weekend, Pak Joko?", "Bagaimana akhir pekanmu, Pak Joko?"],
          ["M", "Joko", "It **was** great. I **visited** my parents in Solo.", "Menyenangkan. Saya mengunjungi orang tua di Solo."],
          ["W", "Rina", "Nice! How long **were** you there?", "Asyik! Berapa lama Bapak di sana?"],
          ["M", "Joko", "Only two days. We **cooked** together and **watched** old movies.", "Hanya dua hari. Kami memasak bersama dan menonton film lama."]
        ],
        qs: [{ q: "Where was Pak Joko last weekend?", o: ["in his office", "in Solo", "at Rina's house", "in a cinema"], a: 1, e: "Pak Joko berkata 'I visited my parents in Solo'." }]
      }
    },
    {
      h: "V2 tidak beraturan: harus dihafal",
      txt: "Banyak kata kerja penting **tidak** memakai -ed. Bentuk V2-nya berubah sendiri:\ngo → **went** · buy → **bought** · eat → **ate** · take → **took** · see → **saw** · make → **made** · write → **wrote** · come → **came** · have → **had** · get → **got** · drink → **drank** · wake → **woke**\nTips: hafalkan 3–5 kata per hari dan buat kalimat tentang kegiatanmu kemarin.",
      rule: "Subject + V2 tidak beraturan (went, bought, ate, ...)",
      ex: [["I **went** to the market this morning.", "Aku pergi ke pasar tadi pagi."], ["She **bought** a new bag last week.", "Dia membeli tas baru minggu lalu."], ["We **ate** bakso at the warung yesterday.", "Kami makan bakso di warung kemarin."], ["He **wrote** a letter to his friend three days ago.", "Dia menulis surat untuk temannya tiga hari lalu."]],
      mc: [
        { q: "I ___ my teacher at the mall yesterday.", o: ["saw", "see", "seed", "seen"], a: 0, e: "'Yesterday' = lampau. see adalah kata tidak beraturan: see → saw. 'seen' adalah V3, bukan V2." },
        { q: "Last night I ___ a strange dream.", o: ["have", "haved", "had", "has"], a: 2, e: "'Last night' = lampau. have → had (tidak beraturan, bukan 'haved')." },
        { q: "My sister ___ a cake for my birthday two days ago.", o: ["makes", "maked", "make", "made"], a: 3, e: "'Two days ago' = lampau. make → made, tidak memakai -ed." },
        { q: "Rudi ___ to Bali with his family last month.", o: ["goed", "went", "goes", "gone"], a: 1, e: "'Last month' = lampau. go → went. 'gone' adalah V3 dan butuh have/has." }
      ],
      es: [
        { q: "Terjemahkan: Kami makan bakso kemarin.", a: ["We ate bakso yesterday", "Yesterday we ate bakso", "We ate meatballs yesterday", "Yesterday we ate meatballs", "We ate meatball soup yesterday"], e: "eat → ate (V2 tidak beraturan) karena ada 'kemarin'." },
        { q: "Lengkapi dengan V2: She (take) ___ the bus to work last Monday.", a: ["She took the bus to work last Monday"], e: "'Last Monday' = lampau. take → took." },
        { q: "Perbaiki kesalahannya: He buyed a new phone last week.", a: ["He bought a new phone last week"], e: "buy tidak beraturan: V2-nya bought, bukan buyed." }
      ],
      ctx: {
        type: "story", title: "Hari Minggu Andi",
        text: "Last Sunday, Andi **woke** up early. He **went** to the market with his mother. They **bought** vegetables and fish. In the afternoon, Andi **made** fried rice for lunch, and his family **ate** it together.",
        tr: "Minggu lalu, Andi bangun pagi-pagi. Dia pergi ke pasar bersama ibunya. Mereka membeli sayur dan ikan. Siangnya, Andi membuat nasi goreng untuk makan siang, dan keluarganya memakannya bersama.",
        qs: [
          { q: "What did Andi make for lunch?", o: ["fish soup", "a cake", "fried rice", "vegetable salad"], a: 2, e: "Ceritanya berkata 'Andi made fried rice for lunch'." },
          { q: "Which word is the past form of 'go' in the story?", o: ["woke", "went", "made", "ate"], a: 1, e: "go → went. Woke dari wake, made dari make, ate dari eat." }
        ]
      }
    },
    {
      h: "Negatif & pertanyaan: did + V1",
      txt: "Untuk negatif dan pertanyaan, pakai **did**. Karena 'did' sudah menunjukkan masa lampau, kata kerjanya **kembali ke V1**.\nNegatif: **did not (didn't) + V1** → I didn't go.\nPertanyaan: **Did + S + V1?** → Did you go?\nSALAH: *She didn't went* / *Did you saw?*\nKalimat dengan was/were tidak memakai did: **wasn't / weren't**, **Was** she...? **Were** they...?",
      rule: "S + did not + V1 · Did + S + V1 ...?",
      ex: [["I **didn't go** to class yesterday.", "Aku tidak masuk kelas kemarin."], ["**Did** you **see** the news last night?", "Kamu lihat berita tadi malam?"], ["She **didn't buy** anything.", "Dia tidak membeli apa-apa."], ["**Were** they at home last night?", "Apakah mereka di rumah tadi malam?"]],
      mc: [
        { q: "___ you call your mother yesterday?", o: ["Do", "Were", "Did", "Was"], a: 2, e: "Ada 'yesterday' dan kata kerja biasa 'call', jadi pertanyaannya pakai Did + V1." },
        { q: "We ___ at the party last Saturday. We were at home.", o: ["weren't", "didn't", "wasn't", "don't"], a: 0, e: "Tidak ada kata kerja lain, hanya 'be' (at the party). We → were, negatifnya weren't. Did tidak dipakai dengan was/were." },
        { q: "Lina didn't ___ her homework last night.", o: ["finished", "finish", "finishes", "finishing"], a: 1, e: "Sesudah 'didn't' kata kerja kembali ke V1: finish. 'Did' sudah menunjukkan lampau." },
        { q: "Did he ___ the train to Bandung last week?", o: ["took", "takes", "taking", "take"], a: 3, e: "Pola pertanyaan: Did + S + V1. Jadi take, bukan took." }
      ],
      es: [
        { q: "Ubah ke kalimat negatif: He went to the library yesterday.", a: ["He did not go to the library yesterday"], e: "Pakai did not + V1. went kembali menjadi go." },
        { q: "Ubah ke kalimat tanya: They watched the film last night.", a: ["Did they watch the film last night"], e: "Did di depan, lalu watched kembali ke V1: watch." },
        { q: "Perbaiki kesalahannya: She didn't came to work yesterday.", a: ["She did not come to work yesterday"], e: "Sesudah didn't harus V1: come, bukan came." }
      ],
      ctx: {
        type: "dialog", title: "Tidak masuk kuliah",
        lines: [
          ["M", "Fajar", "**Did** you **come** to the lecture yesterday?", "Kamu datang ke kuliah kemarin?"],
          ["W", "Nisa", "No, I **didn't**. I **was** sick.", "Tidak. Aku sakit."],
          ["M", "Fajar", "Oh, sorry. **Did** you **go** to the doctor?", "Oh, kasihan. Kamu ke dokter?"],
          ["W", "Nisa", "Yes, I did. But I **didn't get** the notes. Can I copy yours?", "Iya. Tapi aku tidak dapat catatannya. Boleh aku salin punyamu?"],
          ["M", "Fajar", "Sure. The lecturer **didn't give** any homework.", "Boleh. Dosennya tidak memberi PR."]
        ],
        qs: [{ q: "Why didn't Nisa come to the lecture?", o: ["She went to Bali.", "She was sick.", "She didn't have the notes.", "She had homework."], a: 1, e: "Nisa berkata 'I was sick'." }]
      }
    }
  ],
  toefl: [
    { q: "In 1869, the first transcontinental railroad in the United States ___ completed.", o: ["were", "is", "has", "was"], a: 3, e: "'In 1869' adalah waktu lampau tertentu, dan subjeknya tunggal (railroad), jadi 'was completed'." },
    { q: "Pilih bagian yang SALAH: The early settlers **did not** (A) **knew** (B) how to grow crops **in** (C) the **dry** (D) climate.", o: ["did not", "knew", "in", "dry"], a: 1, e: "Sesudah 'did not' harus V1: did not know. Ini aturan dasar did + V1 yang sama." }
  ]
},
{
  id: "F09", lv: 1, title: "Past Continuous", efe: "EFE Level 1 · Bab 9",
  why: "Di TOEFL, past continuous sering muncul dalam kalimat dengan 'when' atau 'while', dan yang diuji biasanya was/were yang cocok dengan subjek atau bentuk V-ing-nya.",
  slides: [
    {
      h: "was / were + V-ing: sedang terjadi di waktu lampau",
      txt: "Past continuous menceritakan kegiatan yang **sedang berlangsung** pada suatu saat di masa lalu.\nContoh penanda: **at 8 p.m. last night, at this time yesterday, at that moment**.\nI/he/she/it → **was** + V-ing · you/we/they → **were** + V-ing.\nNegatif: wasn't / weren't + V-ing. Pertanyaan: **Was/Were** + S + V-ing?",
      rule: "Subject + was/were + V-ing",
      ex: [["At 8 p.m. last night, I **was watching** TV.", "Jam 8 tadi malam, aku sedang menonton TV."], ["Yesterday at noon, we **were having** lunch at the warung.", "Kemarin siang, kami sedang makan siang di warung."], ["She **wasn't sleeping** at 11 p.m.; she **was studying**.", "Jam 11 malam dia tidak sedang tidur; dia sedang belajar."], ["**Were** you **working** at 7 this morning?", "Apakah kamu sedang bekerja jam 7 tadi pagi?"]],
      mc: [
        { q: "The students ___ for the test at this time yesterday.", o: ["were studying", "was studying", "are studying", "study"], a: 0, e: "'At this time yesterday' = sedang terjadi di masa lalu. Students jamak → were studying." },
        { q: "At nine o'clock last night, my father ___ the news.", o: ["watches", "was watching", "were watching", "is watching"], a: 1, e: "Jam tertentu di masa lalu + sedang berlangsung = was/were + V-ing. My father = he → was." },
        { q: "___ you sleeping at midnight last night?", o: ["Was", "Did", "Were", "Are"], a: 2, e: "Ada 'sleeping' dan waktu lampau, jadi pakai was/were. You pasangannya 'were'." },
        { q: "I called Mira at 6 p.m., but she didn't answer. She ___ a shower.", o: ["takes", "was take", "is taking", "was taking"], a: 3, e: "Saat ditelepon (lampau) Mira sedang mandi: was + V-ing. 'was take' salah karena tanpa -ing." }
      ],
      es: [
        { q: "Terjemahkan: Mereka sedang bermain bola kemarin sore.", a: ["They were playing football yesterday afternoon", "They were playing soccer yesterday afternoon", "Yesterday afternoon they were playing football", "Yesterday afternoon they were playing soccer", "They were playing ball yesterday afternoon"], e: "Sedang + waktu lampau = were + playing (they → were)." },
        { q: "Ubah ke kalimat negatif: He was driving at that time.", a: ["He was not driving at that time"], e: "Tambah 'not' sesudah was: was not (wasn't) driving." },
        { q: "Perbaiki kesalahannya: We was waiting for the bus at that time.", a: ["We were waiting for the bus at that time"], e: "We selalu berpasangan dengan 'were', bukan 'was'." }
      ],
      ctx: {
        type: "story", title: "Malam mati lampu",
        text: "Last night, there was a blackout in our kos at 8 p.m. At that moment, I **was doing** my homework. My roommates **were watching** a movie on a laptop. Mbak Sri, the owner, **was cooking** in the kitchen. Nobody **was sleeping**, so we all sat outside and talked.",
        tr: "Tadi malam, terjadi mati lampu di kos kami jam 8. Saat itu, aku sedang mengerjakan PR. Teman-teman sekamarku sedang menonton film di laptop. Mbak Sri, pemilik kos, sedang memasak di dapur. Tidak ada yang sedang tidur, jadi kami semua duduk di luar dan mengobrol.",
        qs: [
          { q: "What was Mbak Sri doing at 8 p.m.?", o: ["watching a movie", "doing homework", "sleeping", "cooking"], a: 3, e: "Ceritanya berkata 'Mbak Sri, the owner, was cooking in the kitchen'." },
          { q: "Why does the story say 'My roommates were watching' and not 'was watching'?", o: ["because 'roommates' is plural", "because it happened last night", "because the movie was long", "because 'were' is for questions"], a: 0, e: "Roommates jamak (mereka), jadi pasangannya 'were'." }
        ]
      }
    },
    {
      h: "when vs while: aksi panjang dipotong aksi pendek",
      txt: "Gabungan yang sangat umum: aksi **panjang** (past continuous) **dipotong** aksi **pendek** (simple past).\n**when** + aksi pendek (V2): I was eating **when** you **arrived**.\n**while** + aksi panjang (was/were + V-ing): **While** I **was eating**, you arrived.\nKalau dua aksi panjang terjadi bersamaan, keduanya past continuous.",
      rule: "S + was/were + V-ing + when + S + V2 · While + S + was/were + V-ing, S + V2",
      ex: [["I **was eating** when you **arrived**.", "Aku sedang makan ketika kamu datang."], ["**While** we **were walking** home, it **started** to rain.", "Saat kami sedang berjalan pulang, hujan mulai turun."], ["My phone **rang** while I **was taking** a bath.", "HP-ku berbunyi saat aku sedang mandi."], ["I **was cooking** while my sister **was washing** the dishes.", "Aku sedang memasak sementara adikku sedang mencuci piring."]],
      mc: [
        { q: "Choose the correct sentence.", o: ["I was sleeping when the earthquake happened.", "I was sleeping when the earthquake was happen.", "I sleeping when the earthquake happened.", "I was sleep when the earthquake happened."], a: 0, e: "Aksi panjang (was sleeping) dipotong aksi pendek (happened, V2). Opsi lain kehilangan was atau -ing." },
        { q: "I was taking a shower when the phone ___.", o: ["was ringing", "rang", "rings", "ring"], a: 1, e: "Telepon berbunyi adalah aksi pendek yang memotong, dan sesudah 'when' di sini pakai V2: rang." },
        { q: "My mother was cooking ___ I came home.", o: ["while", "during", "when", "at"], a: 2, e: "'I came home' adalah aksi pendek (V2), jadi pakai 'when'. 'While' dipakai dengan aksi panjang (was/were + V-ing)." },
        { q: "The baby was sleeping when the dog ___ loudly.", o: ["bark", "was bark", "barking", "barked"], a: 3, e: "Aksi pendek yang memotong tidur bayi memakai simple past: barked." }
      ],
      es: [
        { q: "Gabungkan dengan 'when': I was reading. The lights went out.", a: ["I was reading when the lights went out"], e: "Aksi panjang (was reading) + when + aksi pendek (went out)." },
        { q: "Terjemahkan: Hujan mulai turun saat saya sedang berjalan ke kampus.", a: ["It started to rain while I was walking to campus", "It started to rain while I was walking to the campus", "It started raining while I was walking to campus", "It started raining while I was walking to the campus", "While I was walking to campus, it started to rain", "While I was walking to campus it started to rain", "While I was walking to the campus, it started to rain", "It started to rain when I was walking to campus", "It began to rain while I was walking to campus"], e: "Berjalan = aksi panjang (was walking), hujan mulai = aksi pendek (started)." },
        { q: "Perbaiki kesalahannya: She cooked when I was arriving.", a: ["She was cooking when I arrived"], e: "Memasak = aksi panjang (was cooking); tiba = aksi pendek (arrived)." }
      ],
      ctx: {
        type: "dialog", title: "Kenapa terlambat?",
        lines: [
          ["M", "Pak Agus", "Why are you late, Tika?", "Kenapa kamu terlambat, Tika?"],
          ["W", "Tika", "Sorry, sir. I **was riding** to the office **when** my tire **went** flat.", "Maaf, Pak. Saya sedang naik motor ke kantor ketika ban saya kempes."],
          ["M", "Pak Agus", "Oh no! Did anyone help you?", "Aduh! Ada yang menolongmu?"],
          ["W", "Tika", "Yes. **While** I **was waiting** by the road, a kind man **stopped** and **fixed** it.", "Ya. Saat saya sedang menunggu di pinggir jalan, seorang pria baik berhenti dan memperbaikinya."],
          ["M", "Pak Agus", "Good. We **were discussing** the new project when you **came** in. Please sit down.", "Baik. Kami sedang membahas proyek baru ketika kamu masuk. Silakan duduk."]
        ],
        qs: [{ q: "What happened while Tika was waiting by the road?", o: ["Her tire went flat.", "A man stopped and helped her.", "She joined the meeting.", "She called Pak Agus."], a: 1, e: "Tika berkata 'While I was waiting by the road, a kind man stopped and fixed it'." }]
      }
    }
  ],
  toefl: [
    { q: "When the fire alarm rang, most of the employees ___ in the main hall.", o: ["was working", "working", "were working", "worked were"], a: 2, e: "Aksi panjang dipotong 'rang'. Subjeknya 'most of the employees' (jamak), jadi were + V-ing." },
    { q: "Pilih bagian yang SALAH: **While** (A) the researchers **was** (B) **collecting** (C) samples, a storm **destroyed** (D) their camp.", o: ["While", "was", "collecting", "destroyed"], a: 1, e: "'The researchers' jamak, jadi harus 'were collecting'. Aturan dasarnya: they/jamak → were." }
  ]
},
{
  id: "F10", lv: 1, title: "Simple Future Tense", efe: "EFE Level 1 · Bab 10",
  why: "Will adalah modal, jadi sesudahnya selalu V1 tanpa to, -s, atau -ing. TOEFL sering menyelipkan 'will opens' atau 'will to go' di Written Expression.",
  slides: [
    {
      h: "will + V1: keputusan spontan, janji, perkiraan",
      txt: "**will + V1** dipakai untuk:\n1) **keputusan spontan** yang diambil saat itu juga (It's cold. I'll close the window.)\n2) **janji / tawaran** (I'll help you.)\n3) **perkiraan / pendapat** (I think it will rain.)\nNegatif: **will not = won't**. Pertanyaan: **Will** + S + V1?\nSALAH: *will to go, will goes, will going*. Sesudah will selalu V1 polos.",
      rule: "Subject + will / won't + V1",
      ex: [["It's cold. I **will close** the window.", "Dingin. Aku akan menutup jendelanya."], ["I **will call** you tonight. I promise.", "Aku akan meneleponmu nanti malam. Janji."], ["Don't worry, I **won't tell** anyone.", "Tenang, aku tidak akan bilang siapa-siapa."], ["I think it **will rain** tomorrow.", "Kurasa besok akan hujan."]],
      mc: [
        { q: "I promise I ___ late again.", o: ["don't will be", "willn't be", "won't be", "will not being"], a: 2, e: "Janji memakai will. Negatifnya will not = won't, lalu V1 polos: be." },
        { q: "The phone is ringing. I ___ it.", o: ["will answer", "will to answer", "answering", "will answers"], a: 0, e: "Keputusan spontan saat itu juga: will + V1. Tidak boleh 'to' atau '-s' sesudah will." },
        { q: "___ you help me with this box, please?", o: ["Are", "Do", "Is", "Will"], a: 3, e: "Meminta tolong dengan sopan: Will you + V1...? 'Are you help' dan 'Is you' salah susunan." },
        { q: "Tomorrow Sinta ___ 20 years old.", o: ["is going be", "will be", "will is", "be"], a: 1, e: "Sesudah will harus V1. V1 dari is/am/are adalah 'be', jadi will be." }
      ],
      es: [
        { q: "Terjemahkan: Saya akan meneleponmu besok.", a: ["I will call you tomorrow", "Tomorrow I will call you", "I will phone you tomorrow", "I am going to call you tomorrow"], e: "Akan = will + V1: will call." },
        { q: "Ubah ke kalimat negatif: She will come to the party.", a: ["She will not come to the party"], e: "Tambah 'not' sesudah will: will not (won't) come." },
        { q: "Perbaiki kesalahannya: He will goes to Jakarta next week.", a: ["He will go to Jakarta next week", "He is going to go to Jakarta next week"], e: "Sesudah will selalu V1 tanpa -s: will go." }
      ],
      ctx: {
        type: "dialog", title: "Pesan makan di warung",
        lines: [
          ["W", "Bu Ani", "What would you like, Mas?", "Mau pesan apa, Mas?"],
          ["M", "Rizal", "Hmm... I **will have** fried rice and iced tea, please.", "Hmm... saya pesan nasi goreng dan es teh."],
          ["W", "Bu Ani", "Sorry, we don't have ice today.", "Maaf, hari ini tidak ada es."],
          ["M", "Rizal", "OK, **I'll take** hot tea then.", "Oke, saya ambil teh panas saja."],
          ["W", "Bu Ani", "Sure. I **will bring** it in five minutes.", "Baik. Saya antar lima menit lagi."]
        ],
        qs: [{ q: "Why does Rizal say 'I'll take hot tea'?", o: ["He planned it yesterday.", "He decides at that moment.", "He drinks hot tea every day.", "He is drinking tea now."], a: 1, e: "Rizal baru memutuskan setelah tahu es tidak ada, jadi keputusan spontan memakai will." }]
      }
    },
    {
      h: "be going to + V1: rencana dan bukti",
      txt: "**am/is/are going to + V1** dipakai untuk:\n1) **rencana** yang sudah diputuskan sebelumnya (tiket sudah dibeli, sudah janjian).\n2) **perkiraan dengan bukti** yang terlihat sekarang (awan gelap → It's going to rain).\nBedanya dengan will: will = baru memutuskan saat bicara; going to = sudah direncanakan atau ada bukti.\nJangan lupa am/is/are, dan sesudah 'to' pakai V1.",
      rule: "Subject + am/is/are + going to + V1",
      ex: [["I **am going to visit** my grandmother next week.", "Aku akan mengunjungi nenek minggu depan (sudah direncanakan)."], ["Look at those dark clouds! It **is going to rain**.", "Lihat awan gelap itu! Sebentar lagi hujan."], ["We **are going to buy** a new motorbike this year.", "Kami akan membeli motor baru tahun ini."], ["**Are** you **going to study** tonight?", "Kamu mau belajar nanti malam?"]],
      mc: [
        { q: "I have already bought the ticket. I ___ to Surabaya next Friday.", o: ["will flying", "am going to fly", "going to fly", "am go to fly"], a: 1, e: "Tiket sudah dibeli = rencana, jadi be going to + V1. I → am going to fly." },
        { q: "A: I don't have a pen. B: No problem, I ___ you mine.", o: ["am going to lend", "going to lend", "will lend", "will lends"], a: 2, e: "B baru memutuskan saat itu juga (tawaran spontan), jadi will + V1: will lend." },
        { q: "They ___ get married in December. They booked the hall last month.", o: ["will going to", "are going", "is going to", "are going to"], a: 3, e: "Gedung sudah dipesan = rencana. They → are going to + V1." },
        { q: "Look at that man on the ladder! He ___ fall.", o: ["is going to", "will to", "going to", "are going to"], a: 0, e: "Ada bukti yang terlihat sekarang ('Look!': orangnya hampir jatuh), jadi be going to. He → is going to." }
      ],
      es: [
        { q: "Terjemahkan (sudah direncanakan): Kami akan pergi ke pantai minggu depan.", a: ["We are going to go to the beach next week", "We are going to the beach next week", "Next week we are going to go to the beach", "We are going to visit the beach next week"], e: "Rencana = are going to + V1 (go)." },
        { q: "Ubah ke kalimat tanya: He is going to sell his car.", a: ["Is he going to sell his car"], e: "Pindahkan 'is' ke depan: Is he going to sell...?" },
        { q: "Perbaiki kesalahannya: I am going to studying tonight.", a: ["I am going to study tonight"], e: "Sesudah 'going to' harus V1: study, bukan studying." }
      ],
      ctx: {
        type: "story", title: "Rencana liburan Maya",
        text: "Maya has a plan for the holiday. She **is going to visit** her cousin in Yogyakarta. She bought the train ticket yesterday. Her mother says, \"It's a long trip. I **will make** some snacks for you.\" Maya smiles and says, \"Thanks, Mom. I **will call** you when I arrive.\"",
        tr: "Maya punya rencana untuk liburan. Dia akan mengunjungi sepupunya di Yogyakarta. Dia membeli tiket kereta kemarin. Ibunya berkata, \"Perjalanannya jauh. Ibu akan buatkan camilan untukmu.\" Maya tersenyum dan berkata, \"Makasih, Bu. Aku akan telepon kalau sudah sampai.\"",
        qs: [
          { q: "Why does the story use 'is going to visit' for Maya's trip?", o: ["It is a sudden decision.", "It happens every holiday.", "It is happening now.", "It is a plan she made before."], a: 3, e: "Maya sudah membeli tiket kemarin, jadi kunjungan itu rencana: be going to." },
          { q: "'I will make some snacks for you' is an example of...", o: ["a plan from last month", "an offer decided at that moment", "a habit", "an action in the past"], a: 1, e: "Ibu menawarkan bantuan saat itu juga, jadi memakai will." }
        ]
      }
    }
  ],
  toefl: [
    { q: "Experts predict that the population of the city ___ by 2050.", o: ["will doubles", "will to double", "will double", "doubling will"], a: 2, e: "Perkiraan masa depan memakai will + V1 polos: will double. Tanpa -s dan tanpa to." },
    { q: "Pilih bagian yang SALAH: The new **museum** (A) **will** (B) **opens** (C) to the public **next** (D) spring.", o: ["museum", "will", "opens", "next"], a: 2, e: "Sesudah will harus V1: will open. Aturan dasarnya: modal + V1." }
  ]
},
{
  id: "F11", lv: 1, title: "Present Perfect Tense", efe: "EFE Level 1 · Bab 11",
  why: "Have/has + V3 adalah salah satu pola paling sering diuji di TOEFL: 'has went', 'have wrote', atau since/for yang tertukar. Kalau kamu hafal V3 dan tahu kapan memakai simple past, banyak soal jadi mudah.",
  slides: [
    {
      h: "have / has + V3: pengalaman dan yang baru saja selesai",
      txt: "Present perfect menghubungkan masa lalu dengan **sekarang**. Waktunya tidak disebut secara pasti.\nPemakaian: **pengalaman** (pernah/belum pernah: ever, never, ... times) dan **baru saja / sudah** (just, already, yet).\nI/you/we/they → **have** · he/she/it → **has** · lalu **V3**.\nV1–V2–V3 penting: go–went–**gone** · eat–ate–**eaten** · see–saw–**seen** · take–took–**taken** · write–wrote–**written** · do–did–**done** · be–was/were–**been** · buy–bought–**bought** · make–made–**made**.",
      rule: "Subject + have/has + V3",
      ex: [["I **have visited** Bali twice.", "Aku sudah dua kali ke Bali."], ["She **has just finished** her homework.", "Dia baru saja menyelesaikan PR-nya."], ["**Have** you ever **eaten** durian?", "Kamu pernah makan durian?"], ["They **haven't seen** that movie yet.", "Mereka belum menonton film itu."]],
      mc: [
        { q: "My brother ___ to Japan three times.", o: ["has been", "have been", "was been", "has be"], a: 0, e: "'Three times' = pengalaman, jadi present perfect. My brother = he → has + V3 (been)." },
        { q: "___ she ever written a poem?", o: ["Have", "Has", "Did", "Is"], a: 1, e: "Ada V3 'written' dan 'ever', jadi butuh have/has. She → Has." },
        { q: "I have never ___ sushi.", o: ["ate", "eat", "eaten", "eating"], a: 2, e: "Sesudah have harus V3. eat–ate–eaten, jadi eaten." },
        { q: "We ___ just finished the project.", o: ["has", "are", "did", "have"], a: 3, e: "'Just' + V3 (finished) = present perfect. We → have." }
      ],
      es: [
        { q: "Terjemahkan: Saya sudah pernah menonton film itu.", a: ["I have seen that movie", "I have seen that film", "I have already seen that movie", "I have already seen that film", "I have seen the movie", "I have seen the film", "I have watched that movie", "I have watched that film"], e: "Pengalaman tanpa waktu pasti = have + V3 (seen/watched)." },
        { q: "Lengkapi dengan V3: She has (write) ___ three books.", a: ["She has written three books"], e: "write–wrote–written. Sesudah has pakai V3: written." },
        { q: "Ubah ke kalimat tanya: You have visited Lombok.", a: ["Have you visited Lombok", "Have you ever visited Lombok"], e: "Pindahkan 'have' ke depan subjek: Have you visited...?" }
      ],
      ctx: {
        type: "dialog", title: "Wawancara kerja",
        lines: [
          ["W", "Bu Lestari", "**Have** you ever **worked** in a hotel?", "Apakah kamu pernah bekerja di hotel?"],
          ["M", "Yoga", "Yes, I **have**. I **have worked** at two hotels in Bali.", "Ya, pernah. Saya sudah bekerja di dua hotel di Bali."],
          ["W", "Bu Lestari", "Good. **Have** you **used** this computer program before?", "Bagus. Apakah kamu pernah memakai program komputer ini?"],
          ["M", "Yoga", "No, I **haven't**, but I **have learned** many new programs quickly.", "Belum, tetapi saya sudah sering mempelajari program baru dengan cepat."]
        ],
        qs: [{ q: "How many hotels has Yoga worked at?", o: ["one", "two", "three", "none"], a: 1, e: "Yoga berkata 'I have worked at two hotels in Bali'." }]
      }
    },
    {
      h: "since vs for: dari dulu sampai sekarang",
      txt: "Present perfect juga dipakai untuk keadaan yang **mulai di masa lalu dan masih berlanjut sampai sekarang**.\n**since** + titik waktu (kapan mulainya): since 2018, since Monday, since last year, since I was a child.\n**for** + lamanya waktu (durasi): for two years, for three days, for a long time.\nPertanyaan: **How long have you...?**",
      rule: "S + have/has + V3 + since (titik waktu) / for (durasi)",
      ex: [["I **have lived** in Depok **since** 2018.", "Aku tinggal di Depok sejak 2018 (sampai sekarang)."], ["She **has worked** here **for** five years.", "Dia sudah bekerja di sini selama lima tahun."], ["We **have known** each other **since** high school.", "Kami sudah saling kenal sejak SMA."], ["How long **have** you **had** this motorbike? — **For** two years.", "Sudah berapa lama kamu punya motor ini? — Dua tahun."]],
      mc: [
        { q: "They ___ married for ten years.", o: ["have been", "has been", "are", "were been"], a: 0, e: "'For ten years' sampai sekarang = present perfect. They → have been." },
        { q: "Dina has lived in Bogor ___ 2015.", o: ["for", "since", "ago", "in"], a: 1, e: "2015 adalah titik waktu (kapan mulai), jadi 'since'." },
        { q: "I have waited here ___ two hours.", o: ["since", "ago", "for", "from"], a: 2, e: "'Two hours' adalah lamanya waktu (durasi), jadi 'for'." },
        { q: "Pak Hasan has taught at this school ___ last year.", o: ["for", "during", "ago", "since"], a: 3, e: "'Last year' adalah titik waktu mulai, jadi 'since'." }
      ],
      es: [
        { q: "Lengkapi dengan since atau for: I have known him ___ ten years.", a: ["I have known him for ten years"], e: "'Ten years' = durasi, jadi for." },
        { q: "Terjemahkan: Dia (laki-laki) sudah tinggal di Jakarta sejak 2010.", a: ["He has lived in Jakarta since 2010", "He has been living in Jakarta since 2010"], e: "Masih berlanjut sampai sekarang = has + V3 (lived). 2010 = titik waktu → since." },
        { q: "Perbaiki kesalahannya: She has worked here since three years.", a: ["She has worked here for three years"], e: "'Three years' adalah durasi, jadi pakai for, bukan since." }
      ],
      ctx: {
        type: "story", title: "Warung Pak Darto",
        text: "Pak Darto **has owned** a small warung near the campus **for** twenty years. He **has cooked** the same soto recipe **since** 2006. Many students **have eaten** there, and some of them now bring their own children. Pak Darto **has never closed** the warung on a weekday.",
        tr: "Pak Darto sudah memiliki warung kecil dekat kampus selama dua puluh tahun. Dia sudah memasak resep soto yang sama sejak 2006. Banyak mahasiswa sudah pernah makan di sana, dan sebagian dari mereka sekarang membawa anak-anak mereka sendiri. Pak Darto tidak pernah menutup warungnya di hari kerja.",
        qs: [
          { q: "'Pak Darto has owned the warung for twenty years.' This means...", o: ["He sold it twenty years ago.", "He started twenty years ago and still owns it.", "He will open it in twenty years.", "He owned it for only one year."], a: 1, e: "Present perfect + for = mulai di masa lalu dan masih berlanjut sampai sekarang." }
        ]
      }
    },
    {
      h: "Present perfect vs simple past",
      txt: "Kuncinya ada di **keterangan waktu**.\nWaktu lampau yang **pasti dan sudah selesai** (yesterday, last week, in 2019, two days ago, when I was a child) → **simple past (V2)**.\nTanpa waktu pasti, atau ada **ever, never, just, already, yet, since, for** → **present perfect (have/has + V3)**.\nSALAH: *I have seen him yesterday.* → BENAR: I **saw** him yesterday.",
      rule: "waktu pasti lampau → V2 · tanpa waktu pasti / since / for → have/has + V3",
      ex: [["I **have been** to Bandung. (kapan? tidak disebut)", "Aku pernah ke Bandung."], ["I **went** to Bandung **last month**.", "Aku pergi ke Bandung bulan lalu."], ["She **has lost** her key. (sampai sekarang masih hilang)", "Dia kehilangan kuncinya (dan belum ketemu)."], ["She **lost** her key **yesterday**.", "Dia kehilangan kuncinya kemarin."]],
      mc: [
        { q: "We ___ that film two days ago.", o: ["watched", "have watched", "has watched", "watch"], a: 0, e: "'Two days ago' = waktu lampau yang pasti, jadi simple past: watched. Present perfect tidak boleh dengan 'ago'." },
        { q: "I ___ my homework last night.", o: ["have done", "did", "have did", "has done"], a: 1, e: "'Last night' = waktu pasti, jadi simple past: did." },
        { q: "She ___ in this company since 2021.", o: ["worked", "works", "has worked", "is work"], a: 2, e: "'Since 2021' = sejak dulu sampai sekarang, jadi has + V3: has worked." },
        { q: "Oh no! I ___ my wallet. I can't find it anywhere.", o: ["have lose", "has lost", "losed", "have lost"], a: 3, e: "Kehilangan yang akibatnya masih terasa sekarang, tanpa waktu pasti: have + V3 (lost). I → have." }
      ],
      es: [
        { q: "Perbaiki kesalahannya: I have met her last week.", a: ["I met her last week"], e: "'Last week' = waktu pasti, jadi simple past: met." },
        { q: "Terjemahkan: Saya sudah tinggal di sini selama tiga tahun.", a: ["I have lived here for three years", "I have been living here for three years"], e: "Masih tinggal sampai sekarang + durasi = have lived ... for three years." },
        { q: "Perbaiki kesalahannya: He has went to the bank.", a: ["He has gone to the bank", "He went to the bank"], e: "Sesudah has harus V3: gone (go–went–gone). Atau pakai simple past saja: went." }
      ],
      ctx: {
        type: "dialog", title: "Ngobrol di kos",
        lines: [
          ["M", "Arif", "**Have** you **eaten** at the new café near the campus?", "Kamu sudah pernah makan di kafe baru dekat kampus?"],
          ["W", "Putri", "Yes, I **have**. I **went** there **last Saturday** with Dita.", "Sudah. Aku ke sana Sabtu lalu dengan Dita."],
          ["M", "Arif", "How was it?", "Bagaimana?"],
          ["W", "Putri", "The coffee was great. I **have never tasted** coffee like that before.", "Kopinya enak sekali. Aku belum pernah merasakan kopi seperti itu."],
          ["M", "Arif", "Wow. I **haven't been** there yet. Let's go together tomorrow!", "Wah. Aku belum pernah ke sana. Ayo ke sana bareng besok!"]
        ],
        qs: [{ q: "Why does Putri say 'I went there last Saturday', not 'I have gone there last Saturday'?", o: ["Because she will go again.", "Because 'last Saturday' is a specific past time.", "Because she is there now.", "Because Arif asked about tomorrow."], a: 1, e: "'Last Saturday' adalah waktu lampau yang pasti, jadi wajib simple past." }]
      }
    }
  ],
  toefl: [
    { q: "Since the invention of the telephone, communication technology ___ rapidly.", o: ["has changing", "changed", "have change", "has changed"], a: 3, e: "'Since' + titik waktu → present perfect. Subjek tunggal (technology) → has + V3: has changed." },
    { q: "Pilih bagian yang SALAH: Scientists **have** (A) **knew** (B) **for** (C) centuries that the moon **affects** (D) ocean tides.", o: ["have", "knew", "for", "affects"], a: 1, e: "Sesudah have harus V3: have known (know–knew–known). Aturan dasarnya: have/has + V3." }
  ]
}
);
