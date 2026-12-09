// Materi lengkap skill TOEFL L1–L10 (skema: lihat data/materi-s1.js).
window.TOEFL = window.TOEFL || {};
TOEFL.materi = Object.assign(TOEFL.materi || {}, {
  L1: {
    lg: [1, 2],
    pelan: [
      "Listening TOEFL ITP punya tiga bagian. **Part A** berisi percakapan sangat pendek: biasanya hanya **dua kalimat**, satu dari orang pertama dan satu dari orang kedua. Setelah itu narator bertanya, dan kamu memilih satu dari empat jawaban di kertas. Skill ini adalah fondasi untuk semua soal Part A.",
      "Aturan emas pertama: **dengarkan baik-baik orang KEDUA**. Orang pertama biasanya hanya membuka topik (bertanya atau bercerita). Jawaban soal hampir selalu tersimpan di ucapan orang kedua. Contoh: W: *Did you buy the tickets?* M: *They were sold out.* Pertanyaannya hampir pasti tentang apa yang dikatakan si pria: tiketnya habis.",
      "Aturan emas kedua: jawaban yang benar biasanya **restatement**, artinya isi ucapan itu **diucapkan ulang dengan kata lain**. Kalau pria bilang *They were sold out*, jawaban benar mungkin berbunyi *No tickets were available* (tidak ada tiket tersisa). Kata-katanya berbeda, maknanya sama.",
      "Karena itu, kamu perlu terbiasa dengan **sinonim**, yaitu kata berbeda yang artinya sama atau mirip. *Purchase* = *buy*, *begin* = *start*, *finish* = *complete*, *ill* = *sick*. Pembuat soal suka mengganti kata dari audio dengan sinonimnya di jawaban yang benar.",
      "Sebaliknya, pilihan yang memakai **kata yang persis sama** dengan audio justru patut dicurigai. Telingamu mendengar kata itu, lalu matamu melihat kata yang sama di pilihan, dan kamu merasa 'ini dia!'. Itulah jebakannya: kata sama, tapi maknanya sudah dibelokkan.",
      "Kebiasaan penting sebelum audio diputar: **lirik dulu keempat pilihan jawaban**. Dari pilihan itu kamu bisa menebak topiknya (tiket? ujian? apartemen?) dan siapa yang dibicarakan (*He...* atau *She...*). Jadi saat audio mulai, telingamu sudah siap mencari hal yang tepat."
    ],
    istilah: [
      ["Part A", "bagian pertama Listening: 30 percakapan pendek (2 kalimat), masing-masing satu soal"],
      ["restatement", "pengulangan makna dengan kata-kata lain; jawaban benar biasanya berbentuk ini"],
      ["sinonim / synonym", "kata berbeda yang artinya sama, misalnya *start* dan *begin*"],
      ["speaker / pembicara", "orang yang berbicara di audio: M = man (pria), W = woman (wanita)"],
      ["distractor", "pilihan jawaban pengecoh yang sengaja dibuat terlihat benar"]
    ],
    ciri: [
      "Pertanyaan **What does the man/woman mean?** → jawabannya ada di ucapan orang **kedua**, diulang dengan kata lain.",
      "Pertanyaan **What does the man/woman say about...?** → cari inti ucapan orang kedua, lalu cari sinonimnya di pilihan.",
      "Pilihan berisi **kata yang persis sama** dengan audio → hati-hati, sering pengecoh.",
      "Pilihan yang **maknanya sama** tapi **kata-katanya berbeda** → kandidat kuat jawaban benar.",
      "Pasangan sinonim yang sering muncul: *buy = purchase*, *start = begin*, *finish = complete*, *quick = fast*, *sick = ill*, *job = work*, *large = big*."
    ],
    contoh: [
      ["W: Have you seen my umbrella? M: I put it in the closet.", "W: Kamu lihat payungku? M: Aku taruh di lemari.", "Fokus ke pria (orang kedua). Restatement yang benar: *The umbrella is in the closet* (payungnya ada di lemari)."],
      ["M: Is Professor Chen in her office? W: She left for the day.", "M: Apakah Profesor Chen ada di kantornya? W: Dia sudah pulang hari ini.", "*Left for the day* = sudah pergi dan tidak kembali hari ini. Jawaban benar: *The professor has gone home.* Bukan *She is leaving her office now.*"],
      ["W: How did your interview go? M: They offered me the position.", "W: Bagaimana wawancaramu? M: Mereka menawariku posisi itu.", "*Position* di sini = pekerjaan. Restatement: *He got the job.* Kata *position* diganti *job*."],
      ["M: Can you help me move the sofa? W: I'll be free after lunch.", "M: Bisa bantu aku memindahkan sofa? W: Aku senggang setelah makan siang.", "Wanita tidak bilang 'yes', tapi maknanya: *She can help him later in the day* (dia bisa membantu nanti)."],
      ["W: Is the library still open? M: It closed at six.", "W: Perpustakaannya masih buka? M: Sudah tutup jam enam.", "Restatement: *The library is not open now.* Pengecoh mungkin berbunyi *The library opens at six* (kata sama, makna dibalik)."]
    ],
    langkah: [
      "**Sebelum audio**: lirik cepat keempat pilihan. Tebak topiknya dan siapa subjeknya (*He* atau *She*).",
      "**Saat audio**: dengarkan kalimat pertama sekadar untuk tahu topik, lalu **pusatkan seluruh perhatian pada kalimat kedua**.",
      "**Tangkap inti maknanya** dalam bahasa Indonesia di kepalamu, misalnya 'oh, tiketnya habis'. Jangan menghafal kata per kata.",
      "**Cari pilihan yang maknanya sama** dengan inti itu, walaupun kata-katanya berbeda (sinonim).",
      "**Coret pilihan yang hanya mengulang kata** dari audio tapi maknanya melenceng.",
      "Kalau ragu, **pilih secepatnya lalu lanjut**. Jangan memikirkan soal lama-lama, karena audio soal berikutnya tidak menunggu."
    ],
    jebakan: [
      ["Kata yang persis sama", "M: *Did you enjoy the play?* W: *I left before the second act.* Pilihan *She acted in the second play* memakai kata *act* dan *play*, tapi maknanya salah. Maknanya: dia tidak menonton sampai selesai."],
      ["Fokus ke orang pertama", "Kalau kamu hanya ingat pertanyaan orang pertama, kamu akan memilih jawaban yang mengulang pertanyaan itu. Ingat: jawabannya di orang **kedua**."],
      ["Terjebak satu kata", "Menangkap satu kata (misalnya *money*) lalu memilih pilihan yang ada *money*. Padahal maknanya harus cocok dengan **seluruh** kalimat."],
      ["Subjek tertukar", "Pilihan menyebut *The man...* padahal yang dimaksud wanita, atau sebaliknya. Cek siapa yang melakukan apa."]
    ],
    soal: [
      {
        dlg: [["W", "Did you finish the report for Professor Lee?"], ["M", "I handed it in an hour ago."]],
        q: "What does the man mean?",
        o: ["He has already submitted the report.", "He needs another hour to finish it.", "He will hand the professor a note.", "He lost the report an hour ago."],
        a: 0,
        steps: [
          "Fokus ke orang kedua (pria): *I handed it in an hour ago* = aku sudah menyerahkannya sejam yang lalu.",
          "*Hand in* = menyerahkan (tugas). Sinonimnya *submit*.",
          "B memakai kata *hour* tapi maknanya 'butuh satu jam lagi', salah. C memakai *hand* tapi maknanya lain. D (hilang) tidak disebut sama sekali.",
          "Jawaban: **A. He has already submitted the report.** Ini restatement dengan sinonim *submitted*."
        ]
      },
      {
        dlg: [["M", "Is the new cafeteria any good?"], ["W", "The food is tasty, but the prices are a bit high."]],
        q: "What does the woman say about the cafeteria?",
        o: ["It is too far away from campus.", "The food is cheap but tastes bad.", "The meals are delicious but somewhat expensive.", "It is located high up in the building."],
        a: 2,
        steps: [
          "Fokus ke wanita: makanannya enak (*tasty*), tapi harganya agak mahal (*prices are a bit high*).",
          "Cari sinonim: *tasty* = *delicious*, *prices are high* = *expensive*, *a bit* = *somewhat*.",
          "B membalik makna (murah dan tidak enak). D memakai kata *high* secara harfiah (letaknya tinggi). A tidak disebut.",
          "Jawaban: **C. The meals are delicious but somewhat expensive.**"
        ]
      },
      {
        dlg: [["W", "I heard you're moving to a new apartment."], ["M", "Yes, the old one was too small for my family."]],
        q: "What does the man mean?",
        o: ["His family wants to stay in the old apartment.", "He needs a larger place to live.", "His new apartment is very small.", "He heard about the apartment from his family."],
        a: 1,
        steps: [
          "Fokus ke pria: apartemen lama terlalu kecil untuk keluarganya.",
          "Kalau yang lama terlalu kecil, berarti dia butuh tempat yang **lebih besar**. Itu restatement-nya.",
          "C memakai kata *small* tapi menempelkannya ke apartemen **baru**, salah. D memakai kata *heard* dan *family* dari audio, tapi maknanya lain. A tidak disebut.",
          "Jawaban: **B. He needs a larger place to live.**"
        ]
      }
    ]
  },
  L2: {
    lg: [3],
    pelan: [
      "Dalam bahasa Inggris banyak kata yang **bunyinya mirip** tapi artinya jauh berbeda. Misalnya *cold* (dingin/flu) dan *gold* (emas), *lot* (lahan parkir/banyak) dan *lock* (kunci), *ship* (kapal) dan *sheep* (domba).",
      "Pembuat soal TOEFL tahu bahwa telinga pemula mudah tertipu. Maka mereka sengaja menaruh pilihan jawaban yang berisi **kata berbunyi mirip** dengan kata di audio. Kamu mendengar *cold*, lalu melihat *gold* di pilihan, dan otakmu berkata 'ada yang mirip, pasti ini'. Padahal itu jebakan.",
      "Kuncinya: jangan memilih jawaban karena **bunyinya**, pilihlah karena **maknanya**. Tanyakan pada dirimu: 'Apakah pilihan ini masuk akal dengan situasi percakapan?' Kalau situasinya tentang orang sakit lalu pilihan berbicara tentang emas, jelas salah.",
      "Ada dua bentuk jebakan bunyi. **Pertama**, satu kata diganti kata lain yang bunyinya hampir sama (*grade* jadi *great*, *walk* jadi *work*). **Kedua**, beberapa kata digabung sehingga terdengar seperti kata lain (*a tall* terdengar mirip *atoll*, *ice cream* mirip *I scream*).",
      "Cara melatih telinga: kenali pasangan bunyi yang sering tertukar oleh orang Indonesia, misalnya **bunyi panjang dan pendek** (*sheep/ship*, *leave/live*), **p/f** (*pan/fan*), **b/v** (*best/vest*), **th/t/d** (*three/tree*, *they/day*), dan bunyi akhir yang sering hilang (*card/car*, *band/ban*).",
      "Ingat juga: jawaban yang benar biasanya memakai **sinonim**, bukan kata yang bunyinya sama (lihat L1). Jadi pilihan yang 'terdengar paling mirip' dengan audio justru yang paling patut dicurigai."
    ],
    istilah: [
      ["similar sounds", "bunyi mirip: dua kata yang terdengar hampir sama tapi artinya berbeda"],
      ["minimal pair", "pasangan kata yang hanya beda satu bunyi, misalnya *ship* dan *sheep*"],
      ["bunyi panjang / pendek", "*ee* di *sheep* diucapkan panjang, *i* di *ship* pendek; bedanya bisa mengubah arti"],
      ["konteks", "situasi percakapan secara keseluruhan; dipakai untuk mengecek apakah sebuah pilihan masuk akal"]
    ],
    ciri: [
      "Pilihan berisi kata yang **terdengar seperti** kata audio tapi **tidak cocok** dengan situasinya → hampir pasti salah.",
      "Pasangan yang sering muncul: *cold/gold, grade/great, walk/work, lot/lock, fair/fare, pack/back, rain/train, glass/grass*.",
      "Bunyi panjang vs pendek: *leave/live, feel/fill, seat/sit, sheep/ship, full/fool*.",
      "Konsonan yang sering tertukar: *p/f* (*pine/fine*), *b/v* (*berry/very*), *th/t* (*thought/taught*), *l/r* (*light/right*).",
      "Bunyi akhir yang hilang: *card/car, bend/ben, cold/coal, sent/send*. Dengarkan ujung kata dengan sabar."
    ],
    contoh: [
      ["M: Why weren't you in class? W: I had a terrible cold.", "M: Kenapa kamu tidak masuk kelas? W: Aku flu berat.", "*Cold* di sini = flu/pilek. Pengecoh: *She lost some gold* atau *The class was too cold*. Jawaban benar: *She was sick.*"],
      ["W: Where should I leave my bike? M: There's a rack by the back door.", "W: Di mana aku taruh sepedaku? M: Ada rak sepeda di dekat pintu belakang.", "Pengecoh bunyi: *rack* (rak) vs *rock* (batu), *back* (belakang) vs *pack* (tas). Jawaban benar: *She can park her bike near the rear entrance.*"],
      ["M: How was the math test? W: I got a great grade.", "M: Bagaimana ujian matematikanya? W: Aku dapat nilai bagus.", "*Grade* = nilai. Pengecoh: *She's grateful*, *She got a gray paper*. Jawaban benar: *She did very well on the test.*"],
      ["W: Did you take the train? M: No, the fare was too high.", "W: Kamu naik kereta? M: Tidak, ongkosnya terlalu mahal.", "*Fare* = ongkos perjalanan, bunyinya sama dengan *fair* (adil/pekan raya). Jawaban benar: *The ticket cost too much.*"],
      ["M: What did you do this weekend? W: I went for a long walk.", "M: Apa yang kamu lakukan akhir pekan ini? W: Aku jalan-jalan jauh.", "*Walk* (berjalan) mudah terdengar seperti *work* (bekerja). Pengecoh: *She worked all weekend.*"]
    ],
    langkah: [
      "**Sebelum audio**: lirik pilihan. Kalau ada beberapa pilihan yang memuat kata berbunyi mirip, waspadai: soal ini mungkin menguji bunyi.",
      "**Saat audio**: tangkap **situasinya** dulu (sakit? parkir? ujian?), bukan hanya satu kata.",
      "**Cek setiap pilihan dengan situasi**: apakah masuk akal? Pilihan yang aneh atau tidak nyambung dengan topik langsung dicoret.",
      "**Curigai kata yang 'terdengar' seperti audio** tapi artinya lain. Itu hampir selalu pengecoh.",
      "**Pilih pilihan yang memakai sinonim** dan cocok dengan makna keseluruhan."
    ],
    jebakan: [
      ["Satu kata mirip", "Audio: *I need to buy a new pair of jeans.* Pengecoh: *He wants to buy a pear.* *Pair* (sepasang) dan *pear* (buah pir) bunyinya sama persis."],
      ["Gabungan kata", "Audio: *It's a nice house.* Bisa terdengar seperti *It's an ice house.* Pakai konteks: orang memuji rumah, bukan membicarakan rumah es."],
      ["Bunyi panjang/pendek", "Audio: *Please take a seat.* Pengecoh: *Please take a sit.* atau *She wants to sit on the sheet.* Dengarkan panjangnya bunyi vokal dan konteksnya."],
      ["Kata yang terdengar + makna dibalik", "Audio: *The store was closed.* Pengecoh: *The clothes were in the store.* (*closed* mirip *clothes*). Bunyi mirip ditambah makna yang melenceng."]
    ],
    soal: [
      {
        dlg: [["W", "Do you want some coffee?"], ["M", "No, thanks. I have a bad cold."]],
        q: "What does the man mean?",
        o: ["He prefers his coffee cold.", "He was told the coffee was bad.", "He has already had some coffee.", "He is sick at the moment."],
        a: 3,
        steps: [
          "Fokus ke pria: *I have a bad cold* = aku sedang flu berat.",
          "A memakai kata *cold* tapi artinya 'dingin', pengecoh bunyi/makna. B memakai *told*, bunyinya mirip *cold*, plus kata *bad*.",
          "C tidak disebut di audio.",
          "Jawaban: **D. He is sick at the moment.** *Have a cold* = sedang sakit flu."
        ]
      },
      {
        dlg: [["M", "Where did you park the car?"], ["W", "In the lot behind the library."]],
        q: "What does the woman mean?",
        o: ["She left the car in a parking area behind the library.", "She parked the car in the city park.", "She bought a lot of books at the library.", "She lost her car keys at the library."],
        a: 0,
        steps: [
          "Fokus ke wanita: *in the lot* = di lahan parkir, *behind the library* = di belakang perpustakaan.",
          "B mengulang kata *park* tapi diartikan 'taman', salah tempat. C memakai *a lot* (banyak), arti lain dari *lot*.",
          "D memakai *lost*, bunyinya mirip *lot*. Ini pengecoh bunyi.",
          "Jawaban: **A. She left the car in a parking area behind the library.**"
        ]
      },
      {
        dlg: [["W", "You look happy today."], ["M", "I just found out I passed my driving test."]],
        q: "What does the man mean?",
        o: ["He drove past the testing center.", "He was successful on his driving exam.", "He found a test on the road.", "He's happy he doesn't have to drive."],
        a: 1,
        steps: [
          "Fokus ke pria: *I passed my driving test* = aku lulus ujian mengemudi.",
          "A memakai *past*, bunyinya sama persis dengan *passed*. Pengecoh bunyi: 'melewati' pusat ujian.",
          "C memakai *found* dan *test* secara harfiah. D bertentangan dengan maknanya.",
          "Jawaban: **B. He was successful on his driving exam.** *Pass* = *be successful*, *test* = *exam* (sinonim)."
        ]
      }
    ]
  },
  L3: {
    lg: [7, 8, 9, 10],
    pelan: [
      "Kalimat negatif (yang menyangkal) sering muncul di Part A dan mudah membuat bingung. Skill ini menggabungkan **empat jenis ungkapan negatif**. Kita bahas satu per satu dengan pelan.",
      "**1. Negatif biasa (Longman Skill 7).** Kata seperti *not, n't, no, never, nobody, nothing, none*. Jawaban benar sering berupa kalimat **positif** dengan makna sama. Contoh: *The room isn't clean* = *The room is **dirty***. *He didn't pass* = *He **failed***. Jadi siapkan 'lawan kata' di kepalamu.",
      "**2. Negatif ganda (Skill 8).** Dua kata negatif dalam satu kalimat saling menghapus dan menjadi **positif**. Kata negatif bisa berupa *not* atau awalan seperti *un-, in-, im-, dis-*. *It's **not unusual*** = cukup biasa. *She's **not unhappy*** = dia cukup senang. *Nobody **didn't** come* = semua datang. Cara gampang: hitung negatifnya, dua negatif = positif.",
      "**3. Hampir negatif (Skill 9).** Kata *hardly, barely, scarcely* (hampir tidak), *rarely, seldom* (jarang), dan *only* (hanya) membuat makna **hampir nol**. *I **hardly** slept* = aku nyaris tidak tidur. *There's **barely** any milk* = susunya hampir habis. Hati-hati: kalimatnya tidak memakai *not*, tapi maknanya sangat negatif.",
      "**4. Negatif + perbandingan (Skill 10).** Bentuk *not/never/nothing* + kata perbandingan (*-er, more, better, worse*) artinya **paling**. *I **couldn't be happier*** = aku sangat-sangat bahagia (tidak mungkin lebih bahagia lagi). *Nothing is **more important** than health* = kesehatan **paling** penting. *It **couldn't be worse*** = keadaannya sangat buruk.",
      "Tips mendengar: kata *n't* sering diucapkan sangat cepat dan lemah, misalnya *can* dan *can't* terdengar hampir sama. Jangan panik. Dengarkan **nada dan konteks** kalimat seluruhnya, lalu terjemahkan maknanya dengan kalimat positif di kepalamu."
    ],
    istilah: [
      ["negative expression", "ungkapan menyangkal: not, never, no, nobody, nothing"],
      ["double negative", "negatif ganda: dua bentuk negatif yang bersama-sama bermakna positif"],
      ["awalan negatif", "*un-, in-, im-, il-, dis-* di depan kata yang membalik maknanya (*likely* → *unlikely*)"],
      ["almost negative", "kata yang artinya 'hampir tidak': hardly, barely, scarcely, rarely, seldom, only"],
      ["comparative", "bentuk perbandingan: *better, worse, happier, more ...*"]
    ],
    ciri: [
      "**not / n't / never / no** + kata sifat → cari pilihan dengan **lawan kata** yang positif: *not expensive* = *cheap*.",
      "**not + un-/in-/dis-** → dua negatif = **positif lemah**: *not impossible* = mungkin saja; *not uncommon* = cukup umum.",
      "**hardly / barely / scarcely + any / ever** → hampir tidak sama sekali: *hardly ever* = hampir tidak pernah.",
      "**rarely / seldom** → jarang. **only + angka kecil** → sedikit sekali.",
      "**couldn't / can't / never + -er / more / better** → bermakna **paling** (superlatif): *couldn't be better* = sangat bagus.",
      "**No sooner ... than** → begitu satu hal terjadi, hal lain langsung terjadi."
    ],
    contoh: [
      ["M: How was the hotel? W: It wasn't very clean.", "M: Bagaimana hotelnya? W: Tidak terlalu bersih.", "Jawaban benar dengan lawan kata: *The hotel was rather dirty.* Pengecoh: *She cleaned the hotel.*"],
      ["W: Will the bus be late? M: It's not unlikely.", "W: Busnya akan terlambat? M: Bukan tidak mungkin.", "*Not* + *unlikely* = dua negatif = **mungkin**. Maknanya: ada kemungkinan bus terlambat."],
      ["M: Did you have time for breakfast? W: I barely had time to brush my teeth.", "M: Sempat sarapan? W: Menggosok gigi saja nyaris tidak sempat.", "*Barely* = hampir tidak. Maknanya: dia sangat terburu-buru dan **tidak** sarapan."],
      ["W: How do you like your new roommate? M: I couldn't ask for a better one.", "W: Bagaimana teman sekamarmu yang baru? M: Aku tidak bisa minta yang lebih baik lagi.", "Negatif + *better* = **paling baik**. Maknanya: teman sekamarnya sangat baik."],
      ["M: Does Jim ever cook? W: He seldom goes into the kitchen.", "M: Apakah Jim pernah memasak? W: Dia jarang masuk dapur.", "*Seldom* = jarang. Maknanya: Jim hampir tidak pernah memasak."],
      ["W: Was the movie good? M: I've never seen a worse one.", "W: Filmnya bagus? M: Aku belum pernah melihat yang lebih buruk.", "*Never* + *worse* = **paling buruk**. Pengecoh: *He has never seen the movie.*"]
    ],
    langkah: [
      "**Sebelum audio**: lirik pilihan. Kalau pilihannya saling berlawanan (bagus/buruk, sering/jarang), siap-siap mendengar ungkapan negatif.",
      "**Saat audio**: tandai di kepala setiap kata negatif yang kamu dengar: *not, n't, never, un-, hardly, barely, seldom*.",
      "**Hitung dan terjemahkan**: satu negatif = negatif; dua negatif = positif; *hardly/barely* = hampir tidak; negatif + perbandingan = paling.",
      "**Ubah menjadi kalimat positif sederhana** di kepala, misalnya 'oh, artinya filmnya jelek sekali'.",
      "**Pilih pilihan dengan makna itu**, biasanya memakai lawan kata atau sinonim, bukan kata negatif yang sama."
    ],
    jebakan: [
      ["Melewatkan kata negatif", "*He can't drive* terdengar seperti *He can drive*. Kalau kamu melewatkan *n't*, kamu akan memilih kebalikan dari jawaban yang benar. Perhatikan konteks."],
      ["Negatif ganda dibaca negatif", "*It's not impossible* sering dikira 'tidak mungkin'. Salah, artinya **mungkin saja**. Dua negatif saling menghapus."],
      ["Mengira 'hardly' = keras", "*Hard* = keras/sulit, tapi *hardly* = **hampir tidak**. *I hardly studied* = aku nyaris tidak belajar, bukan 'aku belajar keras'."],
      ["Negatif + perbandingan dibaca negatif", "*I couldn't be happier* sering dikira 'aku tidak bisa bahagia'. Padahal artinya **sangat bahagia**."]
    ],
    soal: [
      {
        dlg: [["W", "Is that restaurant usually crowded on weekends?"], ["M", "There's hardly ever an empty table."]],
        q: "What does the man mean?",
        o: ["The restaurant is usually busy on weekends.", "The restaurant never has any tables.", "The restaurant is rarely crowded.", "He has hardly eaten there."],
        a: 0,
        steps: [
          "Fokus ke pria: *hardly ever an empty table* = hampir tidak pernah ada meja kosong.",
          "Kalau meja kosong hampir tidak pernah ada, berarti restorannya **hampir selalu penuh**.",
          "B terlalu ekstrem (tidak punya meja sama sekali). C membalik makna. D memakai kata *hardly* tapi maknanya tentang dia makan.",
          "Jawaban: **A. The restaurant is usually busy on weekends.**"
        ]
      },
      {
        dlg: [["M", "How are things going at your new job?"], ["W", "They couldn't be going any better."]],
        q: "What does the woman mean?",
        o: ["She is looking for a better job.", "Her job is going extremely well.", "Things are getting worse at work.", "She can't go to work today."],
        a: 1,
        steps: [
          "Fokus ke wanita: *couldn't be going any better* = tidak mungkin berjalan lebih baik lagi.",
          "Pola **negatif + perbandingan** (*couldn't + better*) = **paling baik**.",
          "A dan C mengartikan *couldn't* secara negatif. D hanya memakai kata *can't* dan *go*.",
          "Jawaban: **B. Her job is going extremely well.**"
        ]
      },
      {
        dlg: [["W", "Do you think it'll rain during the picnic tomorrow?"], ["M", "Well, it's not unlikely."]],
        q: "What does the man mean?",
        o: ["Rain is completely impossible.", "He doesn't like picnics in the rain.", "There's a chance that it will rain.", "The picnic will probably be canceled."],
        a: 2,
        steps: [
          "Fokus ke pria: *not unlikely*. Ada dua negatif: *not* dan awalan *un-*.",
          "Dua negatif = positif → *likely* (mungkin). Maknanya: hujan **bisa saja** turun.",
          "A membalik makna. B dan D tidak disebut di audio (pikniknya dibatalkan terlalu jauh disimpulkan).",
          "Jawaban: **C. There's a chance that it will rain.**"
        ]
      }
    ]
  },
  L4: {
    lg: [12],
    pelan: [
      "Di Part A sering ada soal seperti *What does the man suggest?* (apa saran si pria?), *What does the woman mean?*, atau *What will the man probably do?* (apa yang mungkin dilakukan si pria?). Untuk menjawabnya, kamu perlu mengenali **pola kalimat saran**, **pola ketidakpastian**, dan **pola niat**.",
      "**Saran (suggestion)**. Orang Inggris jarang berkata 'kamu harus...'. Mereka memakai bentuk yang lebih halus: *Why don't you...?*, *Why not...?*, *Let's...*, *How about...?*, *You might want to...*, *If I were you, I'd...*, *You'd better...*, *Have you thought about...?*.",
      "Yang paling sering menjebak: ***Why don't you...?*** terlihat seperti pertanyaan 'kenapa kamu tidak...?', padahal artinya **saran**: 'coba saja...'. *Why don't you ask the teacher?* = sebaiknya kamu tanya guru. Pembicara tidak meminta alasan.",
      "**Ketidakpastian (uncertainty)**. Pembicara kadang tidak yakin dengan jawabannya. Pola: *As far as I know...* (setahuku...), *I guess / I suppose...* (kurasa...), *It seems that...*, *I'm not sure, but...*, *I think so*. Jawaban benar akan mencerminkan **keraguan** itu, misalnya *She believes...* atau *She isn't certain...*, bukan *She knows for sure*.",
      "**Niat (intention)**. Untuk soal *What will the man probably do?*, dengarkan rencana: *I'm going to...*, *I'll...*, *I plan to...*, *I'm thinking of...*, *I've decided to...*. Kadang niatnya tersirat: kalau orang kedua menerima saran (*That's a good idea*), kemungkinan besar dia akan melakukan saran itu.",
      "Jadi saat audio diputar, tanyakan: 'Apakah orang kedua sedang **memberi saran**, **ragu-ragu**, atau **menyatakan rencana**?' Jawaban itulah yang akan muncul dengan kata lain di pilihan yang benar."
    ],
    istilah: [
      ["suggestion", "saran: usulan agar seseorang melakukan sesuatu"],
      ["uncertainty", "ketidakpastian: pembicara tidak yakin 100%"],
      ["intention", "niat atau rencana yang akan dilakukan"],
      ["You'd better", "singkatan *You had better* = sebaiknya kamu (saran yang agak kuat)"],
      ["probably", "kemungkinan besar; muncul di pertanyaan tentang tindakan selanjutnya"]
    ],
    ciri: [
      "**Why don't you / Why not / How about / What about + V-ing** → saran, **bukan** pertanyaan alasan.",
      "**Let's / Shall we / Maybe we should** → mengajak melakukan sesuatu bersama.",
      "**You'd better / If I were you, I'd / You might want to / Have you tried...?** → menasihati.",
      "**As far as I know / I guess / I suppose / It seems / I'm not sure, but** → pembicara **ragu**; jawaban benar juga harus bernada ragu.",
      "**I'm going to / I'll / I plan to / I'm thinking of / I've decided to** → niat; cocok untuk soal *What will ... probably do?*"
    ],
    contoh: [
      ["W: My back hurts from sitting all day. M: Why don't you take a short walk?", "W: Punggungku sakit karena duduk seharian. M: Kenapa tidak jalan-jalan sebentar?", "*Why don't you* = saran. Jawaban: *He suggests that she walk for a while.* Bukan *He wants to know why she doesn't walk.*"],
      ["M: Is the post office open on Sunday? W: As far as I know, it's closed.", "M: Kantor pos buka hari Minggu? W: Setahuku tutup.", "*As far as I know* = dia tidak 100% yakin. Jawaban: *She thinks it's closed, but she isn't certain.*"],
      ["W: I can't decide which class to take. M: If I were you, I'd take the art class.", "W: Aku bingung pilih kelas apa. M: Kalau aku jadi kamu, aku ambil kelas seni.", "Pola nasihat. Jawaban: *He recommends the art class.*"],
      ["M: The movie starts in ten minutes. W: Then we'd better leave now.", "M: Filmnya mulai sepuluh menit lagi. W: Kalau begitu sebaiknya kita berangkat sekarang.", "*We'd better* = sebaiknya kita. Jawaban: *They should go right away.*"],
      ["W: What are you doing this summer? M: I'm thinking of taking a cooking course.", "W: Apa rencanamu musim panas ini? M: Aku berpikir untuk ikut kursus memasak.", "Pola niat. Jawaban: *He may enroll in a cooking class.*"]
    ],
    langkah: [
      "**Baca pertanyaannya** (diucapkan narator) dan lirik pilihan. Kalau pilihan dimulai dengan kata kerja (*Ask..., Take..., Go...*), kemungkinan besar soal tentang **saran** atau **tindakan selanjutnya**.",
      "**Dengarkan orang kedua** dan tentukan jenis kalimatnya: saran, ragu, atau niat.",
      "Kalau **saran**: cari pilihan yang isinya tindakan yang diusulkan (dengan kata lain).",
      "Kalau **ragu**: cari pilihan dengan kata *thinks, believes, isn't sure, probably*. Coret pilihan yang terlalu yakin.",
      "Kalau **niat**: cari tindakan yang direncanakan pembicara. Abaikan pilihan yang hanya mengulang kata dari kalimat pertama."
    ],
    jebakan: [
      ["'Why don't you' dianggap pertanyaan", "*Why don't you call him?* Pengecoh: *He wants to know the reason she didn't call.* Padahal itu saran: telepon saja dia."],
      ["Ragu-ragu dianggap pasti", "*I guess the test is on Monday.* Pengecoh: *The test is definitely on Monday.* Pilih yang mencerminkan keraguan."],
      ["Tertukar siapa yang akan bertindak", "*Why don't you borrow my notes?* Yang akan meminjam adalah si pendengar, bukan pembicara. Perhatikan *you* dan *I*."],
      ["'You'd better' dikira 'lebih baik kamu' (perbandingan)", "*You'd better hurry* bukan membandingkan, tapi nasihat kuat: cepatlah, kalau tidak bisa terlambat."]
    ],
    soal: [
      {
        dlg: [["W", "I can't figure out this math problem."], ["M", "Why don't you ask the teaching assistant?"]],
        q: "What does the man suggest?",
        o: ["The woman should explain why she can't do it.", "The woman should get help from the assistant.", "He will solve the problem for her.", "The assistant made the problem too difficult."],
        a: 1,
        steps: [
          "Fokus ke pria: *Why don't you ask the teaching assistant?*",
          "*Why don't you...* = **saran**, bukan menanyakan alasan. Maknanya: tanyakan saja ke asisten dosen.",
          "A mengartikan *why* sebagai 'alasan', jebakan klasik. C tidak disebut (pria tidak menawarkan diri). D tidak ada di audio.",
          "Jawaban: **B. The woman should get help from the assistant.**"
        ]
      },
      {
        dlg: [["M", "Does the bookstore open early on Saturdays?"], ["W", "As far as I know, it opens at nine."]],
        q: "What does the woman mean?",
        o: ["She is certain the store opens at nine.", "The bookstore is too far to walk to.", "The bookstore is closed on Saturdays.", "She believes the store opens at nine."],
        a: 3,
        steps: [
          "Fokus ke wanita: *As far as I know* = setahuku. Ini tanda **ketidakpastian**.",
          "A terlalu yakin (*certain*), padahal dia ragu. B memakai kata *far* secara harfiah (jauh).",
          "C bertentangan dengan audio (dia bilang buka jam sembilan).",
          "Jawaban: **D. She believes the store opens at nine.** Kata *believes* cocok dengan keraguannya."
        ]
      },
      {
        dlg: [["W", "The bus is really late tonight."], ["M", "Maybe we'd better take a taxi."]],
        q: "What does the man suggest?",
        o: ["Waiting a little longer for the bus", "Finding another way to get home", "Asking the taxi driver about the bus", "Going out again tomorrow night"],
        a: 1,
        steps: [
          "Fokus ke pria: *we'd better take a taxi* = sebaiknya kita naik taksi.",
          "*We'd better* = saran. Naik taksi = cara lain untuk pulang, bukan naik bus.",
          "A bertentangan dengan saran. C mencampur kata *taxi* dan *bus*. D memakai kata *night* saja.",
          "Jawaban: **B. Finding another way to get home.** Ini restatement dari 'naik taksi saja'."
        ]
      }
    ]
  },
  L5: {
    lg: [16, 17],
    pelan: [
      "Skill ini membahas dua jenis ungkapan yang **tidak bisa diartikan kata per kata**: **phrasal verb** dan **idiom**. Ini sangat sering muncul di Part A karena orang Inggris memakainya setiap hari dalam percakapan santai.",
      "**Phrasal verb (Longman Skill 16)** adalah kata kerja yang digabung dengan satu atau dua kata kecil seperti *up, off, out, on, in, down, over*. Gabungan itu punya **arti baru**. *Call* = menelepon, tapi *call off* = **membatalkan**. *Run* = berlari, tapi *run into* = **bertemu tanpa sengaja**. Ada juga yang tiga bagian: *put up with* = **tahan/sabar terhadap**, *look forward to* = **menantikan**, *run out of* = **kehabisan**.",
      "**Idiom (Skill 17)** adalah ungkapan yang maknanya sudah 'dibekukan' dan tidak sama dengan arti kata-katanya. *A piece of cake* bukan 'sepotong kue', tapi **sangat mudah**. *Hit the books* bukan 'memukul buku', tapi **belajar dengan serius**. *Under the weather* bukan 'di bawah cuaca', tapi **kurang sehat**.",
      "Pembuat soal tahu kamu cenderung menerjemahkan kata per kata. Karena itu pilihan pengecoh biasanya **mengartikan idiom secara harfiah**: ada kue, ada buku yang dipukul, ada cuaca. Sedangkan jawaban benar menyatakan **makna idiomatisnya** dengan kalimat biasa.",
      "Tips: kalau kamu mendengar ungkapan yang terasa aneh atau tidak masuk akal kalau diterjemahkan langsung (masa orang memukul buku?), hampir pasti itu idiom. Pakai **konteks** (situasi percakapan) untuk menebak maknanya, lalu pilih jawaban yang **tidak** memuat kata-kata harfiah idiom itu.",
      "Cara paling ampuh memang **menghafal sedikit demi sedikit**. Kumpulkan idiom dan phrasal verb di menu kosakata, ulangi beberapa setiap hari. Dalam 30 hari kamu bisa menguasai puluhan ungkapan yang sering keluar."
    ],
    istilah: [
      ["phrasal verb", "kata kerja + kata kecil (up/off/out...) yang punya arti baru, misalnya *give up* = menyerah"],
      ["two-part verb", "phrasal verb dua kata: *call off, look up, turn down*"],
      ["three-part verb", "phrasal verb tiga kata: *put up with, run out of, look forward to*"],
      ["idiom", "ungkapan yang artinya tidak sama dengan arti kata-katanya: *a piece of cake* = mudah"],
      ["literal / harfiah", "arti kata per kata; biasanya pengecoh untuk idiom"]
    ],
    ciri: [
      "Kata kerja + **up / off / out / on / over / down / into** → curigai phrasal verb dengan arti baru.",
      "Phrasal verb umum: *call off* = batalkan, *turn down* = tolak, *figure out* = pahami, *look into* = selidiki, *drop by* = mampir, *show up* = datang, *give up* = menyerah.",
      "Tiga bagian: *put up with* = tahan, *run out of* = kehabisan, *catch up on* = mengejar ketinggalan, *come up with* = menemukan (ide), *look forward to* = menantikan.",
      "Idiom umum: *a piece of cake* = mudah, *hit the books* = belajar, *under the weather* = kurang sehat, *on the go* = sibuk, *cut it close* = nyaris terlambat, *hit it off* = langsung akrab, *call it a day* = berhenti bekerja.",
      "Ungkapan yang terasa **tidak masuk akal** jika diterjemahkan langsung → hampir pasti idiom; jangan pilih makna harfiahnya."
    ],
    contoh: [
      ["W: How was the final exam? M: It was a piece of cake.", "W: Bagaimana ujian akhirnya? M: Gampang sekali.", "Pengecoh: *He ate cake after the exam.* Jawaban benar: *The exam was very easy.*"],
      ["M: Is the picnic still on? W: No, they called it off because of the storm.", "M: Pikniknya jadi? W: Tidak, dibatalkan karena badai.", "*Call off* = membatalkan. Pengecoh: *They phoned everyone.* Jawaban: *The picnic was canceled.*"],
      ["W: Are you coming to the movies? M: I can't. I have to hit the books.", "W: Ikut nonton? M: Tidak bisa. Aku harus belajar.", "*Hit the books* = belajar serius. Pengecoh: *He's angry at his books.*"],
      ["M: Why is there no coffee? W: We ran out of it yesterday.", "M: Kenapa tidak ada kopi? W: Kita kehabisan kemarin.", "*Run out of* = kehabisan. Pengecoh: *She ran outside.* Jawaban: *They have no coffee left.*"],
      ["W: You and Tom seem like old friends. M: We hit it off the first day we met.", "W: Kamu dan Tom seperti teman lama. M: Kami langsung akrab sejak hari pertama bertemu.", "*Hit it off* = langsung cocok/akrab. Pengecoh: *He hit Tom.*"],
      ["M: Are you going to the party? W: I'm a little under the weather.", "M: Kamu datang ke pesta? W: Aku agak kurang enak badan.", "*Under the weather* = sedikit sakit. Jawaban: *She isn't feeling well.*"]
    ],
    langkah: [
      "**Sebelum audio**: lirik pilihan. Kalau ada pilihan dengan kata yang aneh seperti *cake, weather, hit*, mungkin soal ini tentang idiom.",
      "**Saat audio**: dengarkan orang kedua. Kalau ada kata kerja + *up/off/out...* atau ungkapan yang aneh jika diterjemahkan langsung, itu kuncinya.",
      "**Tebak maknanya dari konteks**: apa yang masuk akal dalam situasi itu? (Ditanya soal ujian, lalu jawab 'sepotong kue' → pasti maksudnya mudah.)",
      "**Coret pilihan yang mengartikan secara harfiah** (memukul, kue, cuaca, menelepon).",
      "**Pilih pilihan yang menyatakan makna idiomatis** dengan kata-kata biasa."
    ],
    jebakan: [
      ["Arti harfiah", "*It's raining cats and dogs.* Pengecoh: *There are animals outside.* Maknanya: hujan sangat deras."],
      ["Kata kecil yang dilupakan", "*She turned down the job* (menolak pekerjaan) vs *She turned up at the job* (muncul di tempat kerja). Satu kata kecil mengubah makna total."],
      ["Mengulang kata idiom", "Pilihan yang memuat kata *cake*, *books*, atau *weather* untuk idiom di atas hampir selalu salah, karena jawaban benar memakai kata biasa."],
      ["Phrasal verb dikira dua kata terpisah", "*He looked over the report* = dia memeriksa laporan, bukan 'melihat dari atas laporan'."]
    ],
    soal: [
      {
        dlg: [["W", "Are you coming to the party tonight?"], ["M", "I'd love to, but I really need to hit the books."]],
        q: "What does the man mean?",
        o: ["He needs to study.", "He is angry about his books.", "He'll bring some books to the party.", "He has to buy new books tonight."],
        a: 0,
        steps: [
          "Fokus ke pria: *I'd love to, but...* = sebenarnya mau, tapi... Lalu idiom *hit the books*.",
          "*Hit the books* = belajar dengan serius. Bukan memukul buku.",
          "B mengartikan *hit* secara harfiah (marah/memukul). C dan D hanya memakai kata *books*.",
          "Jawaban: **A. He needs to study.**"
        ]
      },
      {
        dlg: [["M", "What happened to the staff meeting this afternoon?"], ["W", "The manager called it off."]],
        q: "What does the woman mean?",
        o: ["The manager phoned everyone about it.", "The meeting ran very late.", "The manager canceled the meeting.", "The lights were turned off during the meeting."],
        a: 2,
        steps: [
          "Fokus ke wanita: *called it off* (phrasal verb *call off*).",
          "*Call off* = membatalkan. *It* = rapatnya.",
          "A mengartikan *call* sebagai menelepon. D mengambil kata *off* (mematikan lampu). B tidak disebut.",
          "Jawaban: **C. The manager canceled the meeting.**"
        ]
      },
      {
        dlg: [["M", "Why are you moving out of the dorm?"], ["W", "I just can't put up with the noise anymore."]],
        q: "What does the woman mean?",
        o: ["She wants to put up some pictures.", "She is the one making too much noise.", "Her room is too far up the hill.", "She can no longer tolerate the noise."],
        a: 3,
        steps: [
          "Fokus ke wanita: *can't put up with the noise anymore*.",
          "*Put up with* (phrasal verb tiga bagian) = tahan/sabar terhadap. *Can't ... anymore* = tidak bisa lagi.",
          "A memakai *put up* dengan arti lain (memasang). B membalik siapa yang berisik. C memakai *up* secara harfiah.",
          "Jawaban: **D. She can no longer tolerate the noise.** *Put up with* = *tolerate*."
        ]
      }
    ]
  },
  L6: {
    lg: [4, 5, 6],
    pelan: [
      "Tidak semua jawaban diucapkan langsung. Kadang kamu harus **menyimpulkan** sendiri, seperti detektif. Soal jenis ini disebut **inferensi** (menarik kesimpulan dari petunjuk). Skill ini menggabungkan tiga hal: menyimpulkan siapa/di mana/apa, memahami kalimat pasif, dan memahami kalimat dengan banyak orang atau benda.",
      "**1. Siapa, di mana, apa (Longman Skill 4).** Pertanyaannya misalnya *Where does this conversation probably take place?* (di mana percakapan ini kemungkinan terjadi?) atau *Who is the man?* (siapa pria itu, apa pekerjaannya?). Caranya: kumpulkan **kata kunci**. *Deposit, check, account* → bank. *Overdue, return, borrow* → perpustakaan. *Open wide, cavity* → dokter gigi. *Boarding pass, gate* → bandara. *Prescription* → apotek.",
      "Penting: gabungkan **dua atau tiga petunjuk**, jangan terpaku pada satu kata. Kata *coffee* belum tentu kafe; bisa saja orang membicarakan kopi di stasiun kereta. Pengecoh biasanya tempat yang cocok dengan **satu kata saja**.",
      "**2. Kalimat pasif (Skill 5).** Kalimat pasif adalah kalimat yang subjeknya **dikenai** tindakan, bukan pelakunya. Bentuknya *be* + V3, sering diikuti *by* (oleh). *The car **was hit by** the bus* = mobil **ditabrak** bus. Siapa yang menabrak? **Bus**. Pengecoh akan membalik pelakunya: *The car hit the bus*. Jadi saat mendengar *was/were + V3*, tanyakan: **siapa pelakunya, siapa korbannya?**",
      "**3. Banyak orang atau benda (Skill 6).** Kalimat seperti *Mary told John that Susan had lost the key* memuat tiga orang. Siapa yang kehilangan kunci? **Susan**. Siapa yang bercerita? **Mary**. Pengecoh akan mencampur nama dengan tindakan. Saat mendengar kalimat seperti ini, pasangkan **setiap orang dengan tindakannya** di kepalamu.",
      "Jadi kunci skill ini adalah **teliti**: kumpulkan petunjuk untuk menebak tempat/pekerjaan, dan cek baik-baik siapa melakukan apa."
    ],
    istilah: [
      ["inference / inferensi", "kesimpulan yang ditarik dari petunjuk, karena jawabannya tidak diucapkan langsung"],
      ["kata kunci", "kata yang menjadi petunjuk tempat atau pekerjaan, misalnya *prescription* → apotek"],
      ["passive / pasif", "kalimat yang subjeknya dikenai tindakan: *be* + V3 (+ *by* pelaku)"],
      ["agent / pelaku", "orang atau benda yang benar-benar melakukan tindakan; dalam pasif biasanya setelah *by*"],
      ["probably", "kemungkinan besar; tanda bahwa jawabannya harus disimpulkan"]
    ],
    ciri: [
      "**Where does the conversation probably take place?** → kumpulkan kata kunci tempat.",
      "**Who is the man/woman most likely?** → kumpulkan kata kunci pekerjaan: *patient, prescription* → dokter; *ticket, gate, flight* → petugas bandara; *assignment, grade* → dosen.",
      "**was/were/is/has been + V3 (+ by)** → kalimat pasif; pelaku ada setelah *by*.",
      "**Nama A + kata kerja + nama B + that + nama C + kata kerja** → banyak orang; pasangkan tiap nama dengan tindakannya.",
      "Pilihan yang cocok hanya dengan **satu kata** dari audio → curigai sebagai pengecoh."
    ],
    contoh: [
      ["W: I'd like to return these books. Are they overdue? M: Yes, by two days. That's a fifty-cent fine.", "W: Aku mau mengembalikan buku-buku ini. Terlambat? M: Ya, dua hari. Dendanya lima puluh sen.", "*Return books, overdue, fine* → **perpustakaan**. Pria kemungkinan **petugas perpustakaan**."],
      ["M: Please open wide. Does this tooth hurt? W: Only when I drink something cold.", "M: Tolong buka lebar. Gigi ini sakit? W: Hanya kalau aku minum yang dingin.", "*Open wide, tooth* → pria adalah **dokter gigi**."],
      ["W: What happened to your window? M: It was broken by the neighbor's son.", "W: Jendelamu kenapa? M: Dipecahkan oleh anak tetangga.", "Pasif: *was broken by*. Pelakunya **anak tetangga**, bukan pria itu. Pengecoh: *The man broke the window.*"],
      ["M: Why is Anna so upset? W: Her sister told their mother that Anna had wrecked the car.", "M: Kenapa Anna kesal? W: Kakaknya bilang ke ibu mereka bahwa Anna merusak mobil.", "Tiga orang: kakak → **memberi tahu**, ibu → **diberi tahu**, Anna → **(dituduh) merusak mobil**."],
      ["W: Your boarding pass, please. M: Here it is. Is the flight on time?", "W: Kartu naik pesawatnya, tolong. M: Ini. Penerbangannya tepat waktu?", "*Boarding pass, flight* → **bandara**. Wanita kemungkinan **petugas maskapai**."]
    ],
    langkah: [
      "**Sebelum audio**: lirik pilihan. Kalau pilihan berupa tempat (*At a bank, At a library...*) atau pekerjaan (*A doctor, A waiter...*), siapkan telinga untuk kata kunci.",
      "**Saat audio**: kumpulkan **semua** kata kunci dari kedua pembicara, bukan hanya satu.",
      "**Cocokkan petunjuk** dengan setiap pilihan; pilih yang cocok dengan **paling banyak** petunjuk.",
      "**Kalau ada kalimat pasif**, cari kata *by* dan tentukan pelaku yang sebenarnya.",
      "**Kalau ada banyak nama**, pasangkan nama dengan tindakannya satu per satu sebelum melihat pilihan."
    ],
    jebakan: [
      ["Satu kata menipu", "M: *Can I get a coffee while I wait for the train?* Pengecoh: *At a coffee shop.* Petunjuk lain (*train, wait*) menunjuk ke **stasiun**."],
      ["Pelaku pasif terbalik", "*The thief was caught by a police officer.* Pengecoh: *The thief caught a police officer.* Yang menangkap adalah polisi."],
      ["Nama tertukar", "*Tom asked Bill to call Sue.* Pengecoh: *Bill asked Tom to call Sue.* Yang meminta adalah Tom; yang menelepon adalah Bill."],
      ["Kesimpulan terlalu jauh", "Kalau orang bilang *I have a headache*, belum tentu dia di rumah sakit. Pilih yang benar-benar didukung petunjuk."]
    ],
    soal: [
      {
        dlg: [["W", "I'd like to deposit this check and withdraw fifty dollars, please."], ["M", "Certainly. Could you write your account number here?"]],
        q: "Where does this conversation most likely take place?",
        o: ["At a post office", "At a bank", "At a restaurant", "At a bookstore"],
        a: 1,
        steps: [
          "Kumpulkan kata kunci: *deposit* (menyetor), *check* (cek), *withdraw* (menarik uang), *account number* (nomor rekening).",
          "Semua petunjuk menunjuk ke tempat urusan uang dan rekening.",
          "Restoran juga punya *check* (tagihan), tapi *deposit, withdraw, account* tidak cocok. Kantor pos dan toko buku tidak cocok sama sekali.",
          "Jawaban: **B. At a bank.**"
        ]
      },
      {
        dlg: [["M", "Did you hear what happened to Tom's bike?"], ["W", "Yes, it was hit by a delivery truck this morning."]],
        q: "What happened to Tom's bike?",
        o: ["Tom used it to deliver packages.", "Tom rode it into a truck.", "A truck ran into it.", "It hit a delivery man."],
        a: 2,
        steps: [
          "Fokus ke wanita: *it was hit by a delivery truck*. Ini kalimat **pasif** (*was + hit + by*).",
          "*It* = sepeda Tom (dikenai). Pelakunya setelah *by*: **truk pengantar barang**.",
          "B dan D membalik pelaku (sepeda/Tom yang menabrak). A hanya memakai kata *deliver*.",
          "Jawaban: **C. A truck ran into it.** *Run into* = menabrak."
        ]
      },
      {
        dlg: [["W", "Why does Sarah look so upset?"], ["M", "Her roommate told the landlord that Sarah had broken the window."]],
        q: "What did Sarah's roommate do?",
        o: ["She said Sarah was responsible for the damage.", "She broke the window herself.", "She asked Sarah to call the landlord.", "She told Sarah that the landlord was upset."],
        a: 0,
        steps: [
          "Ada tiga orang: *roommate* (teman sekamar), *landlord* (pemilik kos), dan *Sarah*.",
          "Pasangkan: roommate → **memberi tahu**; landlord → **diberi tahu**; Sarah → **(dikatakan) memecahkan jendela**.",
          "B menukar pelaku pemecah jendela. C dan D mencampur nama dan tindakan yang tidak disebut.",
          "Jawaban: **A. She said Sarah was responsible for the damage.**"
        ]
      }
    ]
  },
  L7: {
    lg: [11],
    pelan: [
      "Dalam percakapan sehari-hari, orang sering **menanggapi** pendapat orang lain: setuju, sangat setuju, setuju sebagian, atau tidak setuju. Di Part A, soalnya biasanya *What does the man mean?* dan kamu harus tahu sikap orang kedua.",
      "**Setuju dengan kalimat positif**: *So do I*, *So am I*, *Me too*, *Same here*. Misalnya W: *I love this song.* M: *So do I.* = aku juga suka. Perhatikan: *So do I* bukan 'jadi aku melakukannya', tapi **aku juga**.",
      "**Setuju dengan kalimat negatif**: *Neither do I*, *Nor do I*, *Me neither*. Misalnya M: *I don't like spicy food.* W: *Neither do I.* = aku juga tidak suka. Hati-hati: walaupun ada kata *neither*, maknanya **setuju**, bukan menolak.",
      "**Sangat setuju**: *I couldn't agree more* (aku sangat setuju), *You can say that again* (betul sekali), *I'll say!*, *Absolutely*, *You're telling me*. Dua yang paling menjebak: *I couldn't agree more* ada kata *couldn't* tapi artinya **setuju penuh** (mirip pola negatif + perbandingan di L3), dan *You can say that again* **bukan** meminta orang mengulang.",
      "**Tidak setuju atau ragu**: *I'm not so sure*, *I wouldn't say that*, *I wouldn't go that far* (tidak sampai sejauh itu), *I don't see it that way*, *I beg to differ*. Ini cara halus untuk berkata 'aku tidak sependapat'.",
      "Jadi kuncinya: kenali ungkapan tanggapan itu sebagai **satu paket makna**, jangan diterjemahkan kata per kata."
    ],
    istilah: [
      ["agreement", "persetujuan: menyatakan sependapat"],
      ["disagreement", "ketidaksetujuan: menyatakan tidak sependapat"],
      ["So do I / Me too", "aku juga (setuju dengan kalimat positif)"],
      ["Neither do I / Me neither", "aku juga tidak (setuju dengan kalimat negatif)"],
      ["You can say that again", "betul sekali; aku sangat setuju (bukan minta diulang)"]
    ],
    ciri: [
      "**So + do/am/have/can + I**, **Me too**, **Same here** → setuju (aku juga).",
      "**Neither/Nor + do/am/can + I**, **Me neither** → setuju dengan pernyataan negatif (aku juga tidak).",
      "**I couldn't agree more / You can say that again / I'll say / You're telling me / Absolutely** → sangat setuju.",
      "**I'm not so sure / I wouldn't go that far / I don't see it that way / I wouldn't say that** → tidak setuju atau ragu.",
      "Kata kerja bantu di *So/Neither* mengikuti kalimat pertama: *I'm tired* → *So am I*; *I can't swim* → *Neither can I*."
    ],
    contoh: [
      ["W: I really enjoyed the lecture. M: So did I.", "W: Aku sangat menikmati kuliahnya. M: Aku juga.", "Setuju. Jawaban: *The man also liked the lecture.*"],
      ["M: I haven't finished the reading yet. W: Neither have I.", "M: Aku belum selesai membaca. W: Aku juga belum.", "*Neither* + negatif = setuju. Jawaban: *She hasn't finished it either.* Pengecoh: *She has finished the reading.*"],
      ["W: The parking fees here are ridiculous. M: You can say that again.", "W: Biaya parkir di sini keterlaluan. M: Betul sekali.", "Bukan minta diulang. Jawaban: *He agrees that parking is too expensive.*"],
      ["M: We should get a bigger apartment. W: I couldn't agree more.", "M: Kita sebaiknya cari apartemen lebih besar. W: Aku sangat setuju.", "*Couldn't agree more* = sangat setuju. Pengecoh: *She disagrees with him.*"],
      ["W: That was the best concert ever! M: I wouldn't go that far.", "W: Itu konser terbaik sepanjang masa! M: Tidak sampai segitunya.", "Tidak setuju sebagian: konsernya mungkin bagus, tapi bukan yang terbaik. Pengecoh: *He doesn't want to travel far.*"]
    ],
    langkah: [
      "**Sebelum audio**: lirik pilihan. Kalau pilihan berisi *agrees, disagrees, also, either*, soal ini tentang tanggapan.",
      "**Saat audio**: dengarkan kalimat pertama dan tentukan apakah itu **positif** atau **negatif**.",
      "**Dengarkan tanggapan orang kedua** dan cocokkan dengan daftar ungkapan: setuju, sangat setuju, atau tidak setuju.",
      "**Gabungkan**: kalimat pertama + sikap orang kedua. Misalnya 'dia tidak suka' + *Neither do I* = 'orang kedua juga tidak suka'.",
      "**Pilih pilihan yang menyatakan sikap itu** dengan kata-kata biasa (*agrees, also, either, doubts*)."
    ],
    jebakan: [
      ["'Neither' dikira menolak", "M: *I don't eat meat.* W: *Neither do I.* Pengecoh: *She eats meat.* Padahal maknanya dia juga tidak makan daging."],
      ["'You can say that again' dikira minta diulang", "Pengecoh: *He didn't hear what she said.* Maknanya justru: sangat setuju."],
      ["'Couldn't agree more' dikira tidak setuju", "Ada *couldn't*, tapi maknanya **setuju penuh**. Pengecoh: *She can't agree with him.*"],
      ["Arti harfiah 'go that far'", "*I wouldn't go that far* tidak ada hubungannya dengan jarak atau bepergian. Artinya 'tidak sependapat sepenuhnya'."]
    ],
    soal: [
      {
        dlg: [["W", "This history class is really interesting."], ["M", "You can say that again."]],
        q: "What does the man mean?",
        o: ["He wants her to repeat what she said.", "He didn't hear her clearly.", "He completely agrees with her.", "He thinks the class is boring."],
        a: 2,
        steps: [
          "Fokus ke pria: *You can say that again* = ungkapan **sangat setuju**.",
          "A dan B mengartikan ungkapan secara harfiah (minta diulang / tidak dengar).",
          "D bertentangan: kalau setuju, berarti dia juga menganggap kelasnya menarik.",
          "Jawaban: **C. He completely agrees with her.**"
        ]
      },
      {
        dlg: [["M", "I don't like waiting in long lines at the bank."], ["W", "Neither do I."]],
        q: "What does the woman mean?",
        o: ["She also dislikes waiting in line.", "She doesn't mind waiting in line.", "She doesn't go to either bank.", "She isn't waiting in line right now."],
        a: 0,
        steps: [
          "Kalimat pertama **negatif**: pria tidak suka antre panjang.",
          "Tanggapan *Neither do I* = aku juga tidak suka. Ini **setuju**.",
          "B membalik makna. C memakai kata *either* (mirip *neither*). D tidak disebut.",
          "Jawaban: **A. She also dislikes waiting in line.**"
        ]
      },
      {
        dlg: [["W", "The new parking rules will solve all of our traffic problems."], ["M", "I wouldn't go that far."]],
        q: "What does the man mean?",
        o: ["He agrees that the rules will solve everything.", "He doesn't want to drive very far.", "He usually parks far from campus.", "He doubts the rules will be that effective."],
        a: 3,
        steps: [
          "Wanita sangat optimis: aturan baru akan menyelesaikan **semua** masalah lalu lintas.",
          "Pria: *I wouldn't go that far* = aku tidak sependapat sejauh itu. Dia **meragukan** klaim tersebut.",
          "A membalik sikapnya. B dan C mengartikan *go far* secara harfiah (jarak).",
          "Jawaban: **D. He doubts the rules will be that effective.**"
        ]
      }
    ]
  },
  L8: {
    lg: [13, 14, 15],
    pelan: [
      "Skill ini membahas tiga jenis kalimat yang maknanya sering **berlawanan dengan kata-katanya**: ungkapan terkejut, harapan (*wish*), dan pengandaian (*if* yang tidak nyata). Kuncinya satu: **cari kenyataannya**.",
      "**1. Ungkapan terkejut (Longman Skill 13).** Kalau orang terkejut, artinya kenyataan berbeda dari dugaannya. W: *I finished the whole paper last night.* M: *You finished it already?* Pria terkejut, berarti dia **mengira wanita belum selesai**. Bentuk lain: *You don't say!*, *Really?*, *I can't believe...*, atau penekanan dengan *do/did*: *So you **did** call her!* (ternyata kamu memang menelepon dia; sebelumnya dia mengira tidak).",
      "Soal yang muncul biasanya *What had the man assumed?* (apa yang tadinya diduga pria?). Jawabannya adalah **kebalikan** dari hal yang membuatnya terkejut.",
      "**2. Harapan / wish (Skill 14).** Kalimat dengan *wish* selalu bermakna **kebalikan dari kenyataan**. *I wish I **had** a car* = kenyataannya aku **tidak punya** mobil. *I wish it **weren't** raining* = kenyataannya **sedang hujan**. *I wish I **had studied*** = kenyataannya aku **tidak belajar** (menyesal). Positif jadi negatif, negatif jadi positif.",
      "**3. Pengandaian tidak nyata (Skill 15).** Kalimat *if* dengan *would/could* juga bermakna **kebalikan**. *If I **had** time, I **would** help you* = kenyataannya aku **tidak punya** waktu, jadi **tidak** membantu. *If it **hadn't rained**, we **would have gone*** = kenyataannya **hujan**, jadi kami **tidak pergi**. *If only...* mirip *wish*: penyesalan.",
      "Rumus cepat: dengar *wish*, *if ... would*, *if only*, atau nada terkejut → **balik maknanya** untuk menemukan kenyataan. Jawaban yang benar biasanya berbicara tentang **kenyataan** itu."
    ],
    istilah: [
      ["surprise / terkejut", "reaksi saat kenyataan berbeda dari dugaan; menunjukkan apa yang tadinya dikira"],
      ["emphatic do/did", "*do/did* yang ditekan untuk menegaskan: *I **did** finish it* (aku benar-benar menyelesaikannya)"],
      ["wish", "harapan yang tidak sesuai kenyataan; maknanya kebalikan dari kata-katanya"],
      ["untrue condition / pengandaian", "kalimat *if* tentang hal yang tidak nyata: *If I were rich...*"],
      ["assume / mengira", "menduga sesuatu sebelum tahu kenyataannya"]
    ],
    ciri: [
      "**You did X already? / Really? / You don't say! / I can't believe...** → terkejut; pembicara tadinya mengira **kebalikannya**.",
      "**So you DID / He DOES ...** (ditekan) → menegaskan; pembicara tadinya ragu atau mengira tidak.",
      "**wish + V2/were** (sekarang) → kenyataan sekarang kebalikannya: *I wish I knew* = aku tidak tahu.",
      "**wish + had + V3** (masa lalu) → kenyataan masa lalu kebalikannya: *I wish I had gone* = aku tidak pergi.",
      "**If + V2/were ..., would + V1** → tidak nyata sekarang. **If + had + V3 ..., would have + V3** → tidak nyata di masa lalu.",
      "**If only ...** → penyesalan, sama seperti *wish*."
    ],
    contoh: [
      ["W: Paul passed the driving test. M: Paul passed it?", "W: Paul lulus ujian mengemudi. M: Paul lulus?", "Pria terkejut. Dugaannya tadi: **Paul tidak akan lulus**."],
      ["M: I wish I lived closer to campus.", "Aku berharap tinggal lebih dekat ke kampus.", "Kenyataan: dia **tinggal jauh** dari kampus."],
      ["W: I wish I hadn't eaten so much.", "Aku menyesal makan terlalu banyak.", "*Wish + hadn't + V3* → kenyataan: dia **memang makan banyak** (dan menyesal)."],
      ["W: If I had a car, I'd drive you home.", "Kalau aku punya mobil, aku akan mengantarmu pulang.", "Kenyataan: dia **tidak punya mobil**, jadi **tidak bisa** mengantar."],
      ["M: If the tickets hadn't been so expensive, we would have gone to the show.", "Seandainya tiketnya tidak semahal itu, kami pasti sudah menonton.", "Kenyataan: tiketnya **mahal**, dan mereka **tidak menonton**."],
      ["W: So you did remember my birthday!", "Jadi kamu memang ingat ulang tahunku!", "Penekanan *did*: dia **tadinya mengira** temannya lupa."]
    ],
    langkah: [
      "**Sebelum audio**: lirik pilihan. Kalau ada pilihan yang saling berlawanan (punya/tidak punya, pergi/tidak pergi), siap-siap membalik makna.",
      "**Saat audio**: tandai *wish*, *if ... would*, *if only*, atau nada terkejut (kata kunci diulang dengan nada naik).",
      "**Balik maknanya**: positif → negatif, negatif → positif. Itulah **kenyataannya**.",
      "**Untuk ungkapan terkejut**: tanyakan 'tadinya dia mengira apa?' Jawabannya kebalikan dari kabar yang mengejutkan.",
      "**Pilih pilihan yang menyatakan kenyataan** itu. Coret pilihan yang menerima kata-kata pengandaian sebagai fakta."
    ],
    jebakan: [
      ["Menganggap wish sebagai fakta", "*I wish I had more time.* Pengecoh: *She has a lot of time.* Kenyataannya: waktunya **sedikit**."],
      ["Pengandaian dianggap terjadi", "*If he had studied, he would have passed.* Pengecoh: *He passed the test.* Kenyataan: dia **tidak belajar** dan **tidak lulus**."],
      ["Salah memahami arah keterkejutan", "W: *The store is closed.* M: *Closed?* Pengecoh: *He knew it was closed.* Padahal dia **mengira tokonya buka**."],
      ["Lupa waktu (sekarang vs lampau)", "*If I had a car* = sekarang tidak punya. *If I had had a car* = dulu tidak punya. Pilih pilihan dengan waktu yang tepat."]
    ],
    soal: [
      {
        dlg: [["W", "I finished the whole research paper last night."], ["M", "You finished it already?"]],
        q: "What had the man assumed?",
        o: ["The woman had already finished the paper.", "The woman had not finished the paper yet.", "The paper was due last night.", "The woman wanted his help with the paper."],
        a: 1,
        steps: [
          "Pria mengulang kabar dengan nada terkejut: *You finished it already?*",
          "Terkejut = kenyataan berbeda dari dugaan. Kenyataan: sudah selesai. Dugaan: **belum selesai**.",
          "A adalah kenyataan, bukan dugaan pria. C dan D tidak disebut.",
          "Jawaban: **B. The woman had not finished the paper yet.**"
        ]
      },
      {
        dlg: [["M", "Are you going to the concert on Friday?"], ["W", "I wish I had a ticket."]],
        q: "What does the woman mean?",
        o: ["She already has a ticket.", "She is going to the concert.", "She will buy him a ticket.", "She doesn't have a ticket for the concert."],
        a: 3,
        steps: [
          "Fokus ke wanita: *I wish I had a ticket.*",
          "*Wish* = kebalikan kenyataan. Kata-katanya 'punya tiket' → kenyataannya **tidak punya tiket**.",
          "A dan B menerima *wish* sebagai fakta. C tidak disebut.",
          "Jawaban: **D. She doesn't have a ticket for the concert.**"
        ]
      },
      {
        dlg: [["W", "Did you go to the beach last weekend?"], ["M", "If it hadn't rained, we would have gone."]],
        q: "What does the man mean?",
        o: ["It rained, so they didn't go.", "They went even though it rained.", "It didn't rain, so they went.", "They will go if it doesn't rain."],
        a: 0,
        steps: [
          "Fokus ke pria: *If it hadn't rained, we would have gone* = pengandaian tidak nyata di **masa lalu**.",
          "Balik maknanya: *hadn't rained* → **hujan**; *would have gone* → **tidak pergi**.",
          "B dan C bertentangan dengan kenyataan itu. D berbicara tentang masa depan, padahal ini masa lalu.",
          "Jawaban: **A. It rained, so they didn't go.**"
        ]
      }
    ]
  },
  L9: {
    lg: [18, 19, 20, 22, 23, 24, 25, 27],
    pelan: [
      "Setelah Part A, ada **Part B** dan **Part C**. **Part B** berisi **percakapan panjang** (*conversation*) antara dua orang, biasanya tentang kehidupan kampus. **Part C** berisi **talk**, yaitu satu orang berbicara agak lama: kuliah dosen, pengumuman, atau penjelasan pemandu. Setiap audio diikuti **3 sampai 5 pertanyaan**, dan pertanyaannya **tidak tertulis**, hanya dibacakan.",
      "Kabar baiknya: **pilihan jawaban tertulis di kertas**. Jadi kebiasaan terpenting adalah **membaca keempat pilihan sebelum audio diputar** (Longman Skill 18, 19, 23, 24). Dari pilihan itu kamu bisa **menebak topik** (misalnya semua pilihan tentang lebah → kuliah tentang lebah) dan **menebak pertanyaannya** (pilihan berupa angka → mungkin ditanya 'berapa'; pilihan berupa tempat → 'di mana').",
      "**Ide pokok / topik (Skill 20 dan 25).** Pertanyaan seperti *What is the conversation mainly about?* atau *What is the main topic of the talk?* biasanya dijawab di **awal audio**. Dosen sering berkata *Today we're going to talk about...* dan mahasiswa sering membuka dengan masalahnya. Jadi **dengarkan baik-baik kalimat pembuka**.",
      "Saat memilih topik, hindari pilihan yang **terlalu sempit** (hanya satu detail kecil) atau **terlalu luas** (lebih besar dari yang dibahas). Topik yang benar mencakup **seluruh** isi audio.",
      "**Detail (Skill 22 dan 27).** Pertanyaan detail menanyakan informasi yang **diucapkan langsung**: angka, nama, alasan, langkah. Kabar baik lagi: **urutan pertanyaan mengikuti urutan informasi** di audio. Pertanyaan 1 dari bagian awal, pertanyaan terakhir dari bagian akhir. Sambil mendengar, mata kamu bisa bergerak dari pilihan soal pertama ke soal berikutnya.",
      "Jawaban detail yang benar sering memakai **parafrasa** (kata lain dengan makna sama, seperti L1). Kamu tidak boleh mencatat di ujian asli, jadi latih **ingatan pendek**: begitu mendengar informasi yang cocok dengan salah satu pilihan, tandai dalam hati."
    ],
    istilah: [
      ["Part B", "percakapan panjang dua orang, diikuti beberapa pertanyaan"],
      ["Part C", "talk: satu orang berbicara (kuliah, pengumuman), diikuti beberapa pertanyaan"],
      ["main idea / topik", "hal utama yang dibicarakan dalam seluruh audio"],
      ["detail", "informasi khusus yang disebut langsung: angka, nama, alasan, waktu"],
      ["anticipate", "menebak lebih dulu topik dan pertanyaan dari pilihan jawaban"],
      ["parafrasa", "pengungkapan ulang dengan kata lain; mirip restatement"]
    ],
    ciri: [
      "**What is the conversation/talk mainly about? / What is the main topic?** → dengarkan **kalimat pembuka**.",
      "Kalimat pembuka dosen: *Today I'd like to discuss... / Let's talk about... / In this lecture...* → langsung menunjukkan topik.",
      "**According to the speaker, what/why/how...?** → soal detail; jawabannya diucapkan langsung dan sesuai urutan.",
      "Kata urutan *First, Then, Next, Finally, Another reason* → tanda informasi detail yang mungkin ditanyakan.",
      "Pilihan berisi **angka / tanggal / tempat** → siapkan telinga untuk informasi jenis itu."
    ],
    contoh: [
      ["Today we're going to look at how volcanoes form.", "Hari ini kita akan melihat bagaimana gunung berapi terbentuk.", "Kalimat pembuka kuliah langsung memberi topik: **pembentukan gunung berapi**."],
      ["W: I need to drop a class, but I don't know the deadline.", "W: Aku perlu membatalkan satu mata kuliah, tapi tidak tahu batas waktunya.", "Pembuka percakapan Part B: masalahnya **membatalkan mata kuliah**. Pertanyaan topik kemungkinan dijawab dari sini."],
      ["First, the leaves are dried. Then they're crushed into a fine powder.", "Pertama, daun dikeringkan. Lalu daun dihancurkan menjadi bubuk halus.", "Kata urutan *First, Then* → detail proses. Soal bisa bertanya 'What happens after the leaves are dried?'"],
      ["The museum is open until eight on Thursdays, but only until five on other days.", "Museum buka sampai jam delapan pada hari Kamis, tapi hanya sampai jam lima di hari lain.", "Detail angka. Pengecoh akan menukar hari dan jam."],
      ["Pilihan: A. Desert plants / B. Water in cactus stems / C. Rain in the desert / D. Desert animals", "Contoh pilihan sebelum audio.", "Tiga pilihan tentang **gurun** dan **tanaman** → tebakan topik: tanaman gurun. B terlalu sempit untuk soal topik, tapi mungkin jawaban soal detail."]
    ],
    langkah: [
      "**Sebelum audio**: baca cepat pilihan untuk **semua** soal dari audio itu. Tebak topik dan jenis pertanyaannya.",
      "**Awal audio**: dengarkan sungguh-sungguh 1 sampai 2 kalimat pertama. Di situlah topik biasanya disebut.",
      "**Selama audio**: ikuti pilihan soal satu per satu sesuai urutan. Begitu mendengar informasi yang cocok, tandai dalam hati lalu pindah ke soal berikutnya.",
      "**Untuk soal topik**: pilih yang mencakup seluruh audio, bukan detail kecil dan bukan topik yang terlalu luas.",
      "**Untuk soal detail**: cari pilihan yang **maknanya sama** dengan yang diucapkan (parafrasa). Curigai pilihan yang memakai kata sama tapi info dicampur.",
      "**Jangan terpaku** pada satu soal yang terlewat. Tebak saja, lalu fokus ke soal berikutnya."
    ],
    jebakan: [
      ["Topik terlalu sempit", "Kuliah tentang lebah madu menyebut sekilas tentang bunga. Pilihan *Types of flowers* terlalu sempit dan bukan topik utama."],
      ["Topik terlalu luas", "Kuliah tentang cara lebah berkomunikasi. Pilihan *Insects of the world* terlalu luas."],
      ["Detail yang dicampur", "Audio: *The lab is open on Monday; the library is closed on Monday.* Pengecoh: *The library is open on Monday.* Kata-katanya ada, tapi dipasangkan salah."],
      ["Menunggu pertanyaan dulu", "Kalau kamu baru membaca pilihan setelah pertanyaan dibacakan, waktu sangat sempit. Baca pilihan **sebelum** audio."]
    ],
    soal: [
      {
        dlg: [
          ["M", "Hi, Lisa. You look worried. Is something wrong?"],
          ["W", "I have to choose a topic for my history paper, and it's due on Friday."],
          ["M", "Have you thought about writing on the early railroads? The library just got a big collection of old maps."],
          ["W", "That's a great idea. I could look at how the railroads changed small towns."],
          ["M", "Ask the librarian on the second floor. She helped me find maps last semester."]
        ],
        q: "What is the conversation mainly about?",
        o: ["The history of mapmaking", "Choosing a topic for a paper", "How to find the library", "Problems in small towns"],
        a: 1,
        steps: [
          "Dengarkan pembuka: Lisa khawatir karena harus **memilih topik makalah sejarah**. Inilah masalah utamanya.",
          "Sisa percakapan membahas usulan topik (kereta api awal) dan cara mencari bahannya. Semua masih tentang memilih topik makalah.",
          "A (peta) dan D (kota kecil) hanya detail kecil, terlalu sempit. C tidak dibahas (mereka tidak bertanya letak perpustakaan).",
          "Jawaban: **B. Choosing a topic for a paper.**"
        ]
      },
      {
        dlg: [
          ["W", "Today we're going to look at how honeybees share information."],
          ["W", "When a bee finds flowers full of nectar, it returns to the hive and performs a special movement called the waggle dance."],
          ["W", "The direction of the dance tells the other bees which way to fly."],
          ["W", "And the length of the dance tells them how far away the flowers are."]
        ],
        q: "According to the speaker, what does the length of the dance show?",
        o: ["The direction of the flowers", "The amount of nectar", "The distance to the flowers", "The number of bees needed"],
        a: 2,
        steps: [
          "Ini **talk** (Part C). Kalimat pembuka memberi topik: cara lebah madu berbagi informasi.",
          "Soal detail tentang **panjang tarian** (*length of the dance*). Informasi ini ada di kalimat terakhir: *how far away the flowers are*.",
          "A adalah fungsi **arah** tarian (detail yang dicampur). B memakai kata *nectar* dari audio. D tidak disebut.",
          "Jawaban: **C. The distance to the flowers.** *How far away* = *distance* (parafrasa)."
        ]
      },
      {
        dlg: [
          ["W", "Excuse me, I'd like to join the swimming club. What do I need to do?"],
          ["M", "First, fill out this form. Then you'll need a health certificate from the campus clinic."],
          ["W", "Is there a membership fee?"],
          ["M", "Yes, it's twenty dollars a semester. But students who volunteer as lifeguards don't pay anything."]
        ],
        q: "How can a student avoid paying the fee?",
        o: ["By filling out the form early", "By getting a health certificate", "By swimming every day", "By working as a volunteer lifeguard"],
        a: 3,
        steps: [
          "Baca pilihan dulu: semuanya cara/tindakan. Topik percakapan: **mendaftar klub renang**.",
          "Informasi mengikuti urutan: formulir → surat sehat → biaya → cara gratis. Soal ini tentang bagian **akhir**.",
          "Pria berkata mahasiswa yang menjadi *lifeguard* sukarela *don't pay anything*. A dan B adalah syarat pendaftaran, bukan cara bebas biaya. C tidak disebut.",
          "Jawaban: **D. By working as a volunteer lifeguard.**"
        ]
      }
    ]
  },
  L10: {
    lg: [21, 26],
    pelan: [
      "Di Part B dan Part C tidak semua soal menanyakan hal yang diucapkan langsung. Sebagian soal meminta kamu **menyimpulkan** (inferensi), sama seperti L6 tapi dengan audio yang lebih panjang. Longman Skill 21 (percakapan) dan Skill 26 (talk) membahas kesimpulan tentang **siapa, apa, kapan, dan di mana**.",
      "Contoh pertanyaan: *Who is the speaker most likely?* (siapa pembicaranya, apa pekerjaannya?), *Who is the audience?* (siapa pendengarnya?), *Where does the conversation probably take place?*, *When does the talk probably take place?* (misalnya di awal semester), dan *What will the man probably do next?*.",
      "Cara menjawabnya sama: **kumpulkan petunjuk** sepanjang audio. Misalnya pembicara berkata *put away your phones*, *you have two hours*, *write in the booklet* → pendengarnya **peserta ujian** dan pembicaranya **pengawas**. Tidak ada yang berkata 'saya pengawas ujian', tapi petunjuknya jelas.",
      "Untuk pertanyaan **tujuan** (*What is the purpose of the talk?* atau *Why does the woman go to see the professor?*), dengarkan **awal** audio: biasanya alasan atau tujuan disebut di sana. Untuk pertanyaan **tindakan selanjutnya** (*What will ... probably do?*), dengarkan **akhir** audio: rencana atau keputusan biasanya muncul di kalimat-kalimat terakhir.",
      "Untuk pertanyaan *Why does the speaker mention X?*, pikirkan **fungsi** X dalam penjelasan: apakah X adalah contoh, bukti, perbandingan, atau alasan? Jawabannya tentang peran X, bukan isi X saja.",
      "Ingat: kesimpulan harus **didukung petunjuk** dari audio. Jangan memilih jawaban yang terdengar masuk akal di dunia nyata tapi tidak ada dasarnya di percakapan."
    ],
    istilah: [
      ["inference / inferensi", "kesimpulan dari petunjuk; jawaban tidak diucapkan langsung"],
      ["speaker", "orang yang berbicara (dalam talk biasanya dosen, pemandu, atau petugas)"],
      ["audience / listeners", "orang-orang yang mendengarkan talk"],
      ["purpose / tujuan", "alasan seseorang berbicara atau menemui orang lain"],
      ["next action", "tindakan yang kemungkinan dilakukan setelah percakapan selesai"]
    ],
    ciri: [
      "**Who is the speaker / Who is the audience?** → kumpulkan kata kunci pekerjaan dan situasi di sepanjang audio.",
      "**Where / When does this probably take place?** → kumpulkan kata kunci tempat (*platform, gate, lab*) dan waktu (*first day, final exam, this semester*).",
      "**What is the purpose...? / Why does X go to see Y?** → dengarkan **awal** audio.",
      "**What will ... probably do next?** → dengarkan **akhir** audio, terutama *I'll... / I'm going to... / I think I'll...*.",
      "**Why does the speaker mention X?** → cari fungsi X: *for example, such as* = contoh; *because* = alasan; *unlike* = perbandingan."
    ],
    contoh: [
      ["Welcome aboard. Please keep your seat belts fastened until the captain turns off the sign.", "Selamat datang. Harap kenakan sabuk pengaman sampai kapten mematikan tanda.", "Petunjuk: *aboard, seat belts, captain* → pembicara **pramugari/pramugara**, pendengar **penumpang pesawat**."],
      ["Before you start your experiments, put on your goggles and check that the gas is turned off.", "Sebelum memulai percobaan, pakai kacamata pelindung dan pastikan gas sudah mati.", "Petunjuk: *experiments, goggles, gas* → tempat **laboratorium**, pendengar **mahasiswa**."],
      ["W: Professor, I wanted to ask about the grade on my essay.", "W: Profesor, saya ingin bertanya tentang nilai esai saya.", "Kalimat awal memberi **tujuan**: menanyakan nilai esai."],
      ["M: Okay, I'll go straight to the registration office then.", "M: Baiklah, aku langsung ke kantor pendaftaran kalau begitu.", "Kalimat akhir memberi **tindakan selanjutnya**: pergi ke kantor pendaftaran."],
      ["Many desert plants, such as the cactus, store water in their stems.", "Banyak tanaman gurun, seperti kaktus, menyimpan air di batangnya.", "*Such as* → kaktus disebut sebagai **contoh** tanaman gurun yang menyimpan air."]
    ],
    langkah: [
      "**Sebelum audio**: baca pilihan semua soal. Kalau pilihan berupa pekerjaan, tempat, atau tindakan, siapkan diri untuk mengumpulkan petunjuk.",
      "**Awal audio**: dengarkan tujuan atau alasan percakapan dimulai.",
      "**Sepanjang audio**: kumpulkan kata kunci tentang siapa, di mana, dan kapan.",
      "**Akhir audio**: perhatikan rencana atau keputusan terakhir untuk soal *What will ... probably do?*.",
      "**Pilih jawaban yang didukung paling banyak petunjuk**. Coret yang hanya cocok dengan satu kata atau tidak punya dasar di audio."
    ],
    jebakan: [
      ["Satu kata menipu", "Percakapan di stasiun menyebut kopi. Pilihan *At a coffee shop* cocok dengan satu kata saja; petunjuk lain (*platform, train*) menunjuk ke stasiun."],
      ["Tindakan yang sudah dilakukan", "Soal *What will she do next?* Pengecoh: tindakan yang **sudah** dilakukan di awal percakapan. Cari rencana di akhir."],
      ["Tindakan orang lain", "Pengecoh memakai tindakan yang dilakukan atau disarankan untuk **orang lain** (misalnya dosen), bukan orang yang ditanyakan."],
      ["Kesimpulan tanpa dasar", "Pilihan yang masuk akal di dunia nyata tapi tidak disebut sama sekali, misalnya *She will see a doctor* padahal tidak ada petunjuk ke arah itu."]
    ],
    soal: [
      {
        dlg: [
          ["W", "Excuse me, which platform does the train to Boston leave from?"],
          ["M", "Platform four, but it's running about twenty minutes late today."],
          ["W", "Oh no. Is there anywhere I can get a coffee while I wait?"],
          ["M", "There's a small café right next to the ticket office."]
        ],
        q: "Where does this conversation most likely take place?",
        o: ["At an airport", "At a train station", "At a coffee shop", "At a bus stop"],
        a: 1,
        steps: [
          "Kumpulkan petunjuk: *platform*, *train to Boston*, *running late*, *ticket office*.",
          "Semua petunjuk menunjuk ke **stasiun kereta**.",
          "C (kedai kopi) hanya cocok dengan satu kata *coffee*; kafenya ada **di dalam** stasiun. A dan D tidak cocok dengan *platform* dan *train*.",
          "Jawaban: **B. At a train station.**"
        ]
      },
      {
        dlg: [
          ["M", "Good morning, everyone. Please put your phones and notes in your bags now."],
          ["M", "You have exactly two hours. Write all of your answers in the booklet, not on the question sheet."],
          ["M", "If you finish early, you may leave quietly, but no one may leave during the last fifteen minutes."]
        ],
        q: "Who is the speaker most likely talking to?",
        o: ["Students taking an exam", "Customers in a bookstore", "Teachers at a staff meeting", "Passengers on a plane"],
        a: 0,
        steps: [
          "Ini talk; tidak ada yang berkata 'kalian peserta ujian', jadi kita **menyimpulkan**.",
          "Petunjuk: simpan HP dan catatan, waktu tepat dua jam, tulis jawaban di *booklet*, boleh keluar jika selesai lebih awal.",
          "B memakai ide *booklet* (buku), D cocok dengan 'simpan HP' saja, C tidak didukung petunjuk lain.",
          "Jawaban: **A. Students taking an exam.**"
        ]
      },
      {
        dlg: [
          ["W", "Professor Grant, I missed your lecture on Monday because I was sick."],
          ["M", "I'm sorry to hear that. Are you feeling better now?"],
          ["W", "Much better, thanks. Is there any way I could get the notes?"],
          ["M", "I post my slides online, but you should also borrow notes from a classmate."],
          ["W", "Okay. I'll ask Maria for hers after class today."]
        ],
        q: "What will the woman probably do after class?",
        o: ["See a doctor", "Give a lecture on Monday", "Ask a classmate for her notes", "Post the slides online"],
        a: 2,
        steps: [
          "Soal tindakan selanjutnya → dengarkan **akhir** percakapan.",
          "Kalimat terakhir wanita: *I'll ask Maria for hers after class* = dia akan meminjam catatan Maria (teman sekelas).",
          "A tidak didukung (dia sudah sembuh). B dan D adalah tugas **profesor**, bukan wanita itu.",
          "Jawaban: **C. Ask a classmate for her notes.**"
        ]
      }
    ]
  }
});
