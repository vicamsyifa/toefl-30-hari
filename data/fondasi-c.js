window.TOEFL = window.TOEFL || {};
(TOEFL.fondasi = TOEFL.fondasi || []).push(
{
  id: "F12", lv: 2, title: "Passive Voice 1: konsep, Simple Present & Simple Past", efe: "EFE Level 2 · Passive Voice 1–3",
  why: "Di TOEFL Structure, kalimat pasif muncul terus: soal sering menguji apakah kamu memilih 'was built' atau 'built'/'was build'. Kalau kamu hafal rumus be + V3, tipe soal ini bisa kamu jawab dengan pasti, bukan menebak.",
  slides: [
    {
      h: "Aktif vs pasif: siapa yang MELAKUKAN, siapa yang MENERIMA",
      txt: "Kalimat **aktif**: subjek MELAKUKAN tindakan. Budi menendang bola → Budi kicks the ball.\nKalimat **pasif**: subjek MENERIMA tindakan. Bola ditendang oleh Budi → The ball is kicked by Budi.\nTrik untuk kita: kalau kalimat Indonesianya memakai awalan **di-** (ditendang, dibuat, dicuci), biasanya bahasa Inggrisnya **pasif**.\nRumus pasif selalu **be + V3** (V3 = bentuk ketiga kata kerja: kick-kicked-kicked, make-made-made, eat-ate-eaten). Pelakunya (kalau perlu) ditulis sesudah **by**.",
      rule: "Objek + be + V3 + (by + pelaku)",
      ex: [["Budi kicks the ball. → The ball **is kicked** by Budi.", "Budi menendang bola. → Bola ditendang oleh Budi."], ["This room **is cleaned** every day.", "Ruangan ini dibersihkan setiap hari."], ["The letters **are sent** by Pak Joko.", "Surat-surat itu dikirim oleh Pak Joko."]],
      mc: [
        { q: "English ___ in many countries.", o: ["is spoken", "speaks", "is speak", "spoken"], a: 0, e: "Bahasa Inggris tidak berbicara; bahasa itu DIucapkan orang. Jadi pasif: is + V3 (spoken). 'is speak' salah karena memakai V1." },
        { q: "Bola ditendang oleh Budi. → The ball ___ by Budi.", o: ["kicks", "kicked", "is kicked", "is kick"], a: 2, e: "'Ditendang' (awalan di-) = pasif, jadi be + V3: is kicked. 'kicks' dan 'kicked' tanpa be berarti bola yang menendang." },
        { q: "Which sentence is PASSIVE?", o: ["Rina cooks rice every morning.", "The rice is cooked by Rina.", "Rina is cooking rice.", "Rina cooked the rice."], a: 1, e: "Hanya 'The rice is cooked by Rina' yang punya pola be + V3 dan subjeknya (nasi) menerima tindakan. Yang lain subjeknya Rina yang melakukan." }
      ],
      es: [
        { q: "Terjemahkan: Ruangan ini dibersihkan setiap hari.", a: ["This room is cleaned every day", "This room is cleaned daily", "The room is cleaned every day"], e: "Dibersihkan = pasif. Ruangan = satu benda, kebiasaan (present): is + V3 → is cleaned." },
        { q: "Ubah ke kalimat pasif: Pak Joko sends the letters.", a: ["The letters are sent by Pak Joko"], e: "Objek 'the letters' pindah ke depan. Letters jamak → are + V3 (sent), lalu pelaku sesudah 'by'." }
      ],
      ctx: {
        type: "story", title: "Cara membuat tempe",
        text: "Tempe **is made** from soybeans. First, the soybeans **are washed** and **boiled**. Then the skins **are removed**, and the beans **are mixed** with a special mold. After that, the beans **are wrapped** in banana leaves. Two days later, the tempe is ready to eat.",
        tr: "Tempe dibuat dari kedelai. Pertama, kedelai dicuci dan direbus. Lalu kulitnya dibuang, dan kedelainya dicampur dengan ragi khusus. Setelah itu, kedelai dibungkus daun pisang. Dua hari kemudian, tempe siap dimakan.",
        qs: [
          { q: "What are the beans wrapped in?", o: ["plastic bags", "banana leaves", "paper", "soybean skins"], a: 1, e: "Kalimat 'the beans are wrapped in banana leaves' = kedelai dibungkus daun pisang." },
          { q: "Why is 'is made' (not 'makes') used in 'Tempe is made from soybeans'?", o: ["because tempe does not make anything; it receives the action", "because the sentence is about the past", "because 'tempe' is plural", "because 'made' is V2"], a: 0, e: "Tempe tidak membuat apa-apa; tempe DIbuat. Subjek menerima tindakan → pasif: is + V3." }
        ]
      }
    },
    {
      h: "Simple Present (is/are + V3) & Simple Past (was/were + V3)",
      txt: "Ingat tabel be: **Be0** be · **Be1** am/is/are · **Be2** was/were · **Be3** been.\n**Sekarang / kebiasaan / fakta**: is (satu) atau are (banyak) + V3.\n**Lampau** (yesterday, last week, in 1990): was (satu) atau were (banyak) + V3.\nYang berubah hanya be-nya. V3 tetap sama. Hati-hati V3 tidak beraturan: build-built, write-written, take-taken, eat-eaten, steal-stolen, send-sent.",
      rule: "Present: is/are + V3 · Past: was/were + V3",
      ex: [["These shoes **are made** in Bandung.", "Sepatu-sepatu ini dibuat di Bandung."], ["My bike **was stolen** last night.", "Sepedaku dicuri tadi malam."], ["The cakes **were eaten** by the children.", "Kue-kue itu dimakan oleh anak-anak."], ["The house **was built** in 1990.", "Rumah itu dibangun tahun 1990."]],
      mc: [
        { q: "The windows ___ yesterday.", o: ["was cleaned", "are cleaned", "were clean", "were cleaned"], a: 3, e: "'Yesterday' = lampau, 'windows' jamak → were + V3: were cleaned. 'was' untuk tunggal, 'are' untuk sekarang, 'clean' bukan V3." },
        { q: "This letter ___ by my grandfather in 1985.", o: ["was written", "is written", "was wrote", "were written"], a: 0, e: "'In 1985' = lampau, 'letter' tunggal → was + V3. V3 dari write adalah written (wrote = V2)." },
        { q: "Coffee ___ in Aceh and Toraja.", o: ["are grown", "grown", "is grown", "was grow"], a: 2, e: "Fakta umum (present), kopi = tidak dihitung/tunggal → is + V3: is grown. 'grown' tanpa be tidak lengkap, 'are' untuk jamak." }
      ],
      es: [
        { q: "Terjemahkan: Kue itu dimakan oleh adikku kemarin.", a: ["The cake was eaten by my younger brother yesterday", "The cake was eaten by my younger sister yesterday", "The cake was eaten by my brother yesterday", "The cake was eaten by my sister yesterday", "That cake was eaten by my younger brother yesterday", "That cake was eaten by my younger sister yesterday", "That cake was eaten by my brother yesterday", "That cake was eaten by my sister yesterday", "Yesterday the cake was eaten by my younger brother", "Yesterday the cake was eaten by my younger sister", "Yesterday the cake was eaten by my brother", "Yesterday the cake was eaten by my sister", "The cake was eaten yesterday by my younger brother", "The cake was eaten yesterday by my younger sister", "The cakes were eaten by my younger brother yesterday", "The cakes were eaten by my younger sister yesterday"], e: "Dimakan + kemarin = pasif lampau. Kue tunggal → was + V3 (eaten). Adik = younger brother / younger sister." },
        { q: "Ubah ke kalimat pasif: Someone stole my phone.", a: ["My phone was stolen", "My phone was stolen by someone"], e: "'Stole' = lampau, 'my phone' tunggal → was + V3 (stolen). 'By someone' biasanya dibuang karena tidak memberi informasi." },
        { q: "Perbaiki kesalahannya: The house was build in 1990.", a: ["The house was built in 1990"], e: "Sesudah 'was' wajib V3. V3 dari build adalah built, bukan build." }
      ],
      ctx: {
        type: "dialog", title: "Motor Dimas hilang",
        lines: [
          ["W", "Sari", "Dimas, why are you walking? Where is your motorbike?", "Dimas, kok jalan kaki? Mana motormu?"],
          ["M", "Dimas", "It **was stolen** last night. It **was parked** in front of my house.", "Motorku dicuri tadi malam. Motornya diparkir di depan rumahku."],
          ["W", "Sari", "Oh no! Did you call the police?", "Aduh! Kamu sudah lapor polisi?"],
          ["M", "Dimas", "Yes. A report **was made** this morning, and the thief **was recorded** by my neighbor's CCTV camera.", "Sudah. Laporan dibuat tadi pagi, dan pencurinya terekam kamera CCTV tetanggaku."]
        ],
        qs: [
          { q: "Where was the motorbike parked?", o: ["at the police station", "near Sari's office", "in a garage", "in front of Dimas's house"], a: 3, e: "Dimas berkata 'It was parked in front of my house'." },
          { q: "'It was stolen' means...", o: ["Motornya mencuri", "Motornya dicuri", "Motornya sedang dicuri", "Motornya akan dicuri"], a: 1, e: "was + V3 = pasif lampau: di- + sudah terjadi → dicuri." }
        ]
      }
    },
    {
      h: "Kalimat negatif, pertanyaan, dan kapan 'by + pelaku' dibuang",
      txt: "**Negatif**: tambahkan **not** sesudah be → was not cleaned, aren't made.\n**Pertanyaan**: pindahkan be ke depan → **Was** the room **cleaned**? **Are** these shoes **made** in Bandung?\nJangan pakai do/does/did di kalimat pasif.\n**By + pelaku** biasanya DIBUANG kalau pelakunya tidak diketahui (My wallet was stolen), tidak penting, atau sudah jelas (Rice is grown in Java → jelas oleh petani).",
      rule: "Negatif: be + not + V3 · Tanya: Be + objek + V3 ...?",
      ex: [["The room **was not cleaned** yesterday.", "Kamar itu tidak dibersihkan kemarin."], ["**Is** breakfast **included**?", "Apakah sarapan sudah termasuk?"], ["**Were** the tickets **sold** online?", "Apakah tiket-tiketnya dijual secara online?"], ["Rice **is grown** in many parts of Java.", "Padi ditanam di banyak daerah di Jawa. (pelaku tidak perlu disebut)"]],
      mc: [
        { q: "The emails ___ yesterday because the internet was down.", o: ["didn't sent", "weren't sent", "wasn't sent", "aren't send"], a: 1, e: "Lampau + jamak (emails) → were + not + V3: weren't sent. Kalimat pasif tidak memakai 'did'." },
        { q: "___ this bag made in Indonesia?", o: ["Does", "Do", "Are", "Is"], a: 3, e: "Pertanyaan pasif: be di depan. 'Bag' tunggal, fakta sekarang → Is this bag made...? Do/Does tidak dipakai dengan V3." },
        { q: "In which sentence is 'by ...' NOT useful and better removed?", o: ["The new bridge was opened by the president.", "The Mona Lisa was painted by Leonardo da Vinci.", "My wallet was stolen by someone.", "This novel was written by Andrea Hirata."], a: 2, e: "'By someone' tidak memberi informasi apa pun, jadi cukup 'My wallet was stolen.' Di kalimat lain, pelakunya penting." }
      ],
      es: [
        { q: "Ubah ke negatif: The door was locked.", a: ["The door was not locked"], e: "Tambahkan 'not' sesudah be: was not locked (wasn't locked)." },
        { q: "Ubah ke pertanyaan: The windows were cleaned yesterday.", a: ["Were the windows cleaned yesterday"], e: "Pindahkan 'were' ke depan subjek: Were the windows cleaned yesterday?" },
        { q: "Terjemahkan: Apakah mobil ini dibuat di Jepang?", a: ["Was this car made in Japan", "Is this car made in Japan", "Was the car made in Japan", "Is the car made in Japan"], e: "Pertanyaan pasif: Was/Is + subjek + V3 (made). Tidak memakai 'Does' atau 'Did'." }
      ],
      ctx: {
        type: "story", title: "Berita pagi: kebakaran di pasar",
        text: "A small fire **was reported** at Pasar Baru yesterday afternoon. Ten shops **were damaged**, but nobody **was hurt**. The fire **was put out** in thirty minutes. The cause of the fire **is not known** yet, and the market **is closed** today.",
        tr: "Kebakaran kecil dilaporkan terjadi di Pasar Baru kemarin sore. Sepuluh toko rusak, tetapi tidak ada yang terluka. Api dipadamkan dalam tiga puluh menit. Penyebab kebakaran belum diketahui, dan pasar ditutup hari ini.",
        qs: [
          { q: "Was anybody hurt in the fire?", o: ["Yes, ten people were hurt.", "No, nobody was hurt.", "Yes, the shop owners were hurt.", "The story doesn't say."], a: 1, e: "Berita menyebut 'nobody was hurt' = tidak ada yang terluka." },
          { q: "Why is there no 'by ...' in 'The fire was put out in thirty minutes'?", o: ["because it is a question", "because the sentence is negative", "because the doer (the firefighters) is obvious", "because 'put out' is not a verb"], a: 2, e: "Semua orang tahu api dipadamkan oleh pemadam kebakaran, jadi pelaku tidak perlu disebut." }
        ]
      }
    }
  ],
  toefl: [
    { q: "The first public library in the region ___ in 1905 with funds from local merchants.", o: ["established", "was established", "was establishing", "it established"], a: 1, e: "Perpustakaan tidak mendirikan apa-apa; perpustakaan DIdirikan. 'In 1905' = lampau → was + V3. Pola dasar pasif: be + V3." },
    { q: "Pilih bagian yang SALAH: Most of the **bricks** (A) used in the old palace **were make** (B) by hand **from** (C) local **clay** (D).", o: ["bricks", "were make", "from", "clay"], a: 1, e: "Sesudah 'were' wajib V3: were made, bukan were make. Ini jebakan Written Expression yang paling sering untuk pasif." }
  ]
},
{
  id: "F13", lv: 2, title: "Passive Voice 2: Future & Present Perfect", efe: "EFE Level 2 · Passive Voice 4–5",
  why: "Soal TOEFL suka menguji 'will be + V3' dan 'has/have been + V3'. Jebakannya biasanya kata 'be' atau 'been' yang hilang, atau has/have yang tidak cocok dengan subjek.",
  slides: [
    {
      h: "Future pasif: will be + V3 (akan di-)",
      txt: "Untuk hal yang **akan** terjadi, pakai **will be + V3**. Sesudah will selalu **Be0 = be** (bentuk dasar), tidak pernah is/are.\n**Negatif**: will not be + V3 (won't be + V3).\n**Pertanyaan**: Will + subjek + be + V3?\nContoh: Hasilnya akan diumumkan → The results **will be announced**.",
      rule: "Objek + will be + V3 + (by + pelaku)",
      ex: [["The results **will be announced** tomorrow.", "Hasilnya akan diumumkan besok."], ["Your order **will be sent** on Monday.", "Pesananmu akan dikirim hari Senin."], ["The road **will not be repaired** this year.", "Jalan itu tidak akan diperbaiki tahun ini."], ["**Will** the meeting **be held** online?", "Apakah rapatnya akan diadakan secara online?"]],
      mc: [
        { q: "The new school ___ next year.", o: ["will built", "will be built", "will be build", "will is built"], a: 1, e: "Akan dibangun → will + be + V3: will be built. 'Be' tidak boleh hilang, dan sesudah will tidak boleh 'is'." },
        { q: "Don't worry. Your car ___ before 5 p.m.", o: ["will fixed", "is fix", "will be fixing", "will be fixed"], a: 3, e: "Mobil tidak memperbaiki; mobil DIperbaiki. Akan → will be + V3: will be fixed. 'will be fixing' itu aktif." },
        { q: "___ the winners be chosen next week?", o: ["Will", "Are", "Do", "Have"], a: 0, e: "Ada 'be chosen' dan 'next week' → pertanyaan future pasif: Will + subjek + be + V3." }
      ],
      es: [
        { q: "Terjemahkan: Surat itu akan dikirim besok.", a: ["The letter will be sent tomorrow", "That letter will be sent tomorrow"], e: "Akan dikirim → will be + V3 (sent)." },
        { q: "Ubah ke kalimat pasif: They will open the new mall in June.", a: ["The new mall will be opened in June", "In June the new mall will be opened", "The new mall will be opened by them in June"], e: "Objek 'the new mall' ke depan, lalu will be + V3 (opened). 'By them' sebaiknya dibuang karena tidak penting." },
        { q: "Ubah ke negatif: The package will be delivered today.", a: ["The package will not be delivered today"], e: "Not diletakkan sesudah will: will not be delivered (won't be delivered)." }
      ],
      ctx: {
        type: "dialog", title: "Di tempat servis HP",
        lines: [
          ["W", "Ani", "Good morning. Can you fix my phone? The screen is broken.", "Selamat pagi. Bisa perbaiki HP saya? Layarnya pecah."],
          ["M", "Pak Herman", "Sure. The broken screen **will be replaced** with a new one.", "Bisa. Layar yang pecah akan diganti dengan yang baru."],
          ["W", "Ani", "**Will** my photos **be deleted**?", "Apakah foto-foto saya akan terhapus?"],
          ["M", "Pak Herman", "No, they **won't be deleted**. Your phone **will be fixed** by tomorrow afternoon, and you **will be called** when it's ready.", "Tidak, fotonya tidak akan dihapus. HP Anda akan selesai diperbaiki besok sore, dan Anda akan ditelepon kalau sudah siap."]
        ],
        qs: [
          { q: "What will happen to Ani's photos?", o: ["They will be deleted.", "They will be sent to Pak Herman.", "They will not be deleted.", "They will be printed."], a: 2, e: "Pak Herman berkata 'they won't be deleted' = tidak akan dihapus." },
          { q: "How will Ani know that her phone is ready?", o: ["She will be called.", "She will call the shop.", "She will get a letter.", "She will be visited at home."], a: 0, e: "'You will be called when it's ready' = Ani akan ditelepon." }
        ]
      }
    },
    {
      h: "Present Perfect pasif: has/have been + V3 (sudah di-)",
      txt: "Untuk hal yang **sudah** terjadi dan hasilnya terasa sekarang, pakai **has/have + been + V3**. Been = **Be3**.\n**has** untuk subjek tunggal (it, the house), **have** untuk jamak (they, the books).\n**Negatif**: has/have not been + V3 → sering dengan **yet** (belum).\n**Pertanyaan**: Has/Have + subjek + been + V3?",
      rule: "Objek + has/have been + V3",
      ex: [["The bridge **has been repaired**.", "Jembatan itu sudah diperbaiki."], ["All the tickets **have been sold**.", "Semua tiket sudah terjual."], ["The email **has not been sent** yet.", "Email itu belum dikirim."], ["**Has** the room **been cleaned**?", "Apakah kamarnya sudah dibersihkan?"]],
      mc: [
        { q: "The documents ___ by the manager.", o: ["has been signed", "have signed", "have been sign", "have been signed"], a: 3, e: "'Documents' jamak → have; pasif butuh been + V3: have been signed. 'have signed' berarti dokumen yang menandatangani." },
        { q: "Sorry, all the cake has already ___.", o: ["eaten", "been eat", "been eaten", "be eaten"], a: 2, e: "Present perfect pasif: has + been + V3. Tanpa 'been', artinya kue yang makan. 'Be' salah karena sesudah has harus been." },
        { q: "___ your visa been approved yet?", o: ["Has", "Have", "Is", "Did"], a: 0, e: "Ada 'been approved' → present perfect pasif. 'Visa' tunggal → Has your visa been approved?" }
      ],
      es: [
        { q: "Terjemahkan: Rumah itu sudah dijual.", a: ["The house has been sold", "That house has been sold", "The house has already been sold", "That house has already been sold"], e: "Sudah dijual → has been + V3 (sold). Rumah tunggal → has." },
        { q: "Ubah ke pertanyaan: The homework has been checked.", a: ["Has the homework been checked"], e: "Pindahkan 'has' ke depan subjek: Has the homework been checked?" },
        { q: "Perbaiki kesalahannya: The rooms has been cleaned.", a: ["The rooms have been cleaned"], e: "'Rooms' jamak, jadi harus have, bukan has." }
      ],
      ctx: {
        type: "story", title: "Pengumuman kampus",
        text: "Good news! A new library **has been opened** on our campus. Thousands of new books **have been bought**, and free Wi-Fi **has been installed**. However, the parking area **has not been finished** yet. It **will be completed** next month.",
        tr: "Kabar baik! Perpustakaan baru sudah dibuka di kampus kita. Ribuan buku baru sudah dibeli, dan Wi-Fi gratis sudah dipasang. Namun, area parkir belum selesai. Area itu akan diselesaikan bulan depan.",
        qs: [
          { q: "What has NOT been finished?", o: ["the library", "the Wi-Fi", "the parking area", "the books"], a: 2, e: "'The parking area has not been finished yet' = area parkir belum selesai." },
          { q: "Why does the writer use 'have been bought' (not 'has been bought')?", o: ["because the books were bought in the past", "because 'thousands of new books' is plural", "because it is a question", "because 'bought' is V2"], a: 1, e: "Subjeknya jamak (thousands of new books), jadi have, bukan has." }
        ]
      }
    }
  ],
  toefl: [
    { q: "Since the 1970s, many species of birds ___ in the national park.", o: ["have been protected", "have protected", "has been protected", "being protected"], a: 0, e: "'Since' → present perfect. Burung DIlindungi (pasif) dan subjek jamak → have been + V3. Kalimat juga butuh verb utama, jadi 'being protected' salah." },
    { q: "Pilih bagian yang SALAH: The results of the **survey** (A) **will be publish** (B) in the **next** (C) issue of the **journal** (D).", o: ["survey", "will be publish", "next", "journal"], a: 1, e: "Future pasif = will be + V3: will be published. 'Publish' adalah V1, jadi salah." }
  ]
},
{
  id: "F14", lv: 2, title: "Passive Voice 3: Present Continuous & memilih aktif/pasif", efe: "EFE Level 2 · Passive Voice 6",
  why: "Banyak soal TOEFL sebenarnya hanya menguji satu hal: subjek melakukan atau menerima tindakan? Kalau kamu bisa menjawab itu, kamu tahu harus pilih bentuk aktif atau pasif.",
  slides: [
    {
      h: "Present Continuous pasif: is/are being + V3 (sedang di-)",
      txt: "Untuk sesuatu yang **sedang** dikerjakan sekarang, pakai **am/is/are + being + V3**.\nJalan itu sedang diperbaiki → The road **is being repaired**.\n**Negatif**: is/are not being + V3.\n**Pertanyaan**: Is/Are + subjek + being + V3?\nJangan lupa kata **being**. 'The road is repairing' artinya jalan itu yang memperbaiki, jadi salah.",
      rule: "Objek + is/are being + V3",
      ex: [["The road **is being repaired** now.", "Jalan itu sedang diperbaiki sekarang."], ["The classrooms **are being painted** this week.", "Ruang-ruang kelas itu sedang dicat minggu ini."], ["Your order **is being prepared**.", "Pesananmu sedang disiapkan."], ["**Is** the meeting room **being used**?", "Apakah ruang rapat sedang dipakai?"]],
      mc: [
        { q: "Please wait. Your coffee ___ now.", o: ["is making", "is being made", "is been made", "being made"], a: 1, e: "Kopi tidak membuat; kopi sedang DIbuat → is being + V3. 'is been' salah, dan 'being made' tanpa is tidak punya be." },
        { q: "The old bridge ___ at the moment, so we must use another road.", o: ["are being rebuilt", "is rebuilding", "has being rebuilt", "is being rebuilt"], a: 3, e: "'At the moment' = sedang. Bridge tunggal → is being + V3: is being rebuilt. 'is rebuilding' berarti jembatan yang membangun." },
        { q: "___ the computers being checked right now?", o: ["Is", "Do", "Are", "Have"], a: 2, e: "Pertanyaan continuous pasif: be di depan. 'Computers' jamak → Are." }
      ],
      es: [
        { q: "Terjemahkan: Rumah kami sedang dicat.", a: ["Our house is being painted", "Our house is being painted now", "Our home is being painted"], e: "Sedang dicat → is being + V3 (painted)." },
        { q: "Ubah ke kalimat pasif: The workers are cleaning the classroom.", a: ["The classroom is being cleaned by the workers", "The classroom is being cleaned"], e: "Objek 'the classroom' (tunggal) ke depan → is being cleaned. Pelaku boleh ditulis dengan 'by the workers' atau dibuang." },
        { q: "Ubah ke pertanyaan: The car is being washed.", a: ["Is the car being washed"], e: "Pindahkan 'is' ke depan: Is the car being washed?" }
      ],
      ctx: {
        type: "dialog", title: "Pesanan di warung makan",
        lines: [
          ["M", "Riko", "Excuse me, where is my fried rice? I ordered twenty minutes ago.", "Permisi, nasi goreng saya mana? Saya pesan dua puluh menit yang lalu."],
          ["W", "Dewi", "I'm sorry. Your food **is being cooked** right now.", "Maaf. Makanan Anda sedang dimasak sekarang."],
          ["M", "Riko", "And my iced tea?", "Kalau es teh saya?"],
          ["W", "Dewi", "It **is being prepared** too. Our ice machine **is being fixed**, so we're a little slow today.", "Sedang disiapkan juga. Mesin es kami sedang diperbaiki, jadi hari ini kami agak lambat."]
        ],
        qs: [
          { q: "Why is the service slow today?", o: ["The cook is sick.", "Riko ordered too much.", "The restaurant is being painted.", "The ice machine is being fixed."], a: 3, e: "Dewi berkata 'Our ice machine is being fixed' = mesin es sedang diperbaiki." },
          { q: "'Your food is being cooked' means...", o: ["Makananmu sudah dimasak", "Makananmu sedang dimasak", "Makananmu akan dimasak", "Makananmu memasak"], a: 1, e: "is being + V3 = sedang di-: sedang dimasak." }
        ]
      }
    },
    {
      h: "Aktif atau pasif? Tanyakan: subjek MELAKUKAN atau MENERIMA?",
      txt: "Di soal TOEFL, lihat subjeknya dulu lalu tanya: **apakah subjek ini MELAKUKAN tindakan, atau MENERIMA tindakan?**\nMelakukan → **aktif**: The engineers **built** the bridge.\nMenerima → **pasif** (be + V3): The bridge **was built**. Jembatan tidak bisa membangun!\nPetunjuk tambahan: kalau sesudah kosong ada **objek** (kata benda yang dikenai), biasanya aktif. Kalau tidak ada objek dan subjeknya benda seperti bridge, data, letter, sample, biasanya pasif.",
      rule: "Subjek melakukan → aktif · Subjek menerima → be + V3",
      ex: [["The bridge **was built** in 1920.", "Jembatan itu dibangun tahun 1920. (jembatan tidak membangun → pasif)"], ["The engineers **built** the bridge in 1920.", "Para insinyur membangun jembatan itu tahun 1920. (insinyur melakukan → aktif)"], ["The data **were collected** from 500 students.", "Data dikumpulkan dari 500 mahasiswa. (data tidak mengumpulkan → pasif)"], ["The researchers **collected** the data last year.", "Para peneliti mengumpulkan data itu tahun lalu. (peneliti melakukan → aktif)"]],
      mc: [
        { q: "The museum ___ by the Dutch in 1920.", o: ["built", "was built", "was build", "building"], a: 1, e: "Museum tidak membangun; museum DIbangun (ada juga 'by the Dutch'). Lampau → was + V3: was built." },
        { q: "Many farmers in this village ___ coffee.", o: ["are grown", "is grown", "grow", "are grew"], a: 2, e: "Petani MELAKUKAN (menanam), dan ada objek 'coffee' sesudahnya → aktif: grow." },
        { q: "The samples ___ carefully before the test.", o: ["were checked", "checked", "were checking", "were check"], a: 0, e: "Sampel tidak memeriksa; sampel DIperiksa → were + V3: were checked. Tidak ada objek sesudah kosong, tanda kuat pasif." }
      ],
      es: [
        { q: "Lengkapi dengan bentuk yang benar dari 'write': The letters ___ by hand in 1945.", a: ["were written", "The letters were written by hand in 1945"], e: "Surat tidak menulis → pasif. Lampau + jamak → were + V3 (written)." },
        { q: "Lengkapi dengan bentuk yang benar dari 'teach': Mr. Hadi ___ English at my school every Monday.", a: ["teaches", "Mr. Hadi teaches English at my school every Monday"], e: "Pak Hadi MELAKUKAN (mengajar) dan ada objek 'English' → aktif. Kebiasaan + he → teaches." },
        { q: "Terjemahkan: Data itu dikumpulkan oleh para peneliti.", a: ["The data were collected by the researchers", "The data was collected by the researchers", "The data were collected by researchers", "The data was collected by researchers", "That data was collected by the researchers", "Those data were collected by the researchers"], e: "Data DIkumpulkan → pasif lampau: were/was collected. Di tulisan akademik 'data' sering dianggap jamak (were)." }
      ],
      ctx: {
        type: "story", title: "Pemandu di museum batik",
        text: "Welcome to the Batik Museum. This building **was built** in 1925. Inside, you can see very old batik cloths. Most of them **were made** by hand. Every day, the cloths **are checked** by our staff. Right now, a new room **is being prepared** for modern batik.",
        tr: "Selamat datang di Museum Batik. Gedung ini dibangun tahun 1925. Di dalam, Anda bisa melihat kain-kain batik yang sangat tua. Sebagian besar dibuat dengan tangan. Setiap hari, kain-kain itu diperiksa oleh staf kami. Sekarang, sebuah ruangan baru sedang disiapkan untuk batik modern.",
        qs: [
          { q: "Who checks the cloths every day?", o: ["the visitors", "the museum staff", "the batik makers", "the guide's family"], a: 1, e: "'The cloths are checked by our staff' = staf museum yang memeriksa." },
          { q: "In 'Most of them were made by hand', why is the verb passive?", o: ["because the cloths did not make anything; someone made them", "because the sentence talks about the future", "because 'made' is an adjective", "because there is an object after 'made'"], a: 0, e: "Kain tidak membuat; kain DIbuat orang. Subjek menerima tindakan → pasif." }
        ]
      }
    },
    {
      h: "Kesalahan yang sering: 'was build', 'is make', 'was wrote'",
      txt: "Pasif WAJIB punya dua bagian: **be** dan **V3**. Kesalahan yang paling sering:\n1. Pakai V1: was build ✗ → **was built** ✓, is make ✗ → **is made** ✓\n2. Pakai V2: was wrote ✗ → **was written** ✓, were took ✗ → **were taken** ✓\n3. Be hilang: The car stolen last week ✗ → The car **was stolen** last week ✓\n4. Pakai -ing: The cake is making ✗ → The cake **is being made** ✓\nKalau ragu, hafalkan tiga bentuk kata kerjanya: take-took-taken, write-wrote-written, catch-caught-caught.",
      rule: "Pasif = be + V3 (bukan V1, bukan V2, bukan -ing)",
      ex: [["The house **was built** in 1990. (bukan: was build)", "Rumah itu dibangun tahun 1990."], ["Tempe **is made** from soybeans. (bukan: is make)", "Tempe dibuat dari kedelai."], ["This poem **was written** by my teacher. (bukan: was wrote)", "Puisi ini ditulis oleh guruku."], ["The car **was stolen** last week. (bukan: The car stolen last week)", "Mobil itu dicuri minggu lalu."]],
      mc: [
        { q: "Which sentence is correct?", o: ["The photos was taken in Bali.", "The photos were took in Bali.", "The photos taken in Bali.", "The photos were taken in Bali."], a: 3, e: "Photos jamak → were, lalu V3 taken. 'was' salah be, 'took' adalah V2, dan kalimat ketiga tidak punya be." },
        { q: "Batik ___ in many cities in Java.", o: ["is produced", "is produce", "produces", "produced it"], a: 0, e: "Batik tidak memproduksi; batik DIproduksi → is + V3: is produced. 'is produce' memakai V1." },
        { q: "The invitations ___ last week.", o: ["were send", "were sent", "sent", "was sended"], a: 1, e: "Undangan DIkirim → were + V3. V3 dari send adalah sent (bukan sended). Tanpa 'were', kalimatnya berarti undangan yang mengirim." }
      ],
      es: [
        { q: "Perbaiki kesalahannya: The bridge was build in 1920.", a: ["The bridge was built in 1920"], e: "Sesudah was harus V3: built." },
        { q: "Perbaiki kesalahannya: Coffee is grow in Toraja.", a: ["Coffee is grown in Toraja"], e: "Sesudah is (pasif) harus V3: grown." },
        { q: "Perbaiki kesalahannya: The thief catched by the police.", a: ["The thief was caught by the police"], e: "Dua kesalahan: be hilang, dan V3 dari catch adalah caught. Pencuri DItangkap → was caught." }
      ],
      ctx: {
        type: "dialog", title: "Belajar bareng mengecek PR",
        lines: [
          ["W", "Nadia", "Look at my sentence: 'This photo **was took** in Bali.' Is it right?", "Lihat kalimatku: 'This photo was took in Bali.' Benar nggak?"],
          ["M", "Fajar", "Almost. After 'was', we need V3. It's '**was taken**', not 'was took'.", "Hampir. Sesudah 'was' kita butuh V3. Yang benar 'was taken', bukan 'was took'."],
          ["W", "Nadia", "Oh, take, took, taken. And this one: 'The cake **is make** by my mom.'", "Oh, take, took, taken. Kalau yang ini: 'The cake is make by my mom.'"],
          ["M", "Fajar", "Same problem. It should be '**is made**'. Be plus V3, always.", "Masalahnya sama. Harusnya 'is made'. Selalu be ditambah V3."]
        ],
        qs: [
          { q: "What is wrong with 'This photo was took in Bali'?", o: ["'was' should be 'were'", "'took' is V2; we need V3 'taken'", "'photo' should be plural", "it needs 'by'"], a: 1, e: "Photo tunggal, jadi 'was' sudah benar. Masalahnya 'took' (V2); pasif butuh V3: taken." }
        ]
      }
    }
  ],
  toefl: [
    { q: "The data for the study ___ from over two thousand households in rural areas.", o: ["collected", "were collected", "were collecting", "have collected"], a: 1, e: "Data tidak mengumpulkan; data DIkumpulkan dan tidak ada objek sesudah kosong → pasif: were + V3. Pola soal TOEFL: subjek melakukan atau menerima?" },
    { q: "Pilih bagian yang SALAH: The **ancient** (A) temple, which **attracts** (B) thousands of visitors each year, **was build** (C) **during** (D) the ninth century.", o: ["ancient", "attracts", "was build", "during"], a: 2, e: "Candi DIbangun → was + V3: was built. 'Was build' memakai V1, kesalahan pasif yang paling sering diuji." }
  ]
},
{
  id: "F15", lv: 2, title: "Relative Pronoun 1: who, which, that", efe: "EFE Level 2 · Relative Pronoun 1",
  why: "Kalimat TOEFL panjang sering punya 'who/which/that' di tengah. Soalnya sering menguji verb utama: kalau kamu bisa 'mencoret' keterangan 'yang ...', subjek dan verb utama langsung kelihatan.",
  slides: [
    {
      h: "who untuk orang, which untuk benda dan hewan",
      txt: "Who, which, that artinya **'yang'**. Kata ini membuat **keterangan tambahan** untuk kata benda di depannya.\n**who** → untuk **orang**: a friend **who** lives in Bali (teman yang tinggal di Bali).\n**which** → untuk **benda atau hewan**: the bag **which** I bought (tas yang aku beli).\nKeterangannya diletakkan **langsung sesudah** kata benda yang dijelaskan.",
      rule: "Orang + who ... · Benda/hewan + which ...",
      ex: [["I have a friend **who** lives in Bali.", "Aku punya teman yang tinggal di Bali."], ["She is the teacher **who** helped me.", "Dia guru yang membantuku."], ["This is the bag **which** I bought yesterday.", "Ini tas yang aku beli kemarin."], ["The dog **which** lives next door is very noisy.", "Anjing yang tinggal di sebelah sangat berisik."]],
      mc: [
        { q: "The woman ___ sells fried rice near my office is very friendly.", o: ["which", "what", "where", "who"], a: 3, e: "'The woman' adalah orang, jadi pakai who: perempuan yang menjual nasi goreng." },
        { q: "I lost the book ___ you gave me.", o: ["who", "what", "which", "whom"], a: 2, e: "'The book' adalah benda, jadi which. Who dan whom untuk orang." },
        { q: "Mr. Tono is the doctor ___ works at the city hospital.", o: ["who", "which", "what", "he"], a: 0, e: "Doctor = orang → who. 'he' tidak bisa menyambung dua klausa seperti 'yang'." }
      ],
      es: [
        { q: "Gabungkan memakai who/which: I have a neighbor. She teaches music.", a: ["I have a neighbor who teaches music", "I have a neighbour who teaches music", "I have a neighbor that teaches music", "I have a neighbour that teaches music"], e: "Neighbor = orang → who. 'She' dihapus karena sudah diganti oleh who." },
        { q: "Terjemahkan: Ini rumah yang dibangun kakekku.", a: ["This is the house which my grandfather built", "This is the house that my grandfather built", "This is the house my grandfather built", "This is the house which was built by my grandfather", "This is the house that was built by my grandfather"], e: "Rumah = benda → which (atau that). 'Dibangun kakekku' bisa aktif (my grandfather built) atau pasif (was built by my grandfather)." }
      ],
      ctx: {
        type: "story", title: "Keluarga Pak Darmo di Klaten",
        text: "My uncle, Pak Darmo, is a farmer **who** grows rice in Klaten. He has two cows **which** help him in the field. His wife, Bu Sum, is a cook **who** makes the best gudeg in the village. They live in a small house **which** is next to a river.",
        tr: "Pamanku, Pak Darmo, adalah petani yang menanam padi di Klaten. Dia punya dua ekor sapi yang membantunya di sawah. Istrinya, Bu Sum, adalah juru masak yang membuat gudeg paling enak di desa. Mereka tinggal di rumah kecil yang ada di sebelah sungai.",
        qs: [
          { q: "Who makes the best gudeg?", o: ["Pak Darmo", "the farmer's cows", "Bu Sum", "a cook from the city"], a: 2, e: "'Bu Sum, is a cook who makes the best gudeg' = Bu Sum yang membuat gudeg terenak." },
          { q: "Why is 'which' (not 'who') used in 'two cows which help him'?", o: ["because cows are animals", "because there are two cows", "because it is a question", "because 'help' is a verb"], a: 0, e: "Sapi adalah hewan, jadi which. Who hanya untuk orang." }
        ]
      }
    },
    {
      h: "that untuk orang DAN benda, dan jangan dobel subjek",
      txt: "**that** bisa dipakai untuk orang maupun benda. Ini paling sering dipakai dalam percakapan.\nthe girl **that** sits next to me · songs **that** are easy to sing\nIngat: who/which/that **sudah menjadi subjek** dalam keterangan, jadi jangan tambah he/she/it lagi.\nThe man who **he** called me ✗ → The man **who called** me ✓\nJangan pakai which untuk orang: the man which ✗.",
      rule: "Kata benda + who/which/that + keterangan",
      ex: [["The girl **that** sits next to me is from Medan.", "Gadis yang duduk di sebelahku berasal dari Medan."], ["I like songs **that** are easy to sing.", "Aku suka lagu yang mudah dinyanyikan."], ["Where is the charger **that** was on the table?", "Di mana charger yang tadi ada di meja?"]],
      mc: [
        { q: "The students ___ passed the test got a certificate.", o: ["which", "that", "what", "they"], a: 1, e: "Students = orang. 'That' boleh untuk orang (who juga boleh, tapi tidak ada di pilihan). Which bukan untuk orang." },
        { q: "Which sentence is WRONG?", o: ["The man who lives there is kind.", "The man that lives there is kind.", "The house that stands there is old.", "The man which lives there is kind."], a: 3, e: "Which tidak dipakai untuk orang. Untuk 'the man' pakai who atau that." },
        { q: "Which sentence is correct?", o: ["The bus which goes to Bogor is full.", "The bus which it goes to Bogor is full.", "The bus who goes to Bogor is full.", "The bus goes to Bogor which is full."], a: 0, e: "Bus = benda → which, tanpa 'it' tambahan. 'Who' untuk orang, dan kalimat terakhir urutannya salah." }
      ],
      es: [
        { q: "Gabungkan memakai that: The cake is delicious. My mother made it.", a: ["The cake that my mother made is delicious", "The cake which my mother made is delicious", "The cake my mother made is delicious", "The cake that was made by my mother is delicious", "The cake which was made by my mother is delicious"], e: "Keterangan 'that my mother made' diletakkan langsung sesudah 'the cake'. 'It' dihapus karena sudah diganti 'that'." },
        { q: "Perbaiki kesalahannya: The man who he called me is my boss.", a: ["The man who called me is my boss", "The man that called me is my boss"], e: "'Who' sudah menjadi subjek untuk 'called', jadi 'he' harus dihapus." }
      ],
      ctx: {
        type: "dialog", title: "Di acara ulang tahun",
        lines: [
          ["W", "Maya", "Who is the boy **that** is wearing a red shirt?", "Siapa anak laki-laki yang memakai baju merah itu?"],
          ["M", "Arif", "That's Bayu. He's the boy **who** won the singing contest.", "Itu Bayu. Dia anak yang menang lomba menyanyi."],
          ["W", "Maya", "Oh! I loved the song **that** he sang.", "Oh! Aku suka lagu yang dia nyanyikan."],
          ["M", "Arif", "It's an old song **which** my father always sings at home.", "Itu lagu lama yang selalu dinyanyikan ayahku di rumah."]
        ],
        qs: [
          { q: "Bayu is the boy who...", o: ["sang with Arif's father", "won the singing contest", "is wearing a blue shirt", "wrote an old song"], a: 1, e: "Arif berkata 'He's the boy who won the singing contest'." }
        ]
      }
    },
    {
      h: "Cari verb utama: lompati keterangan 'yang ...'",
      txt: "Ini kunci TOEFL! Kalimat dengan who/which/that punya **dua** verb: satu di dalam keterangan, satu lagi **verb utama**.\nThe man [who lives there] **is** a doctor.\nSubjek = The man · keterangan = who lives there · verb utama = **is**.\nTrik: **tutup** bagian who/which/that ... dengan jari, lalu baca sisanya: 'The man ... is a doctor.'\nVerb utama harus cocok dengan subjek utama: The books [which are on the table] **belong** (jamak) to Rina.\nJangan tambah he/she/they sebelum verb utama.",
      rule: "Subjek + [who/which/that + ...] + VERB UTAMA",
      ex: [["The man who lives there **is** a doctor.", "Pria yang tinggal di sana adalah seorang dokter."], ["The books which are on the table **belong** to Rina.", "Buku-buku yang ada di meja itu milik Rina."], ["The girl that I met yesterday **works** at a bank.", "Gadis yang kutemui kemarin bekerja di bank."], ["The houses which were built near the river **are** very old.", "Rumah-rumah yang dibangun di dekat sungai itu sangat tua."]],
      mc: [
        { q: "The woman who sells vegetables at the market ___ my aunt.", o: ["she is", "is", "are", "being"], a: 1, e: "Tutup 'who sells vegetables at the market': The woman ___ my aunt. Subjek tunggal → is. 'She is' dobel subjek." },
        { q: "The students who live in this dormitory ___ breakfast at 6 a.m.", o: ["has", "having", "have", "they have"], a: 2, e: "Subjek utama 'The students' jamak → have. 'They have' dobel subjek, 'having' bukan verb utama." },
        { q: "The bag which I bought last week ___ already broken.", o: ["is", "are", "it is", "being"], a: 0, e: "Subjek utama 'The bag' tunggal → is. 'It is' dobel subjek." },
        { q: "In 'The man who repairs our car lives near the mosque', the MAIN verb is...", o: ["who", "repairs", "car", "lives"], a: 3, e: "'Repairs' ada di dalam keterangan 'who repairs our car'. Sesudah keterangan ditutup: The man lives near the mosque → verb utama 'lives'." }
      ],
      es: [
        { q: "Perbaiki kesalahannya: The man who lives next door he is a pilot.", a: ["The man who lives next door is a pilot", "The man that lives next door is a pilot"], e: "Subjeknya sudah 'The man', jadi 'he' harus dihapus sebelum verb utama 'is'." },
        { q: "Perbaiki kesalahannya: The books which are on the shelf is new.", a: ["The books which are on the shelf are new", "The books that are on the shelf are new", "The books on the shelf are new"], e: "Subjek utama 'The books' jamak, jadi verb utamanya are, bukan is." },
        { q: "Terjemahkan: Perempuan yang tinggal di sana adalah guruku.", a: ["The woman who lives there is my teacher", "The woman that lives there is my teacher", "The lady who lives there is my teacher", "The lady that lives there is my teacher"], e: "Perempuan = orang → who/that. Verb utama 'is' muncul sesudah keterangan 'who lives there'." }
      ],
      ctx: {
        type: "story", title: "Berita: bersih-bersih pantai",
        text: "The students who joined the clean-up day **collected** 200 kilos of plastic. The plastic which they found on the beach **was sent** to a recycling center. The volunteer who organized the event **is** a university student from Makassar. She says the beach that people love **needs** more help.",
        tr: "Para pelajar yang ikut hari bersih-bersih mengumpulkan 200 kilo plastik. Plastik yang mereka temukan di pantai dikirim ke pusat daur ulang. Relawan yang mengatur acara itu adalah mahasiswi dari Makassar. Dia berkata pantai yang dicintai orang itu butuh lebih banyak bantuan.",
        qs: [
          { q: "In the first sentence, what is the MAIN verb?", o: ["who", "joined", "collected", "plastic"], a: 2, e: "'Who joined the clean-up day' adalah keterangan. Subjek 'The students' + verb utama 'collected'." },
          { q: "Who organized the event?", o: ["a teacher from Makassar", "a university student from Makassar", "the recycling center", "the students who collected plastic"], a: 1, e: "'The volunteer who organized the event is a university student from Makassar.'" }
        ]
      }
    }
  ],
  toefl: [
    { q: "The scientist who discovered the new species of frog ___ in a small village in Papua.", o: ["living", "who lives", "lives", "to live"], a: 2, e: "Tutup keterangan 'who discovered the new species of frog'. Subjek 'The scientist' masih butuh verb utama → lives. 'Living' dan 'to live' bukan verb utama." },
    { q: "Pilih bagian yang SALAH: The **rivers** (A) that **flow** (B) through the eastern part of the island **is** (C) **heavily** (D) polluted.", o: ["rivers", "flow", "is", "heavily"], a: 2, e: "Subjek utama 'The rivers' jamak; keterangan 'that flow through ...' tidak mengubahnya. Verb utama harus 'are polluted', bukan 'is'." }
  ]
}
);
