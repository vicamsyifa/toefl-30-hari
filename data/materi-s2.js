// Materi lengkap skill TOEFL S6–S10 (skema: lihat data/materi-s1.js).
window.TOEFL = window.TOEFL || {};
TOEFL.materi = Object.assign(TOEFL.materi || {}, {
  S6: {
    lg: [15, 16, 17, 18, 19],
    pelan: [
      "Urutan normal kalimat Inggris adalah **subjek dulu, baru kata kerja**: *She **is** happy.* **Inversi** artinya urutan itu **dibalik**: kata kerja bantu (auxiliary) pindah ke **depan** subjek, persis seperti kalimat tanya: ***Is she** happy?* Kata kerja bantu adalah kata kecil seperti *is, are, was, were, do, does, did, have, has, had, can, will, should*.",
      "Kalau kalimat aslinya **tidak punya** kata kerja bantu (misalnya hanya *goes* atau *went*), kita 'meminjam' *do/does/did*, lalu kata kerjanya kembali ke bentuk dasar (V1). *He rarely **goes** out* → *Rarely **does he go** out.* Lihat: *goes* berubah jadi *does ... go*.",
      "**Pemicu 1: kata tanya (Longman Skill 15).** Kata *what, when, where, why, how* punya dua tugas. Kalau dipakai untuk **bertanya**, urutannya dibalik: *Where **is the station**?* Kalau hanya **menyambung** dua bagian kalimat di tengah, urutannya **tetap normal**: *I don't know where **the station is**.* Ini sering menjebak!",
      "**Pemicu 2: keterangan tempat di awal kalimat (Longman Skill 16).** Kata seperti *Here, There, Nowhere*, atau frasa tempat seperti *On the hill, In the box*. Urutan dibalik kalau keterangan tempat itu **dibutuhkan** untuk melengkapi arti: *On the hill **stands an old church**.* Kalau keterangan tempat hanya **tambahan** (biasanya diikuti koma), urutannya normal: *On the hill, **we ate** lunch.*",
      "**Pemicu 3: kata negatif di awal kalimat (Longman Skill 17).** Kata yang artinya 'tidak pernah / jarang / hampir tidak': *Never, Seldom, Rarely, Hardly, Scarcely, Not once, At no time, Not until ..., Not only ...*, juga *Only + keterangan* (*Only after ..., Only then ...*). Semua ini memaksa inversi: *Never **have I** eaten durian.* Di tengah kalimat, *so, neither, nor* juga memicu inversi: *Ani can swim, and so **can Budi**.*",
      "**Pemicu 4: kalimat pengandaian tanpa 'if' (Longman Skill 18).** Kalau kata *if* dibuang dan klausanya berisi *had, should,* atau *were*, kata itu pindah ke depan subjek. *If I **had** known* → ***Had I** known*. *If it **should** rain* → ***Should it** rain*. *If I **were** you* → ***Were I** you*. Ingat: pilih salah satu saja, pakai *if* **atau** dibalik, jangan dua-duanya.",
      "**Pemicu 5: perbandingan (Longman Skill 19).** Setelah *than* atau *as*, urutan **boleh** dibalik: *Rina studied harder than **did her brother**.* Bentuk normal *than her brother did* juga benar. Jadi di sini inversi itu pilihan, bukan kewajiban. Yang salah adalah urutan yang rusak. Di TOEFL, kunci skill ini sederhana: **kenali pemicunya**, lalu pilih opsi yang urutannya sesuai."
    ],
    istilah: [
      ["inversi", "membalik urutan: kata kerja bantu ditaruh sebelum subjek, seperti kalimat tanya"],
      ["auxiliary / kata kerja bantu", "kata pembantu kata kerja: is, are, was, were, do, does, did, have, has, had, can, will, should, dll."],
      ["question word / kata tanya", "what, when, where, why, how, who; bisa untuk bertanya atau untuk menyambung kalimat"],
      ["place expression", "keterangan tempat, misalnya here, there, in the garden, under the bridge"],
      ["negative expression", "kata atau frasa yang artinya 'tidak / jarang / hampir tidak', misalnya never, seldom, hardly"],
      ["conditional", "kalimat pengandaian 'jika ..., maka ...'"]
    ],
    ciri: [
      "**Kata negatif / Only ... / Not until ... di awal + auxiliary + subjek + V**. Contoh: *Seldom **does she** complain.*",
      "**Had / Should / Were + subjek ..., subjek + would/will ...** tanpa *if* → pengandaian yang dibalik",
      "**Keterangan tempat (wajib) di awal + kata kerja + subjek**. Contoh: *Under the table **sleeps a cat**.*",
      "**..., and so / and neither / nor + auxiliary + subjek**. Contoh: *..., and neither **does Tom**.*",
      "**Kata tanya di tengah kalimat (bukan pertanyaan) → subjek + kata kerja normal**. Contoh: *Tell me where **you live**.*",
      "**than / as + (auxiliary + subjek)** → boleh dibalik, boleh normal"
    ],
    contoh: [
      ["**Never have I seen** such a beautiful sunset.", "Belum pernah aku melihat matahari terbenam seindah itu.", "*Never* di awal → inversi. Normalnya *I have never seen*; *have* pindah ke depan *I*."],
      ["**Rarely does my father drink** coffee at night.", "Ayahku jarang minum kopi di malam hari.", "Kalimat asli *My father rarely drinks coffee* tidak punya auxiliary, jadi pinjam *does*, dan *drinks* kembali jadi *drink*."],
      ["**Had she studied** harder, she would have passed the test.", "Seandainya dia belajar lebih giat, dia pasti lulus ujian.", "= *If she had studied harder*. *If* dibuang, *had* pindah ke depan subjek *she*."],
      ["In the middle of the lake **is a small island**.", "Di tengah danau ada sebuah pulau kecil.", "Keterangan tempat dibutuhkan untuk melengkapi arti, jadi *is* datang sebelum subjek *a small island*."],
      ["My mother does not like spicy food, and **neither does my sister**.", "Ibuku tidak suka makanan pedas, begitu juga kakakku.", "*neither* memicu inversi. Auxiliary-nya *does*, sama dengan klausa pertama (*does not like*)."],
      ["Can you tell me where **the bus stop is**?", "Bisakah kamu memberi tahu saya di mana halte bus?", "Pertanyaannya ada di *Can you*. Bagian *where the bus stop is* hanya penyambung, jadi urutannya **normal** (bukan *where is the bus stop*)."]
    ],
    langkah: [
      "**Lihat awal kalimat dulu.** Apakah ada pemicu: kata negatif, *Only ...*, *Not until ...*, keterangan tempat, atau *Had/Should/Were* tanpa *if*?",
      "**Kalau ada pemicu**, cari opsi yang **auxiliary-nya di depan subjek**. Coret opsi yang urutannya normal (subjek dulu).",
      "**Kalau kalimat asli tidak punya auxiliary**, jawaban yang benar biasanya **do/does/did + subjek + V1**.",
      "**Untuk kata tanya**, cek: apakah ini pertanyaan langsung (ada tanda tanya dan kata tanya di awal)? Kalau kata tanya ada di tengah sebagai penyambung → urutan **normal**.",
      "**Untuk so/neither/nor**, pakai auxiliary yang sama dengan klausa pertama: *can* → *can*, *likes* → *does*, *was* → *was*.",
      "**Untuk pengandaian tanpa if**, cocokkan: *Had + V3* berpasangan dengan *would have + V3*; *Should + V1* dengan *will*; *Were* dengan *would*."
    ],
    jebakan: [
      ["Urutan normal setelah pemicu", "*Not until midnight ___ home.* Opsi *the guests went* terdengar wajar, tapi setelah *Not until* wajib dibalik: *did the guests go*."],
      ["Kata negatif di tengah kalimat", "Inversi hanya terjadi kalau kata negatif ada **di awal**. *I have never seen a tiger* sudah benar; jangan ditulis *Never I have seen ...* (kata negatif di awal tapi tidak dibalik)."],
      ["Kata tanya sebagai penyambung", "*The teacher asked why ___ late.* Ini bukan pertanyaan langsung, jadi jawabannya *he was*, bukan *was he*."],
      ["If dan inversi sekaligus", "*If had I known* salah. Pilih salah satu: *If I had known* atau *Had I known*."],
      ["Auxiliary salah pada so/neither", "*Ani likes tea, and so likes Budi* salah. Kata kerja *likes* diwakili *does*: *and so **does Budi***."]
    ],
    soal: [
      {
        q: "Not until the sun had set ___ to leave the beach.",
        o: ["the children agreed", "did the children agree", "the children did agree", "agreed the children"],
        a: 1,
        steps: [
          "Lihat awal kalimat: ada **Not until** + keterangan waktu (*the sun had set*). Ini pemicu inversi.",
          "Coret A dan C karena urutannya normal (subjek *the children* di depan).",
          "D (*agreed the children*) membalik kata kerja utama, bukan auxiliary. Untuk kata negatif, yang pindah harus **auxiliary**.",
          "Kalimat asli *the children agreed* tidak punya auxiliary, jadi pinjam *did* + V1. Jawaban: **B. did the children agree**."
        ]
      },
      {
        q: "At the top of the hill ___ that was built more than two hundred years ago.",
        o: ["an old lighthouse stands", "stands an old lighthouse", "standing an old lighthouse", "an old lighthouse standing"],
        a: 1,
        steps: [
          "Kalimat dimulai dengan keterangan tempat *At the top of the hill*, dan belum ada subjek maupun kata kerja utama.",
          "Coret C dan D karena *standing* (-ing) bukan kata kerja utama.",
          "Keterangan tempat ini **dibutuhkan** (tanpa itu, *an old lighthouse stands* terasa belum lengkap), jadi urutannya dibalik: kata kerja dulu, lalu subjek.",
          "Lagi pula, *that was built ...* harus menempel langsung pada *lighthouse*. Jawaban: **B. stands an old lighthouse**."
        ]
      },
      {
        q: "___ the president of the club, I would change several of its rules.",
        o: ["Were I", "If I", "I were", "Had I"],
        a: 0,
        steps: [
          "Bagian kedua memakai *would change*, tanda pengandaian yang tidak nyata ('seandainya').",
          "B (*If I the president*) tidak punya kata kerja. C (*I were the president, I would ...*) membuat dua kalimat tanpa penyambung.",
          "D (*Had I*) dipakai untuk *had + V3* (masa lalu), padahal di sini tidak ada V3.",
          "*If I were the president* bisa diringkas dengan membuang *if* dan membalik *were*. Jawaban: **A. Were I**."
        ]
      }
    ]
  },

  S7: {
    lg: [24, 25, 26],
    pelan: [
      "**Paralel** artinya **sejajar** atau **seragam**. Kalau dua bagian atau lebih disambung, bentuknya harus **sama jenis**. Bayangkan barisan anak sekolah: kalau semua memakai seragam putih, lalu satu anak memakai kaos merah, langsung terlihat aneh. Bahasa Inggris juga begitu.",
      "Supaya bisa membandingkan, kita perlu kenal 'jenis' bentuk kata: **noun** (kata benda: *book, music*), **adjective** (kata sifat: *fast, beautiful*), **adverb** (keterangan cara, biasanya berakhiran -ly: *quickly*), **verb** dalam bentuk V1 (*play*), V2 (*played*), **-ing** (*playing*), **to + V1** (*to play*), dan **klausa** (ada subjek + kata kerja: *she plays*).",
      "**Longman Skill 24: kata sambung biasa *and, but, or*.** Semua bagian yang disambung harus sama bentuk. *She likes **swimming**, **reading**, and **cooking**.* Kalau bagian terakhir diganti *to cook* atau *she cooks*, kalimatnya tidak paralel lagi. Dalam daftar tiga bagian, cek **semua** bagian, bukan hanya dua terakhir.",
      "**Longman Skill 25: kata sambung berpasangan.** Ada empat pasangan tetap: ***both ... and***, ***either ... or***, ***neither ... nor***, ***not only ... but also***. Ada dua aturan. Pertama, pasangannya tidak boleh tertukar (*both ... or* salah). Kedua, kata setelah bagian pertama harus sejajar dengan kata setelah bagian kedua: *not only **in Jakarta** but also **in Surabaya***.",
      "**Longman Skill 26: perbandingan.** Kalau kita membandingkan dengan *more ... than, less ... than, -er than, as ... as, the same as, different from*, dua hal yang dibandingkan juga harus sejajar. ***Walking** is healthier than **driving*** (dua-duanya -ing). Bukan *than to drive* atau *than you drive*.",
      "Cara kerja otak yang membantu: anggap bagian pertama sebagai **cetakan**. Setelah kamu tahu cetakannya (misalnya *-ing*), bagian yang kosong tinggal mengikuti cetakan itu.",
      "Di TOEFL, biasanya yang dikosongkan adalah **bagian terakhir dari daftar**, bagian **setelah pasangan kedua** (*but also, or, nor, and*), atau bagian **setelah than/as**. Opsi yang salah sering 'terdengar enak' tapi bentuknya berbeda dari cetakan."
    ],
    istilah: [
      ["paralel", "bagian-bagian yang disambung punya bentuk yang sama jenis"],
      ["conjunction / kata sambung", "kata penghubung seperti and, but, or"],
      ["paired conjunction", "kata sambung berpasangan: both-and, either-or, neither-nor, not only-but also"],
      ["gerund", "kata kerja bentuk -ing yang berfungsi seperti kata benda (swimming = kegiatan berenang)"],
      ["infinitive", "bentuk to + V1, misalnya to swim"],
      ["clause / klausa", "kelompok kata yang punya subjek + kata kerja sendiri, misalnya she swims"]
    ],
    ciri: [
      "**A, B, and ___** → ___ harus sama bentuk dengan A dan B",
      "**both A and B / either A or B / neither A nor B / not only A but also B** → pasangan tidak boleh tertukar",
      "**not only + in + V-ing ... but also + in + V-ing** → kata setelah tiap pasangan sejajar",
      "**more / less / -er ... than ___** dan **as ... as ___** → bagian setelah *than/as* sejajar dengan yang dibandingkan",
      "Bentuk bagian pertama = **cetakan**. Contoh: *to read, to write, and **to count***"
    ],
    contoh: [
      ["The new library is **large**, **bright**, and **comfortable**.", "Perpustakaan baru itu luas, terang, dan nyaman.", "Tiga adjective berderet. Tidak boleh *and it is comfortable* atau *comfortably*."],
      ["Every morning, Rina **cleans** the house, **cooks** breakfast, and **feeds** the cat.", "Setiap pagi, Rina membersihkan rumah, memasak sarapan, dan memberi makan kucing.", "Tiga kata kerja present untuk subjek *Rina*: *cleans, cooks, feeds*, semuanya ber-s."],
      ["He likes **to read** novels but not **to write** them.", "Dia suka membaca novel, tapi tidak suka menulisnya.", "Cetakannya *to + V1*, jadi bagian setelah *but* juga *to write*."],
      ["You can pay **either in cash or by credit card**.", "Kamu bisa membayar tunai atau dengan kartu kredit.", "Setelah *either*: frasa preposisi (*in cash*). Setelah *or*: frasa preposisi juga (*by credit card*). Sejajar."],
      ["The movie was **not only long but also boring**.", "Film itu bukan hanya panjang, tetapi juga membosankan.", "*long* dan *boring* sama-sama adjective. Pasangan *not only ... but also* sudah benar."],
      ["**Riding** a bicycle is cheaper than **driving** a car.", "Naik sepeda lebih murah daripada menyetir mobil.", "Perbandingan: *riding* (-ing) dan *driving* (-ing) sejajar di kedua sisi *than*."]
    ],
    langkah: [
      "**Cari kata sambungnya dulu**: *and, but, or*, pasangan (*both, either, neither, not only*), atau *than / as*.",
      "**Tentukan cetakan**: lihat bentuk bagian yang sudah ada (noun? adjective? -ing? to V1? klausa?).",
      "**Pilih opsi yang bentuknya sama** dengan cetakan. Coret opsi yang tiba-tiba menambah subjek + kata kerja (misalnya *it is ...*), kecuali bagian lain memang klausa.",
      "**Untuk kata sambung berpasangan**, cek pasangannya lebih dulu. Kalau pasangannya salah (*both ... or*), langsung coret.",
      "**Untuk perbandingan**, lihat apa yang ada sebelum *than / as*, lalu samakan bentuk bagian sesudahnya.",
      "Cara cepat: baca *A, B, and C* dengan cepat di dalam hati. Bagian yang 'iramanya' berbeda biasanya yang salah."
    ],
    jebakan: [
      ["Bagian terakhir berubah jadi kalimat", "*The phone is fast, cheap, and **it is easy to use**.* Salah. Benar: *fast, cheap, and **easy to use***."],
      ["Pasangan tertukar", "*both ... or*, *neither ... or*, *either ... nor*, *not only ... and also* semuanya salah. Ingat: **both-and, either-or, neither-nor, not only-but also**."],
      ["Adjective dan adverb tercampur", "*He was quick, quiet, and **carefully**.* Salah, karena dua bagian awal adjective. Benar: *quick, quiet, and **careful***."],
      ["Posisi pasangan tidak sejajar", "*She not only plays the piano but also the guitar.* Setelah *not only* ada kata kerja, setelah *but also* ada kata benda. Benar: *She plays **not only the piano but also the guitar**.*"],
      ["Perbandingan tidak sejajar", "*Swimming is more fun than **to run**.* Salah. Benar: *Swimming is more fun than **running***."]
    ],
    soal: [
      {
        q: "My grandmother enjoys gardening, sewing, and ___ with her grandchildren.",
        o: ["to play", "plays", "playing", "she plays"],
        a: 2,
        steps: [
          "Cari kata sambung: ada daftar *gardening, sewing, and ___*.",
          "Tentukan cetakan: *gardening* dan *sewing* sama-sama bentuk **-ing**.",
          "Coret A (*to play*), B (*plays*), dan D (*she plays*) karena bentuknya berbeda dari cetakan.",
          "Jawaban: **C. playing**."
        ]
      },
      {
        q: "The new phone is neither cheap ___.",
        o: ["or light", "nor light", "and light", "nor it is light"],
        a: 1,
        steps: [
          "Ada **neither**. Pasangannya wajib **nor**.",
          "Coret A (*or*) dan C (*and*) karena pasangannya salah.",
          "Bandingkan B dan D: setelah *neither* ada adjective *cheap*, jadi setelah *nor* juga harus adjective saja. D menambah *it is*, jadi tidak sejajar.",
          "Jawaban: **B. nor light**."
        ]
      },
      {
        q: "Learning a language through movies is often more enjoyable than ___ it from a textbook.",
        o: ["to study", "studying", "you study", "studied"],
        a: 1,
        steps: [
          "Ada perbandingan *more enjoyable than*. Bagian sebelum *than* diawali **Learning** (-ing).",
          "Bagian setelah *than* harus sejajar, jadi kita cari bentuk **-ing**.",
          "A (*to study*) dan C (*you study*) beda bentuk. D (*studied*) bentuk V2/V3 yang juga tidak sejajar.",
          "Jawaban: **B. studying**."
        ]
      }
    ]
  },

  S8: {
    lg: [27, 28, 29],
    pelan: [
      "Skill ini tentang **membandingkan**. Kata sifat (adjective) punya tiga tingkat: **biasa** (*tall* = tinggi), **comparative** atau tingkat 'lebih' (*taller than* = lebih tinggi daripada), dan **superlative** atau tingkat 'paling' (*the tallest* = paling tinggi).",
      "**Longman Skill 27: cara membentuknya.** Kata sifat **pendek** (satu suku kata seperti *tall, big, fast*, atau dua suku kata berakhiran -y seperti *happy, easy*) mendapat **-er** dan **-est**: *taller, the tallest; happier, the happiest*. Kata sifat **panjang** (dua suku kata atau lebih, seperti *careful, beautiful, expensive*) memakai **more** dan **the most**: *more beautiful, the most beautiful*. Suku kata = potongan bunyi, misalnya *beau-ti-ful* punya tiga.",
      "Jangan pernah memakai dua penanda sekaligus: *more taller* atau *the most biggest* **salah**. Ada juga kata yang bentuknya tidak beraturan (irregular), wajib dihafal: ***good – better – best***, ***bad – worse – worst***, ***far – farther/further – farthest/furthest***, ***many/much – more – most***, ***little – less – least***.",
      "**Longman Skill 28: cara memakainya.** **Comparative** dipakai untuk **dua** hal dan hampir selalu ditemani **than**: *Budi is taller **than** Andi.* **Superlative** dipakai untuk **tiga atau lebih** dan selalu ditemani **the**, sering diikuti *of all, in the world, in the class, that I have ever ...*: *Budi is **the** tallest **in** the class.*",
      "Ada juga pola **as ... as** untuk 'sama ...-nya': *Ani is **as tall as** her mother.* Di tengahnya dipakai kata sifat **biasa**, bukan -er. Untuk 'kurang ... daripada' dipakai *less ... than*: *less expensive than*.",
      "**Longman Skill 29: pola 'semakin ..., semakin ...'.** Bentuknya ***The + comparative ..., the + comparative ...***: ***The more** you practice, **the better** you become.* Kedua bagian harus diawali *the*, dan masing-masing punya subjek + kata kerja.",
      "Satu pola lagi yang sering keluar: kalau membandingkan satu anggota dengan **kelompoknya sendiri**, pakai **any other**: *Tokyo is bigger than **any other** city in Japan* (Tokyo sendiri kota di Jepang). Di TOEFL, kunci skill ini adalah **pasangan**: *-er/more* ↔ *than*, *as* ↔ *as*, *the* ↔ *-est/most*."
    ],
    istilah: [
      ["adjective", "kata sifat, misalnya tall, cheap, beautiful"],
      ["comparative", "bentuk 'lebih ... daripada': -er than / more ... than"],
      ["superlative", "bentuk 'paling': the -est / the most ..."],
      ["syllable / suku kata", "potongan bunyi dalam kata: hap-py = 2, ex-pen-sive = 3"],
      ["irregular", "bentuk tidak beraturan yang harus dihafal, misalnya good-better-best"]
    ],
    ciri: [
      "**-er / more + adjective + than** → membandingkan dua hal",
      "**the + -est / the most + adjective (+ of all / in the ... / ever)** → paling, dari tiga atau lebih",
      "**as + adjective biasa + as** → sama ...-nya (tanpa -er)",
      "**The + comparative + S + V, the + comparative + S + V** → semakin ..., semakin ...",
      "**than any other + kata benda tunggal** → membandingkan dengan kelompoknya sendiri"
    ],
    contoh: [
      ["This box is **heavier than** that one.", "Kotak ini lebih berat daripada kotak itu.", "*heavy* berakhiran -y, jadi *heavier*. Dua benda → comparative + *than*."],
      ["Mathematics is **more difficult than** English for me.", "Bagiku, matematika lebih sulit daripada bahasa Inggris.", "*difficult* kata panjang (dif-fi-cult), jadi pakai *more*, bukan *difficulter*."],
      ["Mount Everest is **the highest** mountain **in** the world.", "Gunung Everest adalah gunung tertinggi di dunia.", "Dibandingkan dengan semua gunung → superlative *the highest*, ditemani *in the world*."],
      ["My new laptop is **as fast as** my old one.", "Laptop baruku sama cepatnya dengan laptop lamaku.", "Pola *as ... as* memakai kata sifat biasa *fast*, bukan *faster*."],
      ["**The longer** you wait, **the harder** it becomes.", "Semakin lama kamu menunggu, semakin sulit jadinya.", "Pola semakin-semakin: dua bagian diawali *the + comparative*, lalu subjek + kata kerja."],
      ["Her cooking is **better than** mine.", "Masakannya lebih enak daripada masakanku.", "*good* tidak beraturan: *better*, bukan *gooder* atau *more good*."]
    ],
    langkah: [
      "**Cari kata kunci** di sekitar kosong: *than*, *as*, *the*, *of all / in the ... / ever*.",
      "**Tentukan jenisnya**: ada *than* → comparative. Ada *the* + kelompok (3+) → superlative. Ada *as* di belakang → pola *as ... as*.",
      "**Tentukan pendek atau panjang**: pendek → -er/-est, panjang → more/most. Coret opsi yang memakai dua penanda.",
      "**Cek kata irregular**: good, bad, far, many, much, little.",
      "**Kalau kalimat diawali The + comparative**, bagian kedua juga harus *the + comparative + subjek + kata kerja*.",
      "**Kalau membandingkan dengan kelompok sendiri**, pastikan ada *other*."
    ],
    jebakan: [
      ["Penanda dobel", "*more taller*, *the most biggest*, *more better* semuanya salah. Pilih satu saja: *taller*, *the biggest*, *better*."],
      ["Pasangan salah", "*taller as*, *as tall than*, *the tallest than* salah. Pasangan yang benar: *-er than*, *as ... as*, *the -est (of/in)*."],
      ["Comparative untuk tiga atau lebih", "*She is the smarter student in the class.* Satu kelas berisi banyak siswa, jadi harus superlative: *the smartest*."],
      ["Semakin-semakin tanpa 'the'", "*The more you read, more you learn* salah. Benar: *The more you read, **the more** you learn*."],
      ["Lupa 'other'", "*Jakarta is bigger than any city in Indonesia* tidak logis, karena Jakarta juga kota di Indonesia. Benar: *any **other** city*."]
    ],
    soal: [
      {
        q: "Of the three bridges in the city, the newest one is ___.",
        o: ["the longer", "longest than", "the longest", "more long"],
        a: 2,
        steps: [
          "Kata kunci: *Of the three bridges*. Ada **tiga** jembatan, jadi kita butuh **superlative**.",
          "A (*the longer*) adalah comparative, hanya untuk dua benda. D (*more long*) salah karena *long* kata pendek dan tidak ada *than*.",
          "B (*longest than*) mencampur superlative dengan *than*.",
          "Jawaban: **C. the longest**."
        ]
      },
      {
        q: "The earlier you leave the house, ___ at the office.",
        o: ["the sooner you will arrive", "sooner you will arrive", "you will arrive sooner", "the soonest you will arrive"],
        a: 0,
        steps: [
          "Kalimat diawali **The earlier**, yaitu *the + comparative*. Ini pola semakin-semakin.",
          "Bagian kedua juga harus *the + comparative + subjek + kata kerja*.",
          "B tidak punya *the*. C urutannya normal tanpa *the*. D memakai superlative *soonest*.",
          "Jawaban: **A. the sooner you will arrive**."
        ]
      },
      {
        q: "This year's rice harvest was not as ___ last year's.",
        o: ["good than", "better as", "good as", "best as"],
        a: 2,
        steps: [
          "Ada **as** sebelum kosong. Pasangannya harus **as** juga.",
          "Coret A (*good than*) karena *as* tidak berpasangan dengan *than*.",
          "Di dalam pola *as ... as* dipakai kata sifat **biasa**, jadi coret B (*better*) dan D (*best*).",
          "Jawaban: **C. good as** → *not as good as last year's*."
        ]
      }
    ]
  },

  S9: {
    lg: [37, 38],
    pelan: [
      "Kalimat bisa **aktif** atau **pasif**. Pada kalimat **aktif**, subjek **melakukan** sesuatu: *The cat **ate** the fish* (kucing memakan ikan). Pada kalimat **pasif**, subjek **dikenai** perbuatan: *The fish **was eaten** by the cat* (ikan dimakan oleh kucing). Dalam bahasa Indonesia, ini mirip bedanya awalan **me-** dan **di-**.",
      "Rumus pasif hanya satu: ***be* + V3**. V3 (past participle) adalah bentuk ketiga kata kerja: *eat – ate – **eaten***, *write – wrote – **written***, *build – built – **built***. Kata kerja beraturan cukup ditambah -ed: *clean – cleaned – **cleaned***.",
      "Bagian *be* berubah mengikuti **waktu**: sekarang → ***is/am/are* + V3**; lampau → ***was/were* + V3**; sudah → ***has/have been* + V3**; akan → ***will be* + V3**; setelah modal → ***can/must/should be* + V3**; sedang → ***is/was being* + V3**. Bagian V3 **tidak pernah berubah**.",
      "**Longman Skill 37: bentuk pasif harus lengkap.** Dua bagiannya (*be* dan V3) wajib ada dan benar. Kalau salah satu hilang atau rusak, kalimatnya salah: *was **sign*** (harusnya *signed*), *is **signing*** (itu aktif), atau *been signed* tanpa *has/have*.",
      "**Longman Skill 38: makna aktif atau pasif.** Tanyakan pada subjek: 'kamu **melakukan** atau **dikenai**?' *The letter ___ yesterday.* Surat tidak bisa menulis; surat **ditulis** → *was written*. Kata *by* (oleh) sering menjadi tanda pasif, tetapi tidak selalu muncul: *Rice **is grown** in Java* juga pasif.",
      "Penting: kata kerja yang **tidak punya objek** (intransitive) **tidak bisa** dipasifkan. Contohnya *happen, occur, arrive, exist, die, appear, sleep*. *The accident **was happened*** salah; yang benar *The accident **happened***.",
      "Di TOEFL, jebakan pasif paling sering adalah **subjek benda mati yang diberi kata kerja aktif**, misalnya *The bridge built in 1990* sebagai kalimat lengkap. Selalu cek: apakah subjek ini mungkin melakukan perbuatan itu sendiri?"
    ],
    istilah: [
      ["active voice / aktif", "subjek melakukan perbuatan (me-)"],
      ["passive voice / pasif", "subjek dikenai perbuatan (di-)"],
      ["past participle / V3", "bentuk ketiga kata kerja: written, built, cleaned"],
      ["be", "is, am, are, was, were, be, been, being; bagian pertama rumus pasif"],
      ["agent / pelaku", "pihak yang melakukan, biasanya ditandai by: by the police"],
      ["intransitive verb", "kata kerja tanpa objek (happen, arrive, exist); tidak bisa dipasifkan"]
    ],
    ciri: [
      "**Subjek yang dikenai + be + V3 (+ by ...)** → pasif",
      "**is/are/was/were + V3**, **has/have/had been + V3**, **will be + V3**",
      "**modal (can, must, should ...) + be + V3**",
      "**is/are/was/were being + V3** → sedang dikenai",
      "Setelah kosong **tidak ada objek** tetapi ada **by + pelaku** → hampir pasti pasif"
    ],
    contoh: [
      ["English **is spoken** in many countries.", "Bahasa Inggris digunakan di banyak negara.", "Bahasa tidak bisa berbicara; bahasa **dipakai bicara** → *is spoken* (is + V3)."],
      ["The thief **was caught** by the police last night.", "Pencuri itu ditangkap polisi tadi malam.", "*last night* → lampau → *was*. Ada *by the police* sebagai pelaku."],
      ["The new hospital **has been opened** to the public.", "Rumah sakit baru itu sudah dibuka untuk umum.", "Sudah → *has been* + V3. Bukan *has opened* (rumah sakit membuka?)."],
      ["The documents **must be signed** before Friday.", "Dokumen-dokumen itu harus ditandatangani sebelum hari Jumat.", "Setelah modal *must* → *be* + V3."],
      ["The road **was being repaired** when we drove past.", "Jalan itu sedang diperbaiki ketika kami lewat.", "Sedang dikenai di masa lalu → *was being* + V3."],
      ["The earthquake **happened** at midnight.", "Gempa itu terjadi tengah malam.", "*happen* tidak punya objek, jadi tidak bisa dipasifkan. *was happened* salah."]
    ],
    langkah: [
      "**Cari subjek**, lalu tanya: subjek ini **melakukan** atau **dikenai**?",
      "**Lihat setelah kosong**: ada objek langsung → biasanya aktif. Tidak ada objek tetapi ada *by* → pasif.",
      "**Cek rumus lengkap *be* + V3**, dan pastikan *be* cocok dengan waktu (*last year* → *was/were*) dan jumlah subjek (tunggal *is/was*, jamak *are/were*).",
      "**Lihat kata sebelum kosong**: modal → *be* + V3; *has/have* → *been* + V3.",
      "**Coret** opsi V-ing tanpa *be*, V1 setelah *be*, dan *been* tanpa *has/have*."
    ],
    jebakan: [
      ["Kata kerja aktif untuk benda mati", "*The bridge ___ in 1990.* Opsi *built* terlihat benar, tapi jembatan tidak bisa membangun. Benar: *was built*."],
      ["Bentuk pasif rusak", "*was build*, *are influence*, *has be done* semuanya salah. V3 wajib: *was built*, *are influenced*, *has been done*."],
      ["being dan been tertukar", "*has being repaired* salah → *has been repaired*. *is been repaired* salah → *is being repaired*. Ingat: **has/have + been**, **is/was + being**."],
      ["Kata kerja intransitive dipasifkan", "*The meeting was occurred yesterday* salah. *occur* tidak punya objek: *The meeting occurred yesterday*."],
      ["Mengira pasif harus ada 'by'", "*Coffee is grown in Lampung* tetap pasif walau tanpa *by*. Jangan memilih bentuk aktif hanya karena tidak ada *by*."]
    ],
    soal: [
      {
        q: "Thousands of new books ___ every year in Indonesia.",
        o: ["publish", "are published", "are publishing", "published"],
        a: 1,
        steps: [
          "Subjek: *Thousands of new books*. Buku **dikenai** (diterbitkan), bukan menerbitkan.",
          "Coret A (*publish*) dan C (*are publishing*) karena aktif. Lagi pula setelah kosong tidak ada objek.",
          "D (*published*) tanpa *be* membuat kalimat terbaca 'buku-buku menerbitkan', atau tidak punya kata kerja utama.",
          "*every year* → kebiasaan sekarang → *are* + V3. Jawaban: **B. are published**."
        ]
      },
      {
        q: "The final results of the election ___ until next week.",
        o: ["will not announce", "will not be announced", "will not be announcing", "will not been announced"],
        a: 1,
        steps: [
          "Subjek: *The final results*. Hasil tidak bisa mengumumkan; hasil **diumumkan** → pasif.",
          "Coret A dan C karena aktif.",
          "Setelah modal *will (not)* harus *be*, bukan *been*. Coret D.",
          "Rumus *will + be + V3*. Jawaban: **B. will not be announced**."
        ]
      },
      {
        q: "Since the 1990s, the old temple ___ several times to protect it from damage.",
        o: ["has restored", "has been restoring", "has been restored", "has being restored"],
        a: 2,
        steps: [
          "*Since the 1990s* → bentuk *has/have* (sudah, sejak dulu sampai sekarang).",
          "Candi **dikenai** perbaikan, bukan memperbaiki. Coret A dan B karena aktif.",
          "Setelah *has* yang benar adalah *been*, bukan *being*. Coret D.",
          "Rumus *has been + V3*. Jawaban: **C. has been restored**."
        ]
      }
    ]
  },

  S10: {
    lg: [30, 31, 32],
    pelan: [
      "Satu kata kerja punya beberapa bentuk. Ambil contoh *write*: **V1** = *write* (bentuk dasar), **V-s** = *writes*, **V2** = *wrote* (lampau), **V3** = *written* (bentuk ketiga), **V-ing** = *writing*, dan **to + V1** = *to write*. Bentuk mana yang dipakai ditentukan oleh **kata tepat di depannya**. Ini seperti pasangan tetap yang harus dihafal.",
      "**Longman Skill 30: setelah *have / has / had* → V3.** Kalau *have* dipakai sebagai kata kerja bantu (artinya 'sudah'), kata kerja berikutnya wajib V3: *She **has finished** her homework.* Bukan *has finish*, *has finishing*, atau *has went*. (Hati-hati: *have breakfast* = makan pagi, di situ *have* adalah kata kerja biasa.)",
      "**Longman Skill 31: setelah *be* → V-ing atau V3.** *Be* artinya *am, is, are, was, were, be, been, being*. Kalau subjek **sedang melakukan** → **V-ing** (*The kids **are playing***). Kalau subjek **dikenai** → **V3** (*The window **was broken***). Setelah *be* **tidak boleh** V1: *She is go* salah.",
      "**Longman Skill 32: setelah modal → V1 polos.** Modal adalah *can, could, will, would, shall, should, may, might, must*. Setelahnya selalu **V1 tanpa to, tanpa -s, tanpa -ing**: *He **can swim**.* Bukan *can to swim*, *can swims*, atau *can swimming*. Aturan yang sama berlaku setelah *do / does / did*: *Did you **see** it?*",
      "**Kausatif** artinya **menyuruh atau membuat orang lain melakukan sesuatu**. Polanya: ***make* + orang + V1** (memaksa), ***let* + orang + V1** (membiarkan/mengizinkan), ***have* + orang + V1** (meminta, biasanya jasa), dan ***get* + orang + to V1** (membujuk). Contoh: *My mother **made me wash** the dishes. She **got me to help** her.*",
      "Kalau objek setelah *have/get* adalah **benda yang dikenai** perbuatan, pakai **V3**: *I **had my hair cut*** (rambutku dipotong orang lain), *She **got her phone repaired***. Jadi tanyakan: objeknya **melakukan** (→ V1 / to V1) atau **dikenai** (→ V3)?",
      "Bonus yang juga sering keluar: setelah *suggest, recommend, insist, demand, require* + **that**, kata kerjanya **V1 polos** walau subjeknya tunggal: *The doctor suggested that he **rest**.* Ringkasnya, kunci skill ini: **lihat satu kata sebelum titik-titik**, karena kata itulah yang menentukan bentuk kata kerja."
    ],
    istilah: [
      ["base form / V1", "bentuk dasar kata kerja tanpa tambahan: go, write, eat"],
      ["past participle / V3", "bentuk ketiga: gone, written, eaten"],
      ["present participle / V-ing", "bentuk -ing: going, writing, eating"],
      ["modal", "can, could, will, would, shall, should, may, might, must"],
      ["kausatif / causative", "pola menyuruh atau membuat orang lain melakukan sesuatu: make, let, have, get"],
      ["subjunctive", "V1 polos setelah suggest/recommend/insist/demand that, walau subjeknya tunggal"]
    ],
    ciri: [
      "**have / has / had + V3** → *has written, had gone*",
      "**be + V-ing** (sedang melakukan) atau **be + V3** (dikenai)",
      "**modal / do / does / did + V1** → *must go, did see*",
      "**make / let / have + orang + V1** dan **get + orang + to V1**",
      "**have / get + benda + V3** → *had the car washed*",
      "**suggest / recommend / insist / demand that + subjek + V1** → *that she go*"
    ],
    contoh: [
      ["We **have lived** in Bandung for ten years.", "Kami sudah tinggal di Bandung selama sepuluh tahun.", "*have* + V3 (*lived*)."],
      ["The children **are playing** in the garden.", "Anak-anak sedang bermain di kebun.", "*are* + V-ing, karena anak-anak sedang **melakukan**."],
      ["You **must wear** a helmet when you ride a motorcycle.", "Kamu harus memakai helm saat naik motor.", "Modal *must* + V1 polos (*wear*), bukan *must to wear* atau *must wearing*."],
      ["My mother **made me wash** the dishes.", "Ibuku menyuruhku mencuci piring.", "Kausatif *make* + orang (*me*) + V1 (*wash*), tanpa *to*."],
      ["I **had my car repaired** at the garage near my house.", "Aku memperbaiki mobilku di bengkel dekat rumah (diperbaiki oleh montir).", "Mobil **dikenai** perbaikan, jadi *have* + benda + V3 (*repaired*)."],
      ["The doctor **suggested that** he **rest** for a week.", "Dokter menyarankan agar dia beristirahat selama seminggu.", "Setelah *suggested that*, kata kerjanya V1 polos *rest*, bukan *rests*."]
    ],
    langkah: [
      "**Lihat kata tepat sebelum kosong.** Itu petunjuk utamanya.",
      "**Modal / do / does / did** → V1 polos. **have / has / had** → V3. **be** → V-ing atau V3.",
      "**Kalau sebelumnya be**, tanya: subjek melakukan (ada objek) → V-ing; subjek dikenai → V3.",
      "**Kalau pola kausatif**, lihat objeknya: orang yang melakukan → V1 (*make/let/have*) atau to V1 (*get*); benda yang dikenai → V3.",
      "**Coret opsi dengan penanda dobel**, seperti *can to go*, *has went*, *is go*, *should goes*."
    ],
    jebakan: [
      ["'to' setelah modal", "*You should **to study** harder* salah. Benar: *You should **study** harder*."],
      ["V2 setelah have", "*She has **went** home* dan *He has **wrote** a letter* salah. Benar: *has **gone***, *has **written***."],
      ["-s setelah modal", "*She can **speaks** French* salah. Setelah modal selalu V1 polos: *She can **speak** French*."],
      ["'to' pada make/let, lupa 'to' pada get", "*They let me **to go*** salah → *let me **go***. Sebaliknya *I got him **fix** it* salah → *got him **to fix** it*."],
      ["V1 untuk benda yang dikenai", "*I had my phone **fix*** salah. Ponsel dikenai perbaikan: *I had my phone **fixed***."]
    ],
    soal: [
      {
        q: "The students have ___ their final project to the teacher.",
        o: ["submit", "submitted", "submitting", "to submit"],
        a: 1,
        steps: [
          "Lihat kata sebelum kosong: **have** (artinya 'sudah').",
          "Aturannya: *have* + **V3**.",
          "A (V1), C (V-ing), dan D (to V1) tidak bisa langsung setelah *have* bantu.",
          "Jawaban: **B. submitted**."
        ]
      },
      {
        q: "My parents let my little brother ___ up late on Saturday nights.",
        o: ["stay", "to stay", "stayed", "staying"],
        a: 0,
        steps: [
          "Ada kausatif **let** + orang (*my little brother*).",
          "Adik **melakukan** perbuatan (begadang), jadi polanya *let* + orang + **V1 tanpa to**.",
          "Coret B (*to stay*), C (*stayed*), dan D (*staying*).",
          "Jawaban: **A. stay**."
        ]
      },
      {
        q: "Before the trip, Andi got his old camera ___ by a technician.",
        o: ["check", "to check", "checking", "checked"],
        a: 3,
        steps: [
          "Ada kausatif **got** + objek *his old camera*.",
          "Kamera adalah **benda yang dikenai** (diperiksa), dan ada *by a technician* sebagai pelaku.",
          "Jadi polanya *get* + benda + **V3**. *to check* hanya dipakai kalau objeknya orang yang melakukan (*got a technician to check it*).",
          "Jawaban: **D. checked**."
        ]
      }
    ]
  }
});
