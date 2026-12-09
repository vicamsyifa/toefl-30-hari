// Materi lengkap skill TOEFL (bahasa Indonesia, ditulis sendiri; bukan salinan buku).
// Skema per skill:
//   lg: nomor skill di buku Longman (bagian sesuai huruf skill: S/W -> Structure & Written, L -> Listening, R -> Reading)
//   pelan: paragraf penjelasan pelan-pelan. **x** = disorot.
//   istilah: [[istilah, arti sederhana]]
//   ciri: rumus / ciri untuk mengenali
//   contoh: [[kalimat Inggris, terjemahan, pembahasan]]
//   langkah: langkah menjawab soal dengan tepat dan cepat
//   jebakan: [[nama jebakan, penjelasan + contoh]]
//   soal: contoh soal dibahas langkah demi langkah
//     Structure/Reading: { q, o:[4 opsi], a: indeks benar, steps:[...] } (+ psg: teks bacaan untuk Reading)
//     Written: { q: "kalimat dengan {A|..}{B|..}{C|..}{D|..}", a: indeks bagian SALAH (0=A), fix: "perbaikan", steps }
//     Listening: { dlg: [["M"|"W", "kalimat"], ...], q, o, a, steps }
window.TOEFL = window.TOEFL || {};
TOEFL.materi = Object.assign(TOEFL.materi || {}, {
  S1: {
    lg: [1, 2],
    pelan: [
      "Kita mulai dari aturan nomor satu dalam bahasa Inggris: setiap kalimat **wajib** punya **subjek** dan **kata kerja utama**. **Subjek** = siapa atau apa yang dibicarakan. **Kata kerja utama** (*verb*) = apa yang dilakukan subjek, atau bagaimana keadaannya. Contoh: *Birds **fly**.* Subjeknya *Birds* (burung-burung), kata kerjanya *fly* (terbang).",
      "Dalam bahasa Indonesia kita boleh bilang 'Rumahnya besar' tanpa kata 'adalah'. Dalam bahasa Inggris **tidak boleh**. Harus ada kata kerja: *The house **is** big.* Kata *is, am, are, was, were* (bentuk dari *be*) juga dihitung sebagai kata kerja. Inilah sebabnya pelajar Indonesia sering lupa kata kerja.",
      "Soal TOEFL untuk skill ini biasanya **mengosongkan subjek atau kata kerja utama**. Tugasmu sederhana: periksa kalimat, lalu tanya 'subjeknya sudah ada? kata kerjanya sudah ada?' Yang belum ada, itulah yang harus diisi. Yang sudah ada, **jangan ditambah lagi**.",
      "**Jebakan besar: objek preposisi (Longman Skill 2).** **Preposisi** adalah kata depan kecil yang menunjukkan tempat, waktu, atau hubungan, seperti *in, on, at, of, for, with, by, from, during, among*. Kata benda yang datang setelah preposisi disebut **objek preposisi**. Aturannya tegas: objek preposisi **tidak pernah bisa menjadi subjek**. Contoh: *In the morning, **my father** reads the newspaper.* Kata *morning* ada setelah *in*, jadi bukan subjek. Subjeknya *my father*.",
      "Jadi kalau kalimat dimulai dengan frasa preposisi (*In..., During..., For..., With...*), cari subjek **sesudah** frasa itu. Kalau setelah koma langsung muncul kata kerja, berarti subjeknya hilang dan harus diisi. Hal yang sama berlaku di tengah kalimat: *The color **of the walls** is white.* Subjeknya *The color*, bukan *walls*.",
      "Dua hal lagi yang sering keluar. Pertama, kata **V-ing** atau **to + kata kerja** sendirian **bukan** kata kerja utama. *The boy **running** in the park* belum menjadi kalimat. Kedua, pola **There + be + kata benda** yang artinya 'ada': *There **are** many books on the desk* (Ada banyak buku di meja). Di sini *there* hanya pembuka, dan kata kerjanya adalah *are*.",
      "Kesimpulannya: TOEFL ingin tahu apakah kamu bisa melihat 'tulang' kalimat. Begitu tulangnya (subjek + kata kerja utama) ketemu, jawaban biasanya langsung kelihatan. Skill ini juga menjadi dasar untuk semua skill Structure berikutnya."
    ],
    istilah: [
      ["subject / subjek", "pelaku atau benda yang dibicarakan; biasanya kata benda atau kata ganti (I, you, he, she, it, we, they)"],
      ["verb / kata kerja utama", "kata yang menunjukkan tindakan atau keadaan subjek, termasuk is/are/was/were; harus menunjukkan waktu (sekarang atau lampau)"],
      ["preposition / preposisi", "kata depan kecil seperti in, on, at, of, for, with, by, from, during"],
      ["object of preposition / objek preposisi", "kata benda yang datang setelah preposisi; tidak boleh menjadi subjek"],
      ["prepositional phrase / frasa preposisi", "preposisi + objeknya, misalnya *in the garden* atau *of the students*"],
      ["There + be", "pola pembuka yang berarti 'ada': *There is* (tunggal) / *There are* (jamak)"]
    ],
    ciri: [
      "**___ + kata kerja** (kosong di awal, lalu langsung kata kerja) → yang hilang **subjek** (kata benda).",
      "**Subjek + ___ + keterangan** (kosong tepat setelah kata benda) → yang hilang **kata kerja utama**.",
      "**Preposisi + kata benda, ___ + kata kerja** → kata benda setelah preposisi bukan subjek; isi subjek baru.",
      "**Kata benda + of/in/for + kata benda + kata kerja** → subjeknya kata benda **pertama**, yang sebelum preposisi.",
      "**V-ing** atau **to + V1** sendirian → bukan kata kerja utama; kalimat masih butuh kata kerja lain.",
      "**There + is/are/was/were + kata benda** → pola 'ada'; kalau kosong di awal tepat sebelum kata benda, pertimbangkan *There is / There are*."
    ],
    contoh: [
      ["**My sister works** at a hospital.", "Kakakku bekerja di rumah sakit.", "Subjek: *My sister*. Kata kerja utama: *works*. Kalimat lengkap."],
      ["The weather in Bandung **is** cool.", "Cuaca di Bandung sejuk.", "Kata kerjanya *is*. Tanpa *is*, kalimat ini salah walaupun dalam bahasa Indonesia terdengar wajar."],
      ["During the holiday, **the students visited** a museum.", "Selama liburan, para siswa mengunjungi museum.", "*the holiday* adalah objek preposisi *during*, bukan subjek. Subjek: *the students*. Kata kerja: *visited*."],
      ["The price of these shoes **is** too high.", "Harga sepatu ini terlalu mahal.", "Subjek: *The price*. *these shoes* hanya objek preposisi *of*. Karena itu kata kerjanya *is* (tunggal), bukan *are*."],
      ["**There are** three cats under the table.", "Ada tiga kucing di bawah meja.", "Pola *There + be*. Karena *three cats* jamak, dipakai *are*."],
      ["With a small budget, **the team built** a useful app.", "Dengan dana yang kecil, tim itu membuat aplikasi yang berguna.", "*a small budget* adalah objek preposisi *with*. Subjek: *the team*. Kata kerja: *built*."]
    ],
    langkah: [
      "**Tutup dulu semua frasa preposisi** (in..., of..., with..., during...) di pikiranmu. Kata benda di dalamnya tidak dihitung sebagai subjek.",
      "**Cari kata kerja utama** yang menunjukkan waktu (is, was, works, built...). Ingat: V-ing dan to + V1 sendirian tidak dihitung.",
      "**Cari subjeknya**: kata benda yang 'melakukan' kata kerja itu, biasanya tepat sebelum kata kerja.",
      "**Tentukan apa yang hilang**: subjek, kata kerja, atau keduanya.",
      "**Coret opsi yang membuat dobel atau menggantung**: subjek sudah ada → coret opsi dengan *it/they*; kata kerja sudah ada → coret opsi dengan kata kerja lagi; coret opsi yang diawali *who/which/that/because* bila kalimat jadi tidak punya inti.",
      "**Baca ulang kalimat dengan jawabanmu.** Harus ada tepat satu subjek dan satu kata kerja utama."
    ],
    jebakan: [
      ["Objek preposisi dikira subjek", "*In the library ___ very quiet.* Opsi *is* terlihat cocok, tapi *the library* adalah objek preposisi *in*, jadi kalimat masih tanpa subjek. Yang benar misalnya *In the library, **everyone is** very quiet.*"],
      ["Subjek ganda (it/they)", "*The new bridge **it** connects two villages.* Salah, karena *The new bridge* sudah menjadi subjek. Hapus *it*: *The new bridge connects two villages.*"],
      ["V-ing dikira kata kerja utama", "*The children playing in the park.* Ini belum kalimat. Perlu kata kerja: *The children **are** playing in the park* atau *The children playing in the park **look** happy.*"],
      ["Kata penghubung membuat kalimat menggantung", "*Because the rain stopped.* Ada subjek dan kata kerja, tapi *because* membuatnya jadi anak kalimat yang tidak bisa berdiri sendiri. Opsi yang diawali *because, who, which, that* sering salah jika kalimat belum punya inti."],
      ["Kata kerja sebelum subjek setelah frasa tempat", "*On the hill **stands** an old house.* Kata kerja (*stands*) datang **sebelum** subjek (*an old house*). Subjeknya tetap ada, hanya posisinya terbalik. Jangan menambahkan *it*."]
    ],
    soal: [
      {
        q: "With its warm water and colorful fish, ___ many tourists every year.",
        o: ["the island attracts", "attracts", "the island attracting", "which the island attracts"],
        a: 0,
        steps: [
          "Tutup frasa preposisi *With its warm water and colorful fish*. Kata benda di dalamnya (*water, fish*) bukan subjek.",
          "Setelah koma belum ada subjek maupun kata kerja. Jadi kita butuh **subjek + kata kerja**.",
          "Coret B (*attracts*): hanya kata kerja, tanpa subjek. Coret C (*attracting*): V-ing bukan kata kerja utama. Coret D: *which* membuat klausa menggantung tanpa inti.",
          "Jawaban: **A. the island attracts** (subjek *the island* + kata kerja *attracts*)."
        ]
      },
      {
        q: "The number of students in the class ___ every year.",
        o: ["increasing", "increases", "to increase", "which increases"],
        a: 1,
        steps: [
          "Cari subjek: *The number*. Bagian *of students* dan *in the class* hanya frasa preposisi.",
          "Belum ada kata kerja utama, jadi kosong harus diisi kata kerja.",
          "Coret A (*increasing*) dan C (*to increase*) karena bukan kata kerja utama. Coret D karena *which* membuat klausa keterangan, dan kalimat tetap tanpa kata kerja utama.",
          "Jawaban: **B. increases**. Subjek *The number* tunggal, jadi kata kerja diberi *-s*."
        ]
      },
      {
        q: "___ more than two hundred islands in that national park.",
        o: ["There are", "There being", "Where are", "Many"],
        a: 0,
        steps: [
          "Lihat kalimat: tidak ada kata kerja sama sekali. *more than two hundred islands* adalah kata benda, *in that national park* frasa preposisi.",
          "Jadi kosong harus memberi kata kerja. Pola yang cocok untuk arti 'ada' adalah **There + be**.",
          "Coret B (*There being*): V-ing bukan kata kerja utama. Coret C (*Where are*): itu bentuk pertanyaan. Coret D (*Many*): tetap tanpa kata kerja.",
          "Jawaban: **A. There are** (jamak, karena *islands* jamak)."
        ]
      }
    ]
  },
  S2: {
    lg: [3, 4, 5, 13, 14],
    pelan: [
      "Ingat dulu aturan paling dasar: setiap kalimat butuh **subjek** (siapa/apa) dan **kata kerja utama** (melakukan apa). Contoh: *Tom **works** here.* Subjeknya Tom, kata kerjanya works.",
      "Sering kali penulis ingin **menambah keterangan** tentang subjek, tapi tidak mau membuat kalimat baru. Caranya ada tiga, dan ketiganya inti skill ini.",
      "**1. Appositive.** Keterangan berupa **kata benda** yang ditaruh di antara dua koma, tepat setelah benda yang dijelaskan. *Tom, **my neighbor**, works here.* Bagian *my neighbor* cuma 'nama lain' untuk Tom. Tidak ada kata kerja di dalamnya.",
      "**2. Reduced adjective clause (Longman Skill 13).** Kalimat panjang *The book **which is stored** in the library is old* bisa diringkas dengan membuang *which is*: *The book **stored** in the library is old.* Hasilnya kata kerja bentuk **-ing** atau **V3/-ed** yang menempel di belakang kata benda. Bentuk ini **bukan** kata kerja utama, hanya keterangan.",
      "**3. Reduced adverb clause (Longman Skill 14).** Keterangan waktu/alasan di awal kalimat juga bisa diringkas: *When it is **viewed** from space, the Earth looks blue* menjadi *When **viewed** from space, the Earth looks blue.* Syaratnya: subjek setelah koma harus benda yang memang 'dilihat' atau 'melakukan' aksi tadi.",
      "Kunci memilih **-ing atau -ed**: tanyakan 'benda ini **melakukan** atau **dikenai**?' Melakukan → **-ing** (aktif). Dikenai → **-ed/V3** (pasif). *The man **driving** the bus* (si pria yang menyetir) vs *The bus **driven** by the man* (bus yang disetir).",
      "Kenapa ini keluar di TOEFL? Karena keterangan tambahan membuat kalimat terlihat panjang dan rumit, sehingga kamu mudah lupa mana subjek dan mana kata kerja utama. Soal biasanya mengosongkan bagian keterangan itu atau kata kerja utamanya."
    ],
    istilah: [
      ["appositive", "keterangan tambahan berupa kata benda, diapit koma, tanpa kata kerja"],
      ["clause / klausa", "kelompok kata yang punya subjek + kata kerja sendiri"],
      ["reduced clause", "klausa yang diringkas: kata penghubung (which/who) dan 'be' dibuang"],
      ["present participle", "kata kerja bentuk -ing yang dipakai sebagai keterangan (arti aktif)"],
      ["past participle", "kata kerja bentuk ketiga/V3 atau -ed sebagai keterangan (arti pasif)"],
      ["dangling modifier", "keterangan di awal kalimat yang 'salah tempel' ke subjek yang bukan pelakunya"]
    ],
    ciri: [
      "**, kata benda ,** tanpa kata kerja → appositive. Contoh: *Tom, a famous poet, lives here.*",
      "**kata benda + V-ing + ...** → reduced clause aktif (= which/who + is + V-ing)",
      "**kata benda + V3 + by/in/...** → reduced clause pasif (= which/who + is/was + V3)",
      "**V3/V-ing/When + V3, + SUBJEK + kata kerja** → reduced adverb clause di awal kalimat",
      "Kalau sebelum/sesudah koma sudah ada **subjek + kata kerja utama lengkap**, bagian yang kosong biasanya cuma **keterangan** (appositive atau participle), bukan kalimat baru."
    ],
    contoh: [
      ["Jakarta, **the capital of Indonesia**, is very crowded.", "Jakarta, ibu kota Indonesia, sangat padat.", "*the capital of Indonesia* = appositive. Subjek: Jakarta. Kata kerja utama: is."],
      ["The students **sitting** in the front row are new.", "Para siswa yang duduk di barisan depan adalah siswa baru.", "*sitting* = ringkasan dari *who are sitting*. Siswa **melakukan** duduk → -ing. Kata kerja utama: are."],
      ["The letters **written** by my grandfather were found yesterday.", "Surat-surat yang ditulis kakekku ditemukan kemarin.", "*written* = ringkasan dari *which were written*. Surat **dikenai** tulis → V3. Kata kerja utama: were found."],
      ["**Built** in 1930, the bridge is still strong.", "Dibangun pada tahun 1930, jembatan itu masih kokoh.", "Yang dibangun adalah jembatan, dan subjek setelah koma memang *the bridge*. Benar."],
      ["**When cooked** slowly, the meat becomes soft.", "Jika dimasak perlahan, daging menjadi empuk.", "Ringkasan dari *When it is cooked*. Daging dikenai masak → *cooked*."]
    ],
    langkah: [
      "**Cari kata kerja utama dulu**, abaikan dulu bagian di antara koma. Kalau sudah ada kata kerja utama, berarti yang kosong hanya keterangan.",
      "**Lihat posisi kosongnya.** Diapit koma setelah kata benda → cari kata benda (appositive). Menempel di belakang kata benda tanpa koma → cari V-ing atau V3.",
      "**Tentukan aktif atau pasif**: benda melakukan → -ing, benda dikenai → V3. Kata *by* setelah kosong hampir selalu tanda pasif (V3).",
      "**Coret opsi yang menambah kata kerja kedua** seperti *is, are, was, it is, they are, which is* (kecuali kalimatnya memang belum punya kata kerja utama).",
      "**Untuk keterangan di awal kalimat**, cek subjek setelah koma: apakah dia yang melakukan/dikenai aksi? Kalau tidak cocok, kalimatnya salah.",
      "Cara cepat: baca kalimat tanpa bagian kosong. Kalau sudah lengkap, jawabannya pasti bentuk 'ringan' (kata benda, -ing, V3) dan **bukan** klausa lengkap."
    ],
    jebakan: [
      ["Opsi dengan 'it is / they are / is'", "Contoh: *Emily Dickinson, ___, wrote many poems.* Opsi *she was a poet* atau *was a poet* terdengar wajar, tapi membuat dua kata kerja dalam satu kalimat tanpa penghubung. Jawaban benar: *a poet*."],
      ["-ing dan -ed tertukar", "*The money ___ in the bank is safe.* Uang tidak bisa menyimpan, uang **disimpan** → *kept*, bukan *keeping*."],
      ["Mengira V-ing adalah kata kerja utama", "*The girl singing on stage.* Ini **belum** kalimat lengkap. *singing* hanya keterangan. Perlu kata kerja: *The girl singing on stage **is** my sister.*"],
      ["Dangling modifier", "*Discovered in 1930, astronomers named the planet Pluto.* Salah, karena yang ditemukan adalah Pluto, bukan para astronom. Benar: *Discovered in 1930, **Pluto** was named by...*"],
      ["V2 dan V3 yang sama bentuknya", "*found, built, made* bisa V2 (kata kerja utama) atau V3 (keterangan). Lihat apakah kalimat sudah punya kata kerja utama lain. Kalau sudah, *found* itu keterangan (V3)."]
    ],
    soal: [
      {
        q: "The Mona Lisa, ___ by Leonardo da Vinci, hangs in the Louvre Museum.",
        o: ["painted", "was painted", "it was painted", "painting"],
        a: 0,
        steps: [
          "Cari kata kerja utama: **hangs**. Subjeknya *The Mona Lisa*. Kalimat inti sudah lengkap: *The Mona Lisa hangs in the Louvre.*",
          "Jadi bagian kosong hanya keterangan. Coret B (*was painted*) dan C (*it was painted*) karena menambah kata kerja kedua.",
          "Sisa A (*painted*) dan D (*painting*). Lukisan **dikenai** lukis, dan ada kata *by* → pasif → **V3**.",
          "Jawaban: **A. painted** (ringkasan dari *which was painted*)."
        ]
      },
      {
        q: "___, the cheetah can run faster than any other land animal.",
        o: ["The cheetah is a wild cat", "A wild cat", "It is a wild cat", "Being wild cats"],
        a: 1,
        steps: [
          "Setelah koma sudah ada subjek (*the cheetah*) + kata kerja (*can run*). Kalimat inti lengkap.",
          "Jadi bagian kosong di awal hanya keterangan. Coret A dan C karena itu kalimat lengkap (punya *is*).",
          "D (*Being wild cats*) jamak, padahal cheetah tunggal, dan *being* tidak perlu.",
          "Jawaban: **B. A wild cat**, yaitu appositive yang menjelaskan *the cheetah*."
        ]
      },
      {
        q: "The scientists ___ the new vaccine received an international award.",
        o: ["developed", "who developing", "developing", "they developed"],
        a: 2,
        steps: [
          "Kata kerja utama: **received**. Subjek: *The scientists*.",
          "Kosong menempel di belakang kata benda, jadi kita butuh keterangan V-ing atau V3.",
          "Para ilmuwan **melakukan** pengembangan → aktif → **-ing**. A (*developed*) membuat kalimat terbaca 'para ilmuwan mengembangkan … menerima', dua kata kerja tanpa penghubung.",
          "B salah bentuk (*who developing* tanpa *are*), D menambah subjek baru. Jawaban: **C. developing**."
        ]
      }
    ]
  },
  S3: {
    lg: [9, 10],
    pelan: [
      "Ingat dulu apa itu **kata benda** (*noun*): kata untuk orang, benda, tempat, atau ide, seperti *book, Ani, idea*. Kata benda bisa menjadi **subjek** (di depan kata kerja) atau **objek** (di belakang kata kerja atau preposisi). Contoh: *I know **the answer**.* Di sini *the answer* adalah objek.",
      "Kadang posisi kata benda itu tidak diisi satu kata, tapi oleh sebuah **klausa**. **Klausa** = kelompok kata yang punya subjek dan kata kerja sendiri. Klausa yang berperan sebagai kata benda disebut **noun clause**. Contoh: *I know **what she wants**.* Bagian *what she wants* (apa yang dia inginkan) menempati posisi yang tadinya diisi *the answer*.",
      "**Noun clause selalu dibuka oleh kata penghubung (Longman Skill 9).** Kata penghubung ini disebut **connector**: *that, what, whether, if, why, how, when, where, who, which, whatever, whoever*. Pola dasarnya: **connector + subjek + kata kerja**. Contoh: *We don't know **where he lives**.* (Kami tidak tahu di mana dia tinggal.)",
      "Noun clause juga bisa menjadi **subjek** di awal kalimat. Contoh: ***What she said** surprised everyone.* (Apa yang dia katakan mengejutkan semua orang.) Kalimat ini punya **dua kata kerja**: *said* (milik noun clause) dan *surprised* (kata kerja utama). Ini boleh, karena *what* menjadi penghubungnya. Noun clause sebagai subjek dihitung **satu (tunggal)**, jadi kata kerja utamanya memakai bentuk tunggal seperti *is, was, remains*.",
      "**Connector sekaligus subjek (Longman Skill 10).** Kadang *what, who, whoever, whatever* tidak hanya menghubungkan, tapi juga **menjadi subjek** di dalam noun clause, sehingga langsung diikuti kata kerja. Contoh: *I don't know **who called** me.* Di sini *who* adalah pelaku *called*. Bandingkan dengan *I don't know **who she called*** (di sini *who* adalah objek, dan subjeknya *she*).",
      "**That atau what?** *That* dipakai jika klausa di belakangnya **sudah lengkap** dan artinya hanya 'bahwa': *I know **that** the shop is closed.* *What* dipakai jika di dalam klausa ada bagian yang **hilang** (subjek atau objek), artinya 'apa yang': *I know **what** you bought.* (bought apa? objeknya hilang, digantikan *what*).",
      "Aturan terakhir: di dalam noun clause, urutannya **seperti kalimat biasa** (subjek dulu, baru kata kerja), **bukan** seperti pertanyaan. Benar: *I wonder where **she is**.* Salah: *I wonder where **is she**.* Untuk arti 'apakah', pakai *whether* atau *if*. Boleh *whether or not*, tapi **tidak boleh** *if or not*."
    ],
    istilah: [
      ["noun / kata benda", "kata untuk orang, benda, tempat, atau ide; bisa menjadi subjek atau objek"],
      ["object / objek", "kata benda yang dikenai kata kerja; letaknya setelah kata kerja atau preposisi"],
      ["clause / klausa", "kelompok kata yang punya subjek + kata kerja sendiri"],
      ["noun clause", "klausa yang menempati posisi kata benda (sebagai subjek atau objek)"],
      ["connector / kata penghubung", "kata pembuka klausa: that, what, whether, if, why, how, when, where, who"],
      ["connector/subject", "kata penghubung yang sekaligus menjadi subjek klausa, misalnya *who* dalam *who called*"]
    ],
    ciri: [
      "**Connector + S + V + KATA KERJA UTAMA ...** → noun clause sebagai subjek. Contoh: ***Why he left** is a mystery.*",
      "**S + V + connector + S + V** → noun clause sebagai objek. Contoh: *She asked **how I came**.*",
      "**who/what/whoever/whatever + V** (langsung kata kerja) → connector sekaligus subjek. Contoh: ***Whoever finishes** first wins.*",
      "**that + klausa lengkap** (artinya 'bahwa'); **what + klausa yang kurang satu bagian** (artinya 'apa yang').",
      "Di dalam noun clause selalu **subjek sebelum kata kerja**, tidak pernah dibalik seperti pertanyaan.",
      "Noun clause sebagai subjek = **tunggal** → *is/was/remains/has*, bukan *are/were/remain/have*."
    ],
    contoh: [
      ["**What you need** is a good rest.", "Yang kamu butuhkan adalah istirahat yang cukup.", "*What you need* = noun clause sebagai subjek. Kata kerja utama: *is* (tunggal). Dipakai *what* karena *need* kehilangan objeknya."],
      ["**That the bus was late** made us angry.", "(Fakta) bahwa bus terlambat membuat kami marah.", "*That* + klausa lengkap (*the bus was late*). Noun clause menjadi subjek, kata kerja utama: *made*."],
      ["I don't remember **where I put my keys**.", "Aku tidak ingat di mana aku menaruh kunciku.", "Noun clause sebagai objek *remember*. Urutan biasa: *I put*, bukan *did I put*."],
      ["The teacher asked **whether we had finished the homework**.", "Guru bertanya apakah kami sudah menyelesaikan PR.", "*whether* = 'apakah' (jawabannya ya/tidak). Bisa juga diganti *if*."],
      ["Nobody knows **who broke the window**.", "Tidak ada yang tahu siapa yang memecahkan jendela.", "*who* sekaligus subjek dari *broke*, jadi langsung diikuti kata kerja tanpa subjek lain."],
      ["**Whoever arrives first** should open the door.", "Siapa pun yang datang pertama sebaiknya membuka pintu.", "*Whoever* = connector + subjek dari *arrives*. Kata kerja utama kalimat: *should open*."]
    ],
    langkah: [
      "**Hitung kata kerja** dalam kalimat. Kalau ada dua kata kerja (misalnya *said ... surprised*), pasti butuh satu connector untuk menghubungkannya.",
      "**Tentukan posisi kosong**: di awal sebelum klausa + kata kerja utama (noun clause sebagai subjek), atau setelah kata kerja seperti *know, ask, decide, explain* (noun clause sebagai objek).",
      "**Periksa klausa setelah kosong**: lengkap → *that* (bahwa) atau *whether/why/how/when/where* sesuai arti; kurang subjek atau objek → *what/who/whatever*.",
      "**Kalau setelah kosong langsung kata kerja**, pilih connector yang bisa menjadi subjek: *what, who, whoever, whatever*.",
      "**Coret opsi berurutan pertanyaan** (*where is he, why did they*) dan gabungan yang salah seperti *if or not, that what, that whether*.",
      "**Cek kata kerja utama** setelah noun clause subjek: harus tunggal (*is, was, remains*)."
    ],
    jebakan: [
      ["Urutan pertanyaan di dalam noun clause", "*Scientists want to know how old **is the rock**.* Salah. Benar: *how old **the rock is***. Di dalam noun clause, subjek selalu di depan kata kerja."],
      ["That dan what tertukar", "*___ he told me was not true.* *That he told me* salah, karena *told me* kehilangan objek (memberitahu apa?). Benar: ***What** he told me was not true.*"],
      ["Menambah 'it' setelah noun clause", "*What happened yesterday **it** was terrible.* Salah, karena *What happened yesterday* sudah menjadi subjek. Hapus *it*."],
      ["If or not", "*I am not sure **if or not** she will come.* Salah. Gunakan *whether or not she will come* atau *whether she will come*."],
      ["Kata kerja jamak setelah noun clause", "*How birds find their way **remain** unclear.* Salah, noun clause dihitung satu → ***remains***."]
    ],
    soal: [
      {
        q: "___ the museum will open on Sunday has not been confirmed.",
        o: ["Whether", "What", "Because", "It is"],
        a: 0,
        steps: [
          "Hitung kata kerja: *will open* dan *has not been confirmed*. Dua kata kerja → butuh satu connector.",
          "Kata kerja utama *has not been confirmed* tidak punya subjek, jadi bagian *___ the museum will open on Sunday* harus menjadi noun clause subjek.",
          "Klausa *the museum will open on Sunday* sudah lengkap, jadi coret B (*What*). Coret C (*Because*): membuat klausa keterangan, kata kerja utama tetap tanpa subjek. Coret D (*It is*): menambah kata kerja ketiga.",
          "Jawaban: **A. Whether** (= apakah). Artinya: apakah museum akan buka hari Minggu belum dipastikan."
        ]
      },
      {
        q: "___ caused the power outage last night is still unknown.",
        o: ["That", "What", "It", "The reason"],
        a: 1,
        steps: [
          "Ada dua kata kerja: *caused* dan *is*. Jadi butuh connector, dan yang kosong ada di awal → noun clause subjek.",
          "Setelah kosong langsung kata kerja *caused*, artinya connector harus sekaligus menjadi **subjek** dari *caused*.",
          "Coret C (*It*) dan D (*The reason*): tidak ada penghubung, jadi dua kata kerja bertabrakan. Coret A (*That*): *that* butuh klausa lengkap dengan subjek sendiri.",
          "Jawaban: **B. What** (apa yang menyebabkan listrik padam tadi malam masih belum diketahui)."
        ]
      },
      {
        q: "The guide explained ___ the ancient temple was built without modern tools.",
        o: ["how", "how was", "what", "how did"],
        a: 0,
        steps: [
          "Klausa utama: *The guide explained*. Bagian setelah kosong punya subjek *the ancient temple* + kata kerja *was built* → butuh connector noun clause objek.",
          "Klausanya sudah lengkap (tidak ada subjek/objek yang hilang), jadi coret C (*what*).",
          "Coret B (*how was*) dan D (*how did*): itu urutan pertanyaan dan membuat kata kerja dobel (*was ... was built*, *did ... was built*).",
          "Jawaban: **A. how** (bagaimana kuil kuno itu dibangun tanpa alat modern)."
        ]
      }
    ]
  },
  S4: {
    lg: [11, 12],
    pelan: [
      "**Adjective** (kata sifat) adalah kata yang menerangkan kata benda, misalnya *a **big** house*. Kadang keterangan untuk kata benda terlalu panjang untuk satu kata, jadi kita memakai satu klausa penuh. Klausa yang menerangkan kata benda disebut **adjective clause**. Dalam bahasa Indonesia, ini mirip bagian '**yang** ...'.",
      "Contoh: *The man **who lives next door** is a doctor.* (Pria **yang tinggal di sebelah** adalah dokter.) Bagian *who lives next door* menerangkan *the man*. Kata benda yang diterangkan itu disebut **antecedent**, dan adjective clause selalu menempel tepat di belakangnya.",
      "Adjective clause dibuka oleh **connector** khusus (sering disebut *relative pronoun*): **who** untuk orang, **which** untuk benda atau hewan, **that** untuk orang atau benda, **whom** untuk orang sebagai objek, dan **whose** untuk kepemilikan ('-nya'). Pilihan connector ditentukan dua hal: antecedent-nya orang atau benda, dan connector itu berperan sebagai apa di dalam klausa.",
      "**Connector sebagai subjek (Longman Skill 12).** *who, which, that* bisa menjadi **subjek** di dalam adjective clause, sehingga langsung diikuti kata kerja: *The bus **that goes** to Bogor is full.* (Bus yang menuju Bogor penuh.) Jangan menambahkan subjek lagi: *the bus that **it** goes* salah.",
      "**Connector sebagai objek (Longman Skill 11).** Kalau di dalam adjective clause sudah ada subjek lain, connector berperan sebagai **objek**. Polanya: **connector + subjek + kata kerja**. Contoh: *The cake **which my mother made** was delicious.* Kata kerja *made* kehilangan objeknya (membuat apa?), dan *which* mengisi tempat itu. Untuk orang sebagai objek dipakai **whom**: *the woman **whom** I met*. Jangan tambahkan objek lagi: *which my mother made **it*** salah.",
      "**Whose** berarti 'milik' atau '-nya', dan selalu diikuti kata benda: *the student **whose bag** was stolen* (siswa yang tasnya dicuri). Ada juga pola **preposisi + which/whom**: *the house **in which** I grew up* (rumah tempat aku dibesarkan), *the friend **with whom** I travel* (teman yang bersamanya aku bepergian). Pola ini dipakai jika klausa setelahnya sudah lengkap.",
      "Satu aturan penting: **that tidak boleh dipakai setelah koma**. Jika adjective clause diapit koma (keterangan tambahan untuk benda yang sudah jelas, seperti nama orang atau tempat), pakai *who* atau *which*: *Bali, **which** is famous for its beaches, ...* Ingat juga, adjective clause hanya keterangan, jadi kalimat tetap butuh kata kerja utama di luar klausa itu."
    ],
    istilah: [
      ["adjective / kata sifat", "kata yang menerangkan kata benda, misalnya *big, red, old*"],
      ["adjective clause", "klausa yang menerangkan kata benda; mirip '... yang ...' dalam bahasa Indonesia"],
      ["antecedent", "kata benda yang diterangkan; posisinya tepat sebelum who/which/that"],
      ["relative pronoun / connector", "pembuka adjective clause: who, whom, which, that, whose"],
      ["connector/subject", "who/which/that yang menjadi subjek di dalam klausa, langsung diikuti kata kerja"],
      ["whose", "penanda kepemilikan ('-nya'), selalu diikuti kata benda"]
    ],
    ciri: [
      "**orang + who/that + kata kerja** → connector sebagai subjek. Contoh: *the girl **who sings***",
      "**benda + which/that + kata kerja** → connector sebagai subjek. Contoh: *the phone **which rings***",
      "**kata benda + whom/which/that + subjek + kata kerja** → connector sebagai objek. Contoh: *the film **that we watched***",
      "**kata benda + whose + kata benda + kata kerja** → kepemilikan. Contoh: *the man **whose car** broke down*",
      "**kata benda + preposisi + which/whom + klausa lengkap** → contoh: *the city **in which** she lives*",
      "**, which ...** atau **, who ...** boleh setelah koma; **that** tidak pernah setelah koma."
    ],
    contoh: [
      ["The woman **who owns this shop** is very friendly.", "Wanita yang memiliki toko ini sangat ramah.", "Antecedent orang (*woman*), *who* menjadi subjek *owns*. Kata kerja utama kalimat: *is*."],
      ["I lost the umbrella **that you gave me**.", "Aku menghilangkan payung yang kamu berikan padaku.", "*that* adalah objek dari *gave* (subjeknya *you*). Jangan tulis *that you gave me it*."],
      ["The singer **whom we saw last night** comes from Medan.", "Penyanyi yang kami lihat tadi malam berasal dari Medan.", "Orang sebagai objek (*we saw* siapa?) → *whom*."],
      ["My neighbor, **whose dog barks every night**, never apologizes.", "Tetanggaku, yang anjingnya menggonggong setiap malam, tidak pernah minta maaf.", "*whose dog* = anjingnya (milik tetangga). Diapit koma, jadi tidak bisa memakai *that*."],
      ["Lake Toba, **which lies in North Sumatra**, is the largest lake in Indonesia.", "Danau Toba, yang terletak di Sumatra Utara, adalah danau terbesar di Indonesia.", "Benda + koma → *which*. *which* menjadi subjek *lies*. Kata kerja utama: *is*."],
      ["This is the room **in which the meeting will be held**.", "Ini ruangan tempat rapat akan diadakan.", "*the meeting will be held* sudah lengkap, jadi dipakai *in which* (= di dalamnya)."]
    ],
    langkah: [
      "**Cari kata kerja utama kalimat** dulu. Jika kosong berada di antara subjek dan kata kerja utama, kemungkinan besar itu adjective clause.",
      "**Lihat kata benda tepat sebelum kosong**: orang → who/whom/that/whose; benda → which/that/whose.",
      "**Lihat apa yang datang setelah kosong**: langsung kata kerja → connector subjek (*who/which/that*); subjek + kata kerja → connector objek (*whom/which/that*); kata benda + kata kerja → *whose*; klausa lengkap → *preposisi + which/whom*.",
      "**Cek koma**: kalau kosong tepat setelah koma, coret *that*.",
      "**Coret opsi yang menambah kata ganti dobel** seperti *which they, who he, that it*, dan coret *what* (bukan connector adjective clause)."
    ],
    jebakan: [
      ["Kata ganti dobel", "*The book which **it** is on the table is mine.* Salah, karena *which* sudah menjadi subjek. Benar: *The book which is on the table is mine.*"],
      ["That setelah koma", "*Jakarta, **that** is very crowded, ...* Salah. Setelah koma pakai *which*: *Jakarta, **which** is very crowded, ...*"],
      ["Who untuk benda, which untuk orang", "*the teacher **which** helped me* salah → *who*. *the bicycle **who** I bought* salah → *which* atau *that*."],
      ["What dipakai untuk menerangkan kata benda", "*the car **what** I want* salah. *what* tidak pernah menempel pada kata benda; pakai *that* atau *which*: *the car **that** I want*."],
      ["Who dan whose tertukar", "*the girl **who** brother is a pilot* salah, karena setelah kosong ada kata benda *brother* milik si gadis → *the girl **whose** brother is a pilot*."]
    ],
    soal: [
      {
        q: "The city library, ___ was built in 1950, will be renovated next year.",
        o: ["that", "which", "it", "who"],
        a: 1,
        steps: [
          "Kata kerja utama: *will be renovated*. Subjek: *The city library*. Bagian di antara koma adalah keterangan.",
          "Setelah kosong langsung kata kerja *was built*, jadi butuh connector yang menjadi **subjek** klausa.",
          "Coret C (*it*): tanpa penghubung, kalimat punya dua klausa yang bertabrakan. Coret D (*who*): perpustakaan adalah benda. Coret A (*that*): tidak boleh setelah koma.",
          "Jawaban: **B. which**."
        ]
      },
      {
        q: "The friend ___ I visited last week has moved to Surabaya.",
        o: ["whom", "whose", "which", "what"],
        a: 0,
        steps: [
          "Kata kerja utama: *has moved*. Subjek: *The friend* (orang).",
          "Setelah kosong ada subjek *I* + kata kerja *visited*, dan *visited* kehilangan objek (mengunjungi siapa?). Jadi butuh connector **objek** untuk orang.",
          "Coret C (*which*): untuk benda. Coret D (*what*): tidak bisa menerangkan kata benda. Coret B (*whose*): harus diikuti kata benda, padahal setelahnya *I*.",
          "Jawaban: **A. whom**."
        ]
      },
      {
        q: "The author ___ novels were translated into twenty languages will speak at the festival.",
        o: ["who", "whose", "which", "that his"],
        a: 1,
        steps: [
          "Kata kerja utama: *will speak*. Subjek: *The author*. Kosong membuka adjective clause yang menerangkan *author*.",
          "Setelah kosong ada kata benda *novels* + kata kerja *were translated*. *novels* adalah milik si penulis → butuh penanda kepemilikan.",
          "Coret A (*who*) dan C (*which*): tidak menunjukkan kepemilikan, dan klausanya jadi punya subjek dobel. Coret D (*that his*): bentuk dobel yang salah.",
          "Jawaban: **B. whose** (penulis yang novel-novelnya diterjemahkan ke dua puluh bahasa)."
        ]
      }
    ]
  },
  S5: {
    lg: [6, 7, 8],
    pelan: [
      "Kalimat yang punya **dua klausa** (dua pasang subjek + kata kerja) membutuhkan **kata penghubung** (*connector*). Tanpa penghubung, kalimat itu salah. Contoh salah: *I was tired, I went to bed.* Contoh benar: *I was tired, **so** I went to bed.*",
      "**1. Coordinate connector (Longman Skill 6).** Ini penghubung 'setara' yang menyambung dua klausa yang sama penting: **and** (dan), **but** (tetapi), **or** (atau), **so** (jadi/maka), **yet** (namun). Polanya: **Klausa 1 + koma + and/but/or/so/yet + Klausa 2**. Contoh: *The food was cheap, **but** it was delicious.* Penghubung ini selalu berada di **tengah**, di antara dua klausa.",
      "**2. Adverb connector waktu dan sebab (Longman Skill 7).** **Adverb clause** adalah klausa keterangan yang menjelaskan **kapan** atau **kenapa**. Penghubung waktu: *when, while, before, after, since* (sejak), *until, as soon as, once* (begitu), *by the time, whenever*. Penghubung sebab: *because, since* (karena), *as, now that*. Contoh: ***When** the bell rang, the students left.*",
      "Adverb clause boleh di **depan** atau di **belakang**. Kalau di depan, beri **koma** setelahnya: ***Because** it rained, we stayed home.* Kalau di belakang, biasanya tanpa koma: *We stayed home **because** it rained.* Bagian *because it rained* tidak bisa berdiri sendiri; ia selalu butuh klausa utama.",
      "**3. Adverb connector lain (Longman Skill 8).** Untuk **syarat**: *if* (jika), *unless* (kecuali jika = *if ... not*), *provided (that)* (asalkan), *in case* (berjaga-jaga kalau), *whether or not* (entah ... atau tidak). Untuk **pertentangan**: *although, even though, though* (meskipun), *while, whereas* (sedangkan). Contoh: ***Although** he was sick, he came to work.* / *You will fail **unless** you study.*",
      "**Hati-hati: connector vs preposisi.** Connector diikuti **subjek + kata kerja**. Preposisi seperti *despite, in spite of, because of, due to, during* diikuti **kata benda** saja. Bandingkan: ***Although** it was raining* vs ***Despite** the rain*; ***because** the road was closed* vs ***because of** the closed road*.",
      "**Kata transisi bukan penghubung.** *However, therefore, moreover, nevertheless* artinya mirip *but* atau *so*, tapi **tidak bisa** menyambung dua klausa hanya dengan koma. Pakai titik koma: *It was late; **however**, we kept working.* Aturan inti skill ini: **jumlah connector = jumlah klausa dikurangi satu**. Dua klausa → satu connector, tidak lebih dan tidak kurang."
    ],
    istilah: [
      ["clause / klausa", "kelompok kata dengan subjek + kata kerja sendiri"],
      ["main clause / klausa utama", "klausa yang bisa berdiri sendiri sebagai kalimat"],
      ["adverb clause", "klausa keterangan (waktu, sebab, syarat, pertentangan) yang tidak bisa berdiri sendiri"],
      ["coordinate connector", "penghubung setara di tengah dua klausa: and, but, or, so, yet"],
      ["adverb connector", "pembuka adverb clause: because, when, although, if, unless, whereas, dan lain-lain"],
      ["preposition / preposisi", "kata seperti despite, because of, during yang diikuti kata benda, bukan klausa"]
    ],
    ciri: [
      "**Klausa, and/but/or/so/yet klausa** → coordinate connector, selalu di tengah.",
      "**Connector + S + V, S + V** → adverb clause di depan, diberi koma.",
      "**S + V connector + S + V** → adverb clause di belakang, biasanya tanpa koma.",
      "**Despite / in spite of / because of / due to / during + kata benda** (tanpa kata kerja).",
      "**Klausa; however/therefore, klausa** → kata transisi butuh titik koma (atau titik).",
      "**2 klausa = 1 connector.** 3 klausa = 2 connector."
    ],
    contoh: [
      ["It was raining hard, **so** the match was postponed.", "Hujan turun deras, jadi pertandingan ditunda.", "Dua klausa disambung koma + *so* (coordinate connector)."],
      ["She wanted to call you, **but** her phone was dead.", "Dia ingin meneleponmu, tetapi ponselnya mati.", "*but* menunjukkan pertentangan antara dua klausa setara."],
      ["**As soon as** the plane landed, the passengers turned on their phones.", "Begitu pesawat mendarat, para penumpang menyalakan ponsel mereka.", "Adverb clause waktu di depan → pakai koma. Klausa utama: *the passengers turned on their phones*."],
      ["We bought extra water **because** the trip was long.", "Kami membeli air tambahan karena perjalanannya panjang.", "Adverb clause sebab di belakang, tanpa koma."],
      ["**Although** the hotel was old, the rooms were clean.", "Meskipun hotelnya tua, kamar-kamarnya bersih.", "Pertentangan + klausa (*the hotel was old*). Kalau mau memakai *Despite*, harus diubah menjadi kata benda: *Despite its age, ...*"],
      ["My brother likes coffee, **whereas** I prefer tea.", "Kakakku suka kopi, sedangkan aku lebih suka teh.", "*whereas* membandingkan dua hal yang berbeda."]
    ],
    langkah: [
      "**Hitung klausa**: berapa pasang subjek + kata kerja yang ada, termasuk yang mungkin dibawa oleh opsi.",
      "**Hitung connector yang sudah ada.** Ingat rumus: connector = klausa − 1. Kalau sudah cukup, jawaban tidak boleh berisi connector lagi; kalau kurang, jawaban harus berisi satu connector.",
      "**Lihat apa yang ada setelah kosong**: subjek + kata kerja → pilih connector (*although, because, when*); kata benda saja → pilih preposisi (*despite, because of, during*).",
      "**Pilih berdasarkan arti**: waktu (when, after, once), sebab (because, since), syarat (if, unless), pertentangan (although, whereas, but, yet).",
      "**Cek tanda baca**: koma di tengah dua klausa → *and/but/or/so/yet* atau adverb connector; titik koma → *however/therefore* + koma."
    ],
    jebakan: [
      ["Dua connector untuk dua klausa", "***Although** it was cold, **but** we swam.* Salah, karena dua klausa hanya butuh satu connector. Pilih salah satu: *Although it was cold, we swam* atau *It was cold, but we swam.*"],
      ["Despite + klausa", "***Despite** the road was wet, ...* Salah, *despite* hanya diikuti kata benda. Benar: ***Although** the road was wet, ...* atau ***Despite** the wet road, ...*"],
      ["However sebagai penghubung", "*The test was hard, **however** I passed.* Salah dalam tata bahasa formal. Benar: *The test was hard; however, I passed.* atau *The test was hard, but I passed.*"],
      ["Unless ditambah not", "*You cannot enter **unless** you **don't** have a ticket.* Artinya jadi terbalik. *unless* sudah berarti *if ... not*: *You cannot enter **unless** you have a ticket.*"],
      ["Adverb clause tanpa klausa utama", "***Because** the store was closed.* Ini belum kalimat lengkap. Adverb clause butuh klausa utama: *Because the store was closed, we went home.*"]
    ],
    soal: [
      {
        q: "___ the electricity went out, we finished dinner by candlelight.",
        o: ["During", "When", "Because of", "However"],
        a: 1,
        steps: [
          "Hitung klausa: *the electricity went out* dan *we finished dinner*. Dua klausa → butuh **satu connector**.",
          "Setelah kosong ada subjek + kata kerja (*the electricity went*), jadi butuh connector, bukan preposisi. Coret A (*During*) dan C (*Because of*).",
          "Coret D (*However*): kata transisi tidak bisa menyambung dua klausa dengan koma.",
          "Jawaban: **B. When** (ketika listrik padam, kami menyelesaikan makan malam dengan cahaya lilin)."
        ]
      },
      {
        q: "The concert tickets were expensive, ___ many people still bought them.",
        o: ["despite", "yet", "due to", "therefore"],
        a: 1,
        steps: [
          "Ada dua klausa: *The concert tickets were expensive* dan *many people still bought them*. Butuh satu connector setelah koma.",
          "Coret A (*despite*) dan C (*due to*): preposisi, harus diikuti kata benda, bukan klausa.",
          "Coret D (*therefore*): kata transisi butuh titik koma, dan artinya ('oleh karena itu') juga tidak cocok dengan *still*.",
          "Arti kalimat bertentangan (mahal, tapi tetap dibeli). Jawaban: **B. yet** (namun)."
        ]
      },
      {
        q: "Many students prefer studying at night, ___ others focus better in the early morning.",
        o: ["whereas", "in spite of", "however", "during"],
        a: 0,
        steps: [
          "Dua klausa: *Many students prefer studying at night* dan *others focus better in the early morning*. Butuh satu connector.",
          "Coret B (*in spite of*) dan D (*during*): preposisi, tidak bisa diikuti klausa.",
          "Coret C (*however*): tidak bisa menyambung dua klausa hanya dengan koma.",
          "Kalimat membandingkan dua kebiasaan yang berbeda. Jawaban: **A. whereas** (sedangkan)."
        ]
      }
    ]
  }
});
