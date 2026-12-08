// Jalur Fondasi bagian D (F16–F19): who/whom, whose, jawaban pendek, dan jurus S-V.
// Skema sama dengan data/fondasi-a.js. Semua isi ditulis sendiri.
window.TOEFL = window.TOEFL || {};
(TOEFL.fondasi = TOEFL.fondasi || []).push(
{
  id: "F16", lv: 2, title: "Relative Pronoun 2: who vs whom", efe: "EFE Level 2 · Relative Pronoun 2",
  why: "TOEFL suka menguji who vs whom di Structure dan Written Expression. Caranya cukup lihat satu kata sesudahnya: verb atau subjek.",
  slides: [
    {
      h: "who + VERB: orangnya adalah pelaku",
      txt: "**who** artinya 'yang' untuk orang. Pakai who kalau orang itu adalah **pelaku** di bagian keterangan.\nTandanya: sesudah who **langsung ada verb** (lives, works, came, can sing...).\nThe woman **who lives** next door = wanita yang tinggal di sebelah. Siapa yang tinggal? Wanita itu sendiri, jadi who.",
      rule: "orang + who + verb",
      ex: [["The woman **who lives** next door is a nurse.", "Wanita yang tinggal di sebelah adalah perawat."], ["I have a friend **who speaks** Japanese.", "Aku punya teman yang bisa berbahasa Jepang."], ["The students **who came** late missed the test.", "Para siswa yang datang terlambat ketinggalan ujian."]],
      mc: [
        { q: "The man ___ fixed my motorbike is very kind.", o: ["whom", "who", "which", "whose"], a: 1, e: "Sesudah kosong ada verb 'fixed', jadi pelakunya orang itu sendiri: who. 'which' untuk benda, 'whom' harus diikuti subjek." },
        { q: "I know a girl ___ can sing very well.", o: ["who", "whom", "she", "which"], a: 0, e: "Sesudah kosong ada 'can sing' (verb), jadi who. 'she' salah karena dua klausa butuh penghubung, bukan pronoun." },
        { q: "Do you know the people ___ next to the mosque?", o: ["whom live", "who lives", "who live", "which live"], a: 2, e: "Langsung ada verb, jadi who. 'the people' jamak, maka verb-nya 'live' tanpa -s." }
      ],
      es: [
        { q: "Gabungkan dengan who: I have a neighbor. She works at a hospital.", a: ["I have a neighbor who works at a hospital", "I have a neighbour who works at a hospital", "I have a neighbor who works in a hospital", "I have a neighbour who works in a hospital"], e: "'She' diganti 'who' karena dia pelaku untuk verb 'works'." },
        { q: "Terjemahkan: Guru yang mengajar kami sangat sabar.", a: ["The teacher who teaches us is very patient", "The teacher who teaches us is really patient", "The teacher that teaches us is very patient"], e: "Guru = pelaku 'mengajar', jadi who + teaches. Verb utama kalimatnya tetap 'is'." }
      ],
      ctx: {
        type: "dialog", title: "Mencari orang di kantor",
        lines: [
          ["M", "Fajar", "Excuse me, I'm looking for the person **who handles** new students.", "Permisi, saya mencari orang yang mengurus mahasiswa baru."],
          ["W", "Bu Wulan", "That's Mrs. Tari. She's the one **who sits** by the window.", "Itu Bu Tari. Dia yang duduk dekat jendela."],
          ["M", "Fajar", "Is she the lady **who wears** glasses?", "Apakah dia ibu yang pakai kacamata?"],
          ["W", "Bu Wulan", "Yes. And the man **who works** next to her can help you too.", "Ya. Dan pria yang bekerja di sebelahnya juga bisa membantumu."]
        ],
        qs: [{ q: "Why does Fajar say 'the lady who wears glasses' and not 'whom wears'?", o: ["because 'wears' is a verb right after the blank", "because the lady is a teacher", "because 'whom' is only for men", "because the sentence is a question"], a: 0, e: "Sesudahnya langsung verb 'wears', jadi pakai who (pelaku)." }]
      }
    },
    {
      h: "whom + SUBJEK + VERB: orangnya adalah objek",
      txt: "**whom** juga 'yang' untuk orang, tapi orang itu **dikenai** tindakan (objek).\nTandanya: sesudah whom ada **subjek baru + verb** (we saw, I met, the teacher praised).\n**Tes cepat:** lihat kata sesudah kosong.\n• Verb → **who**\n• Subjek (I/we/he/she/they/the teacher...) → **whom**\nCatatan: dalam obrolan santai orang sering pakai who atau 'that' di sini. Tapi di TOEFL, bentuk formal yang benar adalah **whom**.",
      rule: "orang + whom + subjek + verb",
      ex: [["The man **whom we saw** yesterday is my uncle.", "Pria yang kami lihat kemarin adalah pamanku."], ["The girl **whom Andi likes** sits in front of him.", "Gadis yang disukai Andi duduk di depannya."], ["She is the doctor **whom my mother trusts**.", "Dia dokter yang dipercaya ibuku."]],
      mc: [
        { q: "Pilih bentuk formal (gaya TOEFL): The boy ___ I met at the bus stop is Rani's brother.", o: ["who", "whom", "which", "whose"], a: 1, e: "Sesudah kosong ada subjek 'I' + verb 'met'. Anak itu yang ditemui (objek), jadi bentuk formalnya whom." },
        { q: "Pilih bentuk formal (gaya TOEFL): The singer ___ everyone loves is coming to Surabaya.", o: ["who", "which", "whose", "whom"], a: 3, e: "Sesudah kosong ada subjek 'everyone' + verb 'loves'. Penyanyi itu yang dicintai (objek): whom." },
        { q: "Which sentence is correct in formal English?", o: ["The woman whom I called is a dentist.", "The woman whom lives here is a dentist.", "The woman who I called her is a dentist.", "The woman whom called me is a dentist."], a: 0, e: "whom + subjek 'I' + verb 'called' = benar. Opsi lain: whom langsung diikuti verb (salah), atau ada 'her' tambahan padahal sudah diganti whom." },
        { q: "Pilih bentuk formal (gaya TOEFL): The student ___ the teacher praised is Dina.", o: ["who", "which", "whom", "whose"], a: 2, e: "Sesudah kosong ada subjek 'the teacher' + verb 'praised'. Dina yang dipuji (objek), jadi whom." }
      ],
      es: [
        { q: "Gabungkan dengan whom: The man is my uncle. You met him yesterday.", a: ["The man whom you met yesterday is my uncle"], e: "'him' (objek) diganti whom dan dipindah ke depan: whom + you + met." },
        { q: "Gabungkan dengan whom: Sari is a friend. I trust her.", a: ["Sari is a friend whom I trust"], e: "'her' adalah objek dari 'trust', jadi diganti whom; 'her' tidak ditulis lagi." },
        { q: "Perbaiki kesalahannya: The doctor whom works here is very busy.", a: ["The doctor who works here is very busy", "The doctor that works here is very busy"], e: "Sesudahnya langsung verb 'works', jadi harus who, bukan whom." }
      ],
      ctx: {
        type: "story", title: "Foto lama keluarga",
        text: "Nisa found an old photo at her grandmother's house. The woman **whom Grandma is hugging** is her sister. The young man **who is standing** behind them is Nisa's grandfather. The baby **whom everyone is looking at** is Nisa's father!",
        tr: "Nisa menemukan foto lama di rumah neneknya. Wanita yang sedang dipeluk Nenek adalah saudara perempuannya. Pemuda yang berdiri di belakang mereka adalah kakek Nisa. Bayi yang sedang dilihat semua orang adalah ayah Nisa!",
        qs: [
          { q: "Why is 'whom' used in 'The woman whom Grandma is hugging'?", o: ["because a verb comes right after it", "because 'Grandma' (a subject) comes after it", "because the woman is old", "because it is a story"], a: 1, e: "Sesudahnya ada subjek 'Grandma' + verb 'is hugging', jadi whom (wanita itu yang dipeluk)." },
          { q: "Who is the young man in the photo?", o: ["Nisa's father", "Grandma's brother", "Nisa's grandfather", "Nisa's uncle"], a: 2, e: "'The young man who is standing behind them is Nisa's grandfather.'" }
        ]
      }
    },
    {
      h: "to whom, with whom: sesudah preposisi selalu whom",
      txt: "Kalau ada **preposisi** (to, with, for, from, about) tepat sebelum kata 'yang' untuk orang, pakai **whom**, tidak pernah 'to who'.\nThe friend **with whom** I study = teman yang bersamanya aku belajar.\nBahasa santai biasanya menaruh preposisi di akhir: the friend I study **with**. Tapi di TOEFL, pola formalnya: **preposisi + whom + subjek + verb**.\nIngat: preposisinya cukup ditulis sekali, jangan diulang di akhir.",
      rule: "preposisi + whom + subjek + verb",
      ex: [["The man **to whom** I sent the letter is my boss.", "Pria yang kukirimi surat itu adalah bosku."], ["She is the friend **with whom** I study every night.", "Dia teman yang belajar bersamaku setiap malam."], ["The guests **for whom** we cooked were very happy.", "Para tamu yang kami masakkan sangat senang."]],
      mc: [
        { q: "The girl with ___ I went to the market is my cousin.", o: ["who", "her", "which", "whom"], a: 3, e: "Sesudah preposisi 'with' untuk orang selalu whom." },
        { q: "The teacher to whom ___ about my problem was very helpful.", o: ["talked", "I talked to", "I talked", "he talked to"], a: 2, e: "Sesudah whom butuh subjek + verb: I talked. 'to' sudah ada di depan whom, jadi jangan diulang di akhir." },
        { q: "Pilih bentuk formal (gaya TOEFL): The manager ___ you should speak is in Room 5.", o: ["whom", "to who", "which", "to whom"], a: 3, e: "'speak' butuh 'to' (speak to someone). Bentuk formalnya preposisi + whom: to whom. 'to who' tidak diterima di TOEFL." }
      ],
      es: [
        { q: "Gabungkan dengan 'with whom': Nadia is my friend. I play badminton with her.", a: ["Nadia is my friend with whom I play badminton", "Nadia is my friend, with whom I play badminton"], e: "'with her' menjadi 'with whom' dan pindah ke depan klausa: with whom + I + play." },
        { q: "Terjemahkan dengan pola 'to whom' (pakai verb 'spoke'): Pria yang kamu ajak bicara adalah ayahku.", a: ["The man to whom you spoke is my father", "The man to whom you spoke is my dad"], e: "speak to someone → to whom you spoke. Verb utama kalimat: is." }
      ],
      ctx: {
        type: "dialog", title: "Kiriman paket di kantor",
        lines: [
          ["W", "Rani", "This package has no name on it. **To whom** should I give it?", "Paket ini tidak ada namanya. Kepada siapa harus kuberikan?"],
          ["M", "Pak Budi", "Check the label. Who is the person **to whom it is addressed**?", "Cek labelnya. Siapa orang yang dituju paket itu?"],
          ["W", "Rani", "It says 'Ms. Lestari'. Isn't she the designer **with whom you work**?", "Tertulis 'Bu Lestari'. Bukankah dia desainer yang bekerja denganmu?"],
          ["M", "Pak Budi", "Yes, she is. I'll take it to her.", "Ya, betul. Saya akan antarkan kepadanya."]
        ],
        qs: [{ q: "In 'the designer with whom you work', why is 'whom' used?", o: ["because it comes right after the preposition 'with'", "because 'work' is a noun", "because Ms. Lestari is a designer", "because 'who' is never correct"], a: 0, e: "Sesudah preposisi (with) untuk orang selalu whom." }]
      }
    }
  ],
  toefl: [
    { q: "The researcher ___ the committee selected will lead the new project.", o: ["who she", "whom", "whom she", "which"], a: 1, e: "Sesudah kosong ada subjek 'the committee' + verb 'selected', jadi whom. 'whom she' salah karena 'she' tambahan. Aturan dasar: subjek sesudahnya → whom." },
    { q: "Pilih bagian yang SALAH: The candidates **whom** (A) **passed** (B) the final interview **were** (C) invited to **a meeting** (D).", o: ["whom", "passed", "were", "a meeting"], a: 0, e: "Sesudahnya langsung verb 'passed', jadi harus who. Aturan dasar: verb sesudahnya → who." }
  ]
},
{
  id: "F17", lv: 2, title: "Relative Pronoun 3: whose", efe: "EFE Level 2 · Relative Pronoun 3",
  why: "whose sering muncul di TOEFL untuk menyambung dua ide tentang kepemilikan, dan kesalahan 'who's' vs 'whose' sering dijadikan jebakan Written Expression.",
  slides: [
    {
      h: "whose + kata benda = 'yang ...-nya'",
      txt: "**whose** menunjukkan **milik**. Artinya mirip 'yang ...-nya' dalam bahasa Indonesia.\nThe girl **whose hair** is red = gadis yang **rambutnya** merah.\nAturan penting: sesudah whose **selalu ada kata benda** (hair, father, car, bike).\nwhose menggantikan his/her/their di kalimat kedua: I have a friend. **His** father is a pilot. → I have a friend **whose father** is a pilot.",
      rule: "orang + whose + kata benda + verb",
      ex: [["The girl **whose hair** is red is my classmate.", "Gadis yang rambutnya merah adalah teman sekelasku."], ["I have a friend **whose father** is a pilot.", "Aku punya teman yang ayahnya pilot."], ["The man **whose car** broke down called a mechanic.", "Pria yang mobilnya mogok menelepon montir."]],
      mc: [
        { q: "That is the boy ___ bike was stolen.", o: ["who", "whose", "whom", "who's"], a: 1, e: "Sesudah kosong ada kata benda 'bike' = sepedanya. Milik → whose." },
        { q: "I met a woman ___ son plays for the national team.", o: ["who her", "which", "whose", "whom"], a: 2, e: "'son' = kata benda milik wanita itu (anaknya), jadi whose. 'who her' salah karena 'her' harus hilang." },
        { q: "Bu Ratna is the teacher ___ class is always noisy.", o: ["whose", "who", "that", "her"], a: 0, e: "'class' adalah kelas milik Bu Ratna (kelasnya), jadi whose." },
        { q: "Sesudah kata 'whose' harus ada...", o: ["kata kerja (verb)", "kata benda (noun)", "subject pronoun seperti I/he", "preposisi"], a: 1, e: "whose selalu menempel pada kata benda: whose hair, whose car, whose father." }
      ],
      es: [
        { q: "Gabungkan dengan whose: I have a friend. His mother is a chef.", a: ["I have a friend whose mother is a chef"], e: "'His mother' diganti 'whose mother'." },
        { q: "Terjemahkan: Gadis yang rambutnya merah itu adalah adikku.", a: ["The girl whose hair is red is my sister", "The girl whose hair is red is my younger sister", "The girl whose hair is red is my little sister", "That girl whose hair is red is my sister"], e: "rambutnya = whose hair. Verb utama kalimat: is." }
      ],
      ctx: {
        type: "dialog", title: "Di acara sekolah",
        lines: [
          ["W", "Intan", "Who is that boy on the stage?", "Siapa anak laki-laki di panggung itu?"],
          ["M", "Rizky", "That's Bayu, the student **whose poem** won the contest.", "Itu Bayu, siswa yang puisinya memenangkan lomba."],
          ["W", "Intan", "And the woman next to him?", "Lalu wanita di sebelahnya?"],
          ["M", "Rizky", "She's the teacher **whose class** helped him practice.", "Dia guru yang kelasnya membantunya berlatih."]
        ],
        qs: [{ q: "'the student whose poem won the contest' means...", o: ["the student who wrote a poem about a contest", "the student who read someone else's poem", "the student whose own poem won", "the student who lost the contest"], a: 2, e: "whose poem = puisinya (milik siswa itu). Puisinya yang menang." }]
      }
    },
    {
      h: "whose atau who's?",
      txt: "Bunyinya sama, artinya beda!\n**who's** = **who is** atau **who has**. Tes: coba ganti dengan 'who is'. Kalau masih masuk akal → who's.\n**whose** = milik siapa / yang ...-nya, selalu diikuti kata benda.\nWhose bag is this? = Tas siapa ini? (milik)\nWho's at the door? = Siapa (yang ada) di pintu? (who is)",
      rule: "whose + kata benda · who's = who is / who has",
      ex: [["**Whose** phone is ringing?", "Ponsel siapa yang berbunyi?"], ["**Who's** at the door?", "Siapa yang ada di pintu?"], ["The man **whose** wallet I found gave me a reward.", "Pria yang dompetnya kutemukan memberiku hadiah."], ["Do you know **who's** coming tonight?", "Kamu tahu siapa yang datang nanti malam?"]],
      mc: [
        { q: "___ your new English teacher?", o: ["Whose", "Who", "Whom", "Who's"], a: 3, e: "Kalimat ini butuh verb 'is': Who is your new English teacher? → Who's." },
        { q: "I don't know ___ umbrella this is.", o: ["who's", "whom", "whose", "who"], a: 2, e: "Sesudahnya kata benda 'umbrella' (payung siapa) → whose. 'who is umbrella' tidak masuk akal." },
        { q: "She is the student ___ essay won first prize.", o: ["whose", "who's", "who", "whom"], a: 0, e: "'essay' adalah kata benda milik siswa itu (esainya) → whose. 'who is essay' tidak masuk akal." },
        { q: "___ going to the cinema with us tonight?", o: ["Whose", "Who's", "Whom", "Who are"], a: 1, e: "Butuh 'who is going' → Who's. 'Who are' salah karena who sebagai subjek memakai verb tunggal." }
      ],
      es: [
        { q: "Tulis kalimat lengkap, isi dengan whose atau who's: The man ___ car is blue is my neighbor.", a: ["The man whose car is blue is my neighbor", "The man whose car is blue is my neighbour"], e: "Sesudahnya kata benda 'car' (mobilnya) → whose." },
        { q: "Tulis kalimat lengkap, isi dengan whose atau who's: Tell me ___ coming to the party.", a: ["Tell me who's coming to the party", "Tell me who is coming to the party"], e: "Butuh 'who is coming' → who's." },
        { q: "Perbaiki kesalahannya: Who's book is on the table?", a: ["Whose book is on the table"], e: "'Who is book' tidak masuk akal. Ini menanyakan pemilik buku → Whose." }
      ],
      ctx: {
        type: "story", title: "Dompet yang hilang",
        text: "Yoga found a wallet on the bus. He asked the driver, \"**Whose** wallet is this?\" The driver said, \"I think it belongs to the lady **who's** sitting at the back.\" The lady **whose** wallet it was smiled and thanked him.",
        tr: "Yoga menemukan dompet di bus. Dia bertanya kepada sopir, \"Dompet siapa ini?\" Sopir berkata, \"Sepertinya milik ibu yang sedang duduk di belakang.\" Ibu yang dompetnya itu tersenyum dan berterima kasih kepadanya.",
        qs: [{ q: "In 'the lady who's sitting at the back', 'who's' means...", o: ["whose", "who is", "who has", "whom"], a: 1, e: "who's sitting = who is sitting (yang sedang duduk)." }]
      }
    },
    {
      h: "whose juga untuk benda dan hewan",
      txt: "whose tidak hanya untuk orang. Untuk **benda, tempat, hewan** juga boleh.\na house **whose roof** is red = rumah yang atapnya merah.\nKesalahan umum: memakai 'which' + kata benda (a house which roof...). Itu salah. Kalau ada '-nya' (milik), pakai **whose**.",
      rule: "benda/hewan + whose + kata benda + verb",
      ex: [["We stayed in a house **whose roof** was made of wood.", "Kami menginap di rumah yang atapnya terbuat dari kayu."], ["I bought a book **whose cover** is torn.", "Aku membeli buku yang sampulnya sobek."], ["Jakarta is a city **whose streets** are always busy.", "Jakarta adalah kota yang jalanannya selalu ramai."]],
      mc: [
        { q: "They live in a village ___ river is very clean.", o: ["which", "who", "whose", "that its"], a: 2, e: "sungainya (river milik desa) → whose. 'which river' salah, 'that its' memakai dua kata padahal cukup whose." },
        { q: "I want a phone ___ battery lasts all day.", o: ["whose", "which its", "who", "what"], a: 0, e: "baterainya = whose battery. whose boleh untuk benda." },
        { q: "Which sentence is correct?", o: ["This is a tree which leaves are yellow.", "This is a tree whose leaves are yellow.", "This is a tree who leaves are yellow.", "This is a tree whose its leaves are yellow."], a: 1, e: "daunnya = whose leaves. 'its' tidak boleh ditambahkan karena sudah diganti whose." }
      ],
      es: [
        { q: "Gabungkan dengan whose: We visited a museum. Its building is very old.", a: ["We visited a museum whose building is very old"], e: "'Its building' diganti 'whose building'." },
        { q: "Terjemahkan: Aku punya kucing yang ekornya panjang.", a: ["I have a cat whose tail is long", "I've got a cat whose tail is long"], e: "ekornya = whose tail. whose boleh untuk hewan." }
      ],
      ctx: {
        type: "dialog", title: "Mencari kos",
        lines: [
          ["W", "Dewi", "I found two rooms near campus.", "Aku menemukan dua kamar dekat kampus."],
          ["M", "Hendra", "Take the one **whose window** faces the garden. It's cooler.", "Ambil yang jendelanya menghadap taman. Lebih sejuk."],
          ["W", "Dewi", "But the other one is in a building **whose owner** is very friendly.", "Tapi yang satunya ada di gedung yang pemiliknya sangat ramah."],
          ["M", "Hendra", "Hmm. Choose the place **whose rent** is cheaper, then.", "Hmm. Kalau begitu pilih tempat yang sewanya lebih murah."]
        ],
        qs: [{ q: "In 'a building whose owner is very friendly', 'whose owner' means...", o: ["pemiliknya", "siapa pemilik", "yang memiliki", "milik siapa"], a: 0, e: "whose owner = pemiliknya (pemilik gedung itu)." }]
      }
    }
  ],
  toefl: [
    { q: "Marie Curie was a scientist ___ discoveries changed modern medicine.", o: ["who", "whose", "who's", "which her"], a: 1, e: "Sesudah kosong ada kata benda 'discoveries' (penemuannya) → whose. Aturan dasar: whose + kata benda." },
    { q: "Pilih bagian yang SALAH: Mangroves are trees **who's** (A) roots **grow** (B) in salt water **along** (C) tropical **coasts** (D).", o: ["who's", "grow", "along", "coasts"], a: 0, e: "'who is roots' tidak masuk akal. akarnya = whose roots. Aturan dasar: whose untuk milik, juga untuk benda/tumbuhan." }
  ]
},
{
  id: "F18", lv: 2, title: "Menjawab pertanyaan Ya/Tidak (short answers)", efe: "EFE Level 2 · Responding Closed-Ended Questions 1–2",
  why: "Di TOEFL Listening bagian percakapan pendek, jawaban sering berbentuk singkat seperti 'So do I' atau 'Neither can I'. Kalau paham kata bantunya, kamu tahu maksud pembicara.",
  slides: [
    {
      h: "Do, Does, Did: lihat depannya",
      txt: "Jawaban pendek memakai **kata bantu yang sama** dengan awal pertanyaan. **Lihat depannya!**\nDo → do / don't · Does → does / doesn't · Did → did / didn't\nPola: **Yes, + subjek + kata bantu** / **No, + subjek + kata bantu + n't**.\nJangan ulang verb utamanya: 'Yes, I like' itu salah. Yang benar 'Yes, I do'.\nSubjek diganti pronoun: Does Rina...? → Yes, **she** does.",
      rule: "Do you...? → Yes, I do. / No, I don't.",
      ex: [["Do you like spicy food? — Yes, **I do**.", "Kamu suka makanan pedas? — Ya, suka."], ["Does Rina live in Depok? — No, **she doesn't**.", "Apakah Rina tinggal di Depok? — Tidak."], ["Did they watch the match? — Yes, **they did**.", "Apakah mereka menonton pertandingannya? — Ya."]],
      mc: [
        { q: "Do you speak English? — Yes, ___.", o: ["I speak", "I do", "I am", "I does"], a: 1, e: "Pertanyaan diawali Do, jadi jawabannya 'I do'. Verb utama (speak) tidak diulang." },
        { q: "Does your brother play futsal? — No, ___.", o: ["he doesn't", "he don't", "he isn't", "he didn't"], a: 0, e: "Diawali Does → doesn't. 'he don't' salah karena he memakai does." },
        { q: "Did you finish your homework? — Yes, ___.", o: ["I do", "I finished", "I did", "I have"], a: 2, e: "Diawali Did (lampau) → I did." },
        { q: "Do your parents work in Jakarta? — No, ___.", o: ["they doesn't", "they aren't", "we don't", "they don't"], a: 3, e: "Diawali Do, subjek 'your parents' = they → they don't." }
      ],
      es: [
        { q: "Beri jawaban pendek (Yes): Does Budi like cats?", a: ["Yes, he does"], e: "Does → does. Budi = he." },
        { q: "Beri jawaban pendek (No): Did you see the email?", a: ["No, I didn't"], e: "Did → didn't. Ditanya 'you', jawab 'I'." },
        { q: "Beri jawaban pendek (No): Do Ani and Rudi go to the same school?", a: ["No, they don't"], e: "Do → don't. Ani and Rudi = they." }
      ],
      ctx: {
        type: "dialog", title: "Di warung makan",
        lines: [
          ["M", "Pak Darto", "Do you want some tea?", "Mau teh?"],
          ["W", "Mila", "**Yes, I do**. Does it have sugar?", "Ya, mau. Pakai gula?"],
          ["M", "Pak Darto", "**No, it doesn't**. Did you want sugar?", "Tidak. Kamu mau gula?"],
          ["W", "Mila", "**No, I didn't**. Plain tea is perfect, thanks.", "Tidak. Teh tawar sudah pas, terima kasih."]
        ],
        qs: [{ q: "Pak Darto asks 'Does it have sugar?' Why does he answer 'No, it doesn't'?", o: ["because the question starts with 'Does' and 'it' is the subject", "because he doesn't like tea", "because 'doesn't' is used for all questions", "because the question is in the past"], a: 0, e: "Lihat depannya: Does → doesn't, subjeknya 'it' (the tea)." }]
      }
    },
    {
      h: "Am/Is/Are, Have/Has, Can, Should, Will",
      txt: "Aturan yang sama berlaku untuk kata bantu lain. Lihat depannya, lalu **tukar subjeknya**:\nAre you...? → Yes, **I am**. · Is she...? → No, **she isn't**.\nHave you...? → Yes, **I have**. · Has he...? → No, **he hasn't**.\nCan you...? → Yes, **I can**. · Should we...? → Yes, **we should**. · Will you...? → No, **I won't**.\nAwas: jawaban 'Yes' tidak boleh disingkat di akhir. 'Yes, I'm' salah, harus 'Yes, I am'.",
      rule: "Kata bantu di depan pertanyaan = kata bantu di jawaban (you → I/we)",
      ex: [["Are you tired? — Yes, **I am**.", "Kamu capek? — Ya."], ["Is the shop open? — No, **it isn't**.", "Tokonya buka? — Tidak."], ["Have you eaten? — Yes, **I have**.", "Kamu sudah makan? — Sudah."], ["Can Dewi swim? — Yes, **she can**.", "Dewi bisa berenang? — Bisa."], ["Will you come tomorrow? — No, **I won't**.", "Kamu datang besok? — Tidak."]],
      mc: [
        { q: "Are you a student? — Yes, ___.", o: ["you are", "I'm", "I am", "I do"], a: 2, e: "Are you → I am. 'Yes, I'm' salah karena bentuk singkat tidak boleh di akhir jawaban." },
        { q: "Has Pak Joko arrived? — No, ___.", o: ["he hasn't", "he doesn't", "he isn't", "he haven't"], a: 0, e: "Diawali Has → hasn't. 'haven't' untuk I/you/we/they." },
        { q: "Can your sister drive? — No, ___.", o: ["she doesn't", "she can't", "she isn't", "she couldn't"], a: 1, e: "Diawali Can → can't. 'couldn't' bentuk lampau, tidak cocok." },
        { q: "Will they come to the meeting? — Yes, ___.", o: ["they are", "they do", "they come", "they will"], a: 3, e: "Diawali Will → they will." }
      ],
      es: [
        { q: "Beri jawaban pendek (Yes): Are you and Lina classmates?", a: ["Yes, we are"], e: "'you and Lina' dari sudut pandang penjawab = we. Are → are." },
        { q: "Beri jawaban pendek (No): Should I bring an umbrella?", a: ["No, you shouldn't"], e: "Should I → you shouldn't (subjek ditukar)." },
        { q: "Beri jawaban pendek (Yes): Has your mother cooked dinner?", a: ["Yes, she has"], e: "Has → has. your mother = she." }
      ],
      ctx: {
        type: "dialog", title: "Siap-siap berangkat",
        lines: [
          ["W", "Ibu", "Are you ready, Dimas?", "Kamu sudah siap, Dimas?"],
          ["M", "Dimas", "**Yes, I am**. Have you packed the snacks?", "Ya. Ibu sudah memasukkan camilan?"],
          ["W", "Ibu", "**Yes, I have**. Can you carry this bag?", "Sudah. Kamu bisa bawa tas ini?"],
          ["M", "Dimas", "**Yes, I can**. Will Dad drive us?", "Bisa. Ayah yang menyetir?"],
          ["W", "Ibu", "**No, he won't**. We're taking the train.", "Tidak. Kita naik kereta."]
        ],
        qs: [{ q: "How will they travel?", o: ["by car with Dad", "by bus", "by train", "on foot"], a: 2, e: "Ibu: 'No, he won't. We're taking the train.'" }]
      }
    },
    {
      h: "So do I / Neither can I: setuju dengan singkat",
      txt: "Untuk bilang 'aku juga', pakai kata bantu yang sesuai kalimat pertama:\n• Kalimat **positif** → **So + kata bantu + subjek**: I like durian. — **So do I**.\n• Kalimat **negatif** → **Neither + kata bantu + subjek**: I can't swim. — **Neither can I**.\nKalau kalimat pertama tidak punya kata bantu (I like, Rudi went), pakai do/does/did.\nDi **TOEFL Listening**, 'So did I' berarti pembicara kedua **juga** melakukannya; 'Neither did I' berarti dia **juga tidak**.",
      rule: "Positif: So + kata bantu + subjek · Negatif: Neither + kata bantu + subjek",
      ex: [["I love durian. — **So do I**.", "Aku suka durian. — Aku juga."], ["I can't swim. — **Neither can I**.", "Aku tidak bisa berenang. — Aku juga tidak."], ["Rudi went to Bali last year. — **So did Maya**.", "Rudi ke Bali tahun lalu. — Maya juga."], ["I'm not hungry. — **Neither am I**.", "Aku tidak lapar. — Aku juga tidak."]],
      mc: [
        { q: "I love fried rice. — ___.", o: ["So am I", "So do I", "Neither do I", "So does I"], a: 1, e: "Kalimat positif dengan verb biasa 'love' (tanpa kata bantu) → So do I." },
        { q: "I can't cook. — ___.", o: ["Neither can I", "So can I", "Neither can't I", "Neither do I"], a: 0, e: "Kalimat negatif dengan can → Neither can I. Sesudah Neither tidak pakai not lagi." },
        { q: "Dian was late this morning. — ___.", o: ["So was I", "So did I", "Neither was I", "So were I"], a: 0, e: "Kalimat positif dengan 'was' → So was I." },
        { q: "Man: I didn't understand the lecture at all. Woman: Neither did I. — What does the woman mean?", o: ["She understood the lecture.", "She didn't go to the lecture.", "She wants the man to explain it.", "She didn't understand it either."], a: 3, e: "Neither did I = aku juga tidak (paham). Pola khas TOEFL Listening." }
      ],
      es: [
        { q: "Tanggapi dengan setuju (pakai So/Neither + I): I am tired.", a: ["So am I"], e: "Positif dengan 'am' → So am I." },
        { q: "Tanggapi dengan setuju (pakai So/Neither + I): I didn't sleep well last night.", a: ["Neither did I", "Nor did I"], e: "Negatif dengan 'didn't' → Neither did I." },
        { q: "Tanggapi bahwa kakak laki-lakimu juga bisa (pakai So + my brother): Rina can play the guitar.", a: ["So can my brother"], e: "Positif dengan 'can' → So can my brother." }
      ],
      ctx: {
        type: "dialog", title: "Sesudah kuliah",
        lines: [
          ["W", "Maya", "I didn't understand the last part of the lecture.", "Aku tidak paham bagian akhir kuliah tadi."],
          ["M", "Raka", "**Neither did I**. The professor spoke too fast.", "Aku juga tidak. Dosennya bicara terlalu cepat."],
          ["W", "Maya", "I'm going to ask her tomorrow.", "Aku mau tanya beliau besok."],
          ["M", "Raka", "**So am I**. Let's go together.", "Aku juga. Ayo pergi bareng."]
        ],
        qs: [
          { q: "What does Raka mean by 'Neither did I'?", o: ["He understood everything.", "He also didn't understand the last part.", "He didn't attend the lecture.", "He thinks the professor was slow."], a: 1, e: "Neither did I = aku juga tidak (paham)." },
          { q: "What will Raka do tomorrow?", o: ["skip the class", "explain the lecture to Maya", "ask the professor too", "record the lecture"], a: 2, e: "'So am I' = aku juga akan bertanya besok." }
        ]
      }
    }
  ],
  toefl: [
    { q: "Most students did not finish the reading assignment, and neither ___.", o: ["did the teaching assistant", "the teaching assistant did", "the teaching assistant was", "did not the teaching assistant"], a: 0, e: "Sesudah neither, susunannya terbalik: kata bantu + subjek. Kalimat pertama pakai 'did not', jadi 'did'. Sama dengan pola Neither did I." },
    { q: "Lions hunt mainly at night, and so ___ many other large cats.", o: ["are", "does", "do", "have"], a: 2, e: "Kalimat pertama memakai verb biasa 'hunt' (tanpa kata bantu), jadi pakai do. 'many other large cats' jamak → do, bukan does." }
  ]
},
{
  id: "F19", lv: 2, title: "Jurus S-V: membedah kalimat panjang", efe: "Jembatan ke TOEFL",
  why: "Hampir semua soal Structure di TOEFL bisa dijawab dengan logika: cari subjek dan verb utama, lalu hitung klausanya. Jurus ini mengganti kebiasaan menebak dengan alasan yang jelas.",
  slides: [
    {
      h: "Langkah 1: cari subjek & verb utama",
      txt: "Sebelum memilih jawaban, tanya dua hal:\n1. **Subjek utama**: siapa/apa yang dibicarakan?\n2. **Verb utama**: kata kerja yang punya waktu (is, was, study, studied, has gone, will go...).\nKata **-ing** atau **to + verb** sendirian **bukan** verb utama (playing, to play).\nKalimat lengkap **wajib** punya minimal satu subjek + satu verb utama. Kalau soalnya belum punya verb, jawabannya hampir pasti verb.",
      rule: "Kalimat lengkap = Subjek + Verb utama (+ sisanya)",
      ex: [["**My father** **drives** a taxi.", "Ayahku menyetir taksi."], ["**The new library** **opens** at eight.", "Perpustakaan baru buka jam delapan."], ["**Swimming** **is** good exercise.", "Berenang adalah olahraga yang bagus. (swimming = subjek, is = verb)"], ["**The students** **finished** the test early.", "Para siswa menyelesaikan ujian lebih awal."]],
      mc: [
        { q: "The children ___ in the park every afternoon.", o: ["playing", "to play", "play", "is playing"], a: 2, e: "Kalimat belum punya verb utama. 'playing' dan 'to play' bukan verb utama; 'is' tidak cocok dengan children (jamak). Jawabannya: play." },
        { q: "___ visits her grandmother every Sunday.", o: ["She", "Her", "Visiting", "Because she"], a: 0, e: "Verb 'visits' sudah ada, yang kurang subjek: She. 'Because she' membuat kalimat tidak lengkap (tidak ada klausa utama)." },
        { q: "Which one is a COMPLETE sentence?", o: ["The big red bus near the station.", "Running to the office every morning.", "Because the weather was bad.", "My uncle works in a bank."], a: 3, e: "Hanya 'My uncle works in a bank' punya subjek (my uncle) + verb utama (works) dan bisa berdiri sendiri." },
        { q: "Apa verb utama dalam kalimat: 'Reading novels makes me sleepy.'?", o: ["Reading", "makes", "novels", "sleepy"], a: 1, e: "'Reading novels' adalah subjeknya (kegiatan membaca novel). Verb utamanya 'makes'." }
      ],
      es: [
        { q: "Tulis subjek utama dan verb utama dari kalimat: My sister cooks fried rice every morning. Jawab dengan format: subjek / verb", a: ["my sister / cooks", "sister / cooks", "my sister/cooks", "sister/cooks"], e: "Siapa? my sister. Melakukan apa? cooks." },
        { q: "Tulis subjek utama dan verb utama dari kalimat: Our neighbors bought a new car. Jawab dengan format: subjek / verb", a: ["our neighbors / bought", "neighbors / bought", "our neighbours / bought", "neighbours / bought", "our neighbors/bought", "neighbors/bought", "our neighbours/bought", "neighbours/bought"], e: "Subjek: our neighbors. Verb utama (lampau): bought." }
      ],
      ctx: {
        type: "story", title: "Kebiasaan baru Tono",
        text: "**Tono** **used to** guess every answer. Now **he** **looks** for the subject first. Then **he** **finds** the main verb. **His scores** **are** much better this month.",
        tr: "Tono dulu menebak setiap jawaban. Sekarang dia mencari subjek dulu. Lalu dia menemukan verb utama. Nilainya jauh lebih baik bulan ini.",
        qs: [{ q: "In 'His scores are much better this month', the subject and main verb are...", o: ["His / better", "scores / are", "month / are", "His scores / month"], a: 1, e: "Subjek utama: (his) scores. Verb utama: are. 'better' adalah sifat, bukan verb." }]
      }
    },
    {
      h: "Langkah 2: coret frasa preposisi & klausa sisipan",
      txt: "Kalimat TOEFL sering panjang karena ada 'tempelan' di antara subjek dan verb. Coret dulu tempelannya:\n• **Frasa preposisi** (of the students, in my class, near the door, in the morning) **tidak pernah jadi subjek**.\nThe box (of apples) **is** heavy → subjeknya box, bukan apples.\n• **Klausa sisipan** (who/which/that + ...) dan **aposisi** (, our English teacher,) juga bisa duduk di antara subjek dan verb.\nSesudah dicoret, cocokkan subjek dengan verb: tunggal atau jamak?",
      rule: "Subjek + [frasa preposisi / klausa sisipan / aposisi] + Verb utama",
      ex: [["**The box** (of apples) **is** heavy.", "Kotak (berisi apel) itu berat."], ["**The students** (in my class) **study** hard.", "Para siswa (di kelasku) belajar dengan giat."], ["**The man** (who lives next door) **is** a doctor.", "Pria (yang tinggal di sebelah) adalah dokter."], ["**Pak Agus**, (our English teacher,) **comes** from Medan.", "Pak Agus, (guru bahasa Inggris kami,) berasal dari Medan."]],
      mc: [
        { q: "The color of the walls ___ blue.", o: ["are", "is", "be", "being"], a: 1, e: "Coret 'of the walls'. Subjeknya 'the color' (tunggal) → is." },
        { q: "The books on the shelf ___ to my brother.", o: ["belongs", "belonging", "belong", "is belong"], a: 2, e: "Coret 'on the shelf'. Subjeknya 'the books' (jamak) → belong tanpa -s." },
        { q: "The woman who sells vegetables at the market ___ very friendly.", o: ["are", "being", "she is", "is"], a: 3, e: "Coret 'who sells vegetables at the market'. Subjek 'the woman' tunggal → is. 'she is' salah karena subjeknya sudah ada." },
        { q: "Bu Sinta, the head of the school, ___ every student's name.", o: ["knows", "know", "knowing", "who knows"], a: 0, e: "Coret aposisi ', the head of the school,'. Subjek 'Bu Sinta' tunggal dan belum ada verb → knows." }
      ],
      es: [
        { q: "Tulis subjek utama dan verb utama dari kalimat: The students in my class study hard. Jawab dengan format: subjek / verb", a: ["the students / study", "students / study", "the students/study", "students/study"], e: "Coret 'in my class' (frasa preposisi). Subjek: the students, verb: study." },
        { q: "Tulis subjek utama dan verb utama dari kalimat: The keys to the front door are in my bag. Jawab dengan format: subjek / verb", a: ["the keys / are", "keys / are", "the keys/are", "keys/are"], e: "Coret 'to the front door'. Subjek: the keys (jamak), verb: are." },
        { q: "Tulis subjek utama dan verb utama dari kalimat: The girl who sits next to me speaks three languages. Jawab dengan format: subjek / verb", a: ["the girl / speaks", "girl / speaks", "the girl/speaks", "girl/speaks"], e: "Coret 'who sits next to me' (klausa sisipan). 'sits' bukan verb utama. Subjek: the girl, verb utama: speaks." }
      ],
      ctx: {
        type: "dialog", title: "Belajar bareng soal TOEFL",
        lines: [
          ["W", "Sekar", "Look at this one: 'The list of names ___ on the wall.' Is it 'are' or 'is'?", "Lihat yang ini: 'The list of names ___ on the wall.' 'are' atau 'is'?"],
          ["M", "Arif", "Cross out '**of names**'. What's left?", "Coret 'of names'. Sisanya apa?"],
          ["W", "Sekar", "'**The list** ___ on the wall.' Oh, the list is singular!", "'The list ___ on the wall.' Oh, list itu tunggal!"],
          ["M", "Arif", "Right. So the answer is '**is**'. The word 'names' is never the subject there.", "Betul. Jadi jawabannya 'is'. Kata names tidak mungkin jadi subjek di situ."]
        ],
        qs: [{ q: "Why is 'names' not the subject?", o: ["because it is plural", "because it is inside the prepositional phrase 'of names'", "because it comes after the verb", "because 'list' is a verb"], a: 1, e: "Kata di dalam frasa preposisi (of names) tidak pernah menjadi subjek." }]
      }
    },
    {
      h: "Langkah 3: hitung klausa & penghubung",
      txt: "**Satu klausa = satu subjek + satu verb.**\nKalau kalimat punya **2 verb utama**, harus ada **1 penghubung** (who, which, that, because, although, when, while, and, but...).\nRumus cepat: **jumlah klausa − 1 = jumlah penghubung**.\nDi soal Structure: kalau kalimat sudah punya verb utama, jawaban yang menambah verb baru **tanpa penghubung** pasti salah. Sebaliknya, kalau ada penghubung tapi klausanya kurang subjek/verb, juga salah.",
      rule: "2 klausa = 2 × (subjek + verb) + 1 penghubung",
      ex: [["**I stayed** home **because** **it was** raining.", "Aku di rumah karena sedang hujan."], ["**The phone** **that** **I bought** **is** broken.", "Ponsel yang kubeli rusak."], ["**Although** **he was** tired, **Dimas finished** his work.", "Walaupun capek, Dimas menyelesaikan pekerjaannya."], ["**We left** **when** **the film ended**.", "Kami pergi ketika filmnya selesai."]],
      mc: [
        { q: "My mother cooked dinner ___ my father washed the dishes.", o: ["he", "while", "washing", "it"], a: 1, e: "Ada 2 klausa (my mother cooked / my father washed), jadi butuh 1 penghubung: while." },
        { q: "___ it was raining, we still played football.", o: ["Although", "Despite", "But", "Because of"], a: 0, e: "Ada 2 klausa, butuh penghubung klausa: Although. 'Despite' dan 'Because of' diikuti kata benda, bukan klausa." },
        { q: "The bag ___ on the chair belongs to Fitri.", o: ["it is", "is", "which is", "is it"], a: 2, e: "Verb utama sudah ada: belongs. Kalau mau verb 'is' lagi, wajib ada penghubung: which is." },
        { q: "The man ___ my bicycle yesterday is a mechanic.", o: ["fixed", "who fixed", "he fixed", "fixing it"], a: 1, e: "Verb utama: is. Verb kedua 'fixed' butuh penghubung: who fixed. 'he fixed' menambah subjek tanpa penghubung." }
      ],
      es: [
        { q: "Gabungkan jadi satu kalimat dengan 'because': I was late. The bus broke down.", a: ["I was late because the bus broke down"], e: "2 klausa + 1 penghubung (because)." },
        { q: "Tulis subjek utama dan verb utama dari kalimat: The house that my grandfather built is very old. Jawab dengan format: subjek / verb", a: ["the house / is", "house / is", "the house/is", "house/is"], e: "'that my grandfather built' adalah klausa sisipan. Subjek utama: the house, verb utama: is." },
        { q: "Berapa klausa dalam kalimat 'I know the man who lives there.'? Jawab dengan angka.", a: ["2", "two", "dua"], e: "I know (klausa 1) + who lives there (klausa 2). Penghubungnya: who." }
      ],
      ctx: {
        type: "story", title: "Jurus Dina sebelum menjawab",
        text: "Dina reads a long sentence. **She underlines** the subject **and** **she circles** the main verb. **If** **the sentence has** two verbs, **she looks** for a connector. **Because** **she follows** these steps, **she rarely guesses** now.",
        tr: "Dina membaca kalimat panjang. Dia menggarisbawahi subjek dan melingkari verb utama. Kalau kalimatnya punya dua verb, dia mencari penghubung. Karena dia mengikuti langkah-langkah ini, sekarang dia jarang menebak.",
        qs: [
          { q: "What does Dina do when a sentence has two verbs?", o: ["She skips the question.", "She looks for a connector.", "She circles both subjects.", "She guesses the answer."], a: 1, e: "'If the sentence has two verbs, she looks for a connector.'" },
          { q: "In the last sentence, which word connects the two clauses?", o: ["these", "steps", "now", "Because"], a: 3, e: "'Because' menghubungkan 'she follows these steps' dan 'she rarely guesses now'." }
        ]
      }
    }
  ],
  toefl: [
    { q: "The population of large cities ___ rapidly during the twentieth century.", o: ["growing", "grew", "it grew", "which grew"], a: 1, e: "Coret 'of large cities'. Subjek: the population. Belum ada verb utama, jadi butuh verb: grew. 'it grew' mengulang subjek, 'which grew' membuat kalimat tanpa verb utama." },
    { q: "Pilih bagian yang SALAH: The scientist **who** (A) discovered the vaccine **she** (B) **received** (C) many **awards** (D).", o: ["who", "she", "received", "awards"], a: 1, e: "Subjek utama 'The scientist' sudah ada; 'who discovered the vaccine' adalah klausa sisipan. 'she' menjadi subjek ganda, jadi harus dihapus: The scientist who discovered the vaccine received many awards." }
  ]
}
);
