// Materi lengkap skill TOEFL W1–W11 (skema: lihat data/materi-s1.js).
// Semua penjelasan, kalimat contoh, dan soal ditulis sendiri (bukan salinan buku).
window.TOEFL = window.TOEFL || {};
TOEFL.materi = Object.assign(TOEFL.materi || {}, {
  W1: {
    lg: [20, 21, 22, 23],
    pelan: [
      "Mulai dari dua istilah dulu. **Subjek** = siapa atau apa yang dibicarakan dalam kalimat. **Kata kerja (verb)** = apa yang dilakukan atau keadaannya. Dalam bahasa Inggris, subjek dan kata kerja harus **cocok** (bahasa kerennya *subject-verb agreement*).",
      "Cocok artinya begini: subjek **tunggal** (satu) memakai kata kerja tunggal, subjek **jamak** (banyak) memakai kata kerja jamak. Untuk waktu sekarang, kata kerja tunggal biasanya diberi **-s**: *The bird **sings**.* Kata kerja jamak tanpa -s: *The birds **sing**.* Hati-hati, ini kebalikan kata benda: kata benda jamak pakai -s, kata kerja tunggal yang pakai -s. Untuk *be*: tunggal = *is/was/has*, jamak = *are/were/have*.",
      "**Jebakan paling sering: keterangan di tengah.** Kalimat TOEFL suka menaruh keterangan di antara subjek dan kata kerja, misalnya *of the..., in the..., on the..., with the...* (ini disebut frasa preposisi). Contoh: *The **box** of old books **is** heavy.* Yang berat itu kotaknya (satu), bukan bukunya. Jadi pakai *is*, walau kata *books* berdiri tepat sebelum kata kerja.",
      "**Kata jumlah (Longman Skill 21).** Untuk *all of, most of, some of, half of, part of, a lot of*, kata kerjanya mengikuti kata benda **setelah of**. *Most of the **water** **is** dirty* (air = tidak bisa dihitung, dianggap tunggal). *Most of the **students** **are** here* (jamak). Tapi *each of, every one of, one of* selalu **tunggal**: *One of my friends **lives** in Bali.*",
      "**Kalimat terbalik (Longman Skill 22).** Kadang kata kerja datang **sebelum** subjek, misalnya setelah *There*, setelah keterangan tempat di awal kalimat, atau setelah kata seperti *Only once*. Contoh: *There **are** two cats on the roof.* Subjeknya *two cats* (di belakang), jadi pakai *are*. *On the hill **stands** an old church.* Subjeknya *an old church*, jadi *stands*.",
      "**Kata yang selalu tunggal (Longman Skill 23).** *everybody, everyone, everything, somebody, someone, anybody, anyone, nobody, no one, nothing, each + benda, every + benda*. Walaupun artinya 'banyak orang', tata bahasanya tunggal: *Everyone **is** happy.* Bukan *are*. Tambahan dari bank soal: *The number of...* = tunggal, *A number of...* (= banyak) = jamak, dan pada *neither...nor / either...or* kata kerja ikut subjek yang **paling dekat**."
    ],
    istilah: [
      ["subjek", "siapa/apa yang melakukan atau dibicarakan dalam kalimat"],
      ["subject-verb agreement", "kecocokan subjek dan kata kerja: tunggal dengan tunggal, jamak dengan jamak"],
      ["tunggal / singular", "satu benda, atau benda yang tidak bisa dihitung (water, money)"],
      ["jamak / plural", "lebih dari satu benda (books, students, people)"],
      ["frasa preposisi", "kelompok kata yang diawali of, in, on, at, with, for, dll. Kata benda di dalamnya BUKAN subjek"],
      ["inversi / kalimat terbalik", "kalimat yang kata kerjanya datang sebelum subjek (There are..., On the hill stands...)"]
    ],
    ciri: [
      "**Subjek + of/in/on/with ... + kata kerja** → coret bagian of/in/on/with, lalu cocokkan kata kerja dengan subjek di depan.",
      "**all/most/some/half of + benda** → kata kerja ikut benda setelah *of*. **each/one of + benda jamak** → kata kerja tunggal.",
      "**There + is/are + benda** atau **keterangan tempat + kata kerja + subjek** → lihat benda di belakang kata kerja.",
      "**everybody, everyone, nobody, something, each, every** → kata kerja tunggal (*is, was, has, V-s*).",
      "**The number of** → tunggal. **A number of** → jamak. **neither/either ... nor/or** → ikut subjek terdekat."
    ],
    contoh: [
      ["The keys to the front door **are** on the table.", "Kunci-kunci pintu depan ada di atas meja.", "Coret *to the front door*. Subjek inti: *keys* (jamak) → *are*. Salah umum: *is*, karena tergoda kata *door*."],
      ["Half of the cake **was** eaten by the children.", "Separuh kue dimakan oleh anak-anak.", "*Half of* → lihat benda setelah *of*: *the cake* (tunggal) → *was*. Kalau *Half of the cakes*, maka *were*."],
      ["Each of the rooms **has** a large window.", "Setiap kamar punya jendela besar.", "Subjeknya *each* (tunggal), bukan *rooms*. Jadi *has*, bukan *have*."],
      ["There **are** several mistakes in this letter.", "Ada beberapa kesalahan dalam surat ini.", "Subjek ada di belakang: *several mistakes* (jamak) → *are*. Salah umum: *There is several...*"],
      ["Nobody in my class **likes** the new schedule.", "Tidak ada seorang pun di kelasku yang suka jadwal baru.", "*Nobody* selalu tunggal → *likes* (pakai -s). Salah umum: *like*."],
      ["Neither my parents nor my brother **knows** the answer.", "Baik orang tuaku maupun kakakku tidak tahu jawabannya.", "Subjek terdekat dengan kata kerja: *my brother* (tunggal) → *knows*."]
    ],
    langkah: [
      "**Lihat apakah ada kata kerja yang digarisbawahi** (is/are, was/were, has/have, kata kerja ber-s atau tanpa -s). Kalau ada, curigai skill ini dulu.",
      "**Cari subjek intinya.** Coret semua bagian *of..., in..., with..., which/who...* yang ada di antara subjek dan kata kerja.",
      "**Tentukan tunggal atau jamak**, dengan mengingat aturan khusus: kata jumlah + of, each/every/everybody, There, the/a number of.",
      "**Cocokkan.** Tunggal → *is/was/has/V-s*. Jamak → *are/were/have/V1 tanpa s*.",
      "Kalau kata kerjanya cocok, baru periksa bagian bergaris lain (bentuk kata benda, kata yang hilang) sebelum memilih."
    ],
    jebakan: [
      ["Kata benda terdekat", "*The color of the flowers **are** bright* (salah). Yang cerah itu warnanya, bukan bunganya → *is*."],
      ["Everybody/everyone terasa jamak", "*Everyone in the village **know** him* (salah). Walau artinya banyak orang, *everyone* tunggal → *knows*."],
      ["Subjek di belakang kata kerja", "*There **is** many people outside* (salah) → *There are*. Juga: *In the box **were** a small ring* (salah) → *was*, karena subjeknya *a small ring*."],
      ["Each of / one of + jamak", "*One of the windows **are** broken* (salah). Subjeknya *one* → *is*."],
      ["The number vs a number", "*The number of cars **are** growing* (salah) → *is*. *A number of cars **is** parked here* (salah) → *are*."]
    ],
    soal: [
      {
        q: "The {A|collection} of old coins {B|that} belonged to my grandfather {C|are} now {D|kept} in a museum.",
        a: 2,
        fix: "'is' (bukan 'are')",
        steps: [
          "Ada kata kerja bergaris: *are* (C). Curigai subject-verb agreement.",
          "Cari subjek inti. Coret *of old coins that belonged to my grandfather*. Sisa: *The collection ... are kept*.",
          "*Collection* (satu koleksi) = tunggal. Kata *coins* dan *grandfather* hanya keterangan.",
          "Jadi C salah: harus **is** (*is now kept*). A, B, D sudah benar."
        ]
      },
      {
        q: "Everybody in the two {A|villages} {B|know} that the river {C|floods} {D|every} spring.",
        a: 1,
        fix: "'knows' (bukan 'know')",
        steps: [
          "Kata kerja bergaris: *know* (B) dan *floods* (C).",
          "Subjek untuk *know* adalah *Everybody* (coret *in the two villages*). *Everybody* selalu tunggal → butuh **knows**.",
          "Cek C: subjeknya *the river* (tunggal) → *floods* benar. A *villages* jamak benar karena *two*. D *every spring* benar.",
          "Jawaban: **B**, perbaikannya **knows**."
        ]
      },
      {
        q: "Near the top of the mountain {A|stand} an old stone tower {B|that} {C|was} built {D|centuries} ago.",
        a: 0,
        fix: "'stands' (bukan 'stand')",
        steps: [
          "Kalimat diawali keterangan tempat (*Near the top of the mountain*), lalu kata kerja *stand*. Ini kalimat terbalik: subjeknya ada di **belakang** kata kerja.",
          "Subjeknya: *an old stone tower* (satu menara) = tunggal.",
          "Tunggal → kata kerja waktu sekarang ber-s: **stands**. Jadi A salah.",
          "Cek sisanya: *that was built* (menara dibangun, tunggal) benar, *centuries ago* benar. Jawaban: **A**."
        ]
      }
    ]
  },
  W2: {
    lg: [24, 25, 26],
    pelan: [
      "**Paralel** artinya **sejajar** atau **seragam bentuknya**. Kalau kamu menyebut beberapa hal dalam satu daftar, semua anggota daftar harus memakai bentuk kata yang **sama jenisnya**: semua kata benda, atau semua kata sifat, atau semua kata kerja dengan bentuk yang sama.",
      "Bayangkan barisan seragam sekolah. Kalau tiga siswa pakai seragam putih dan satu siswa pakai kaos, dia langsung kelihatan beda. Di Written Expression, 'siswa berkaos' itulah jawaban yang salah. Contoh: *She is smart, kind, and **honesty**.* *smart* dan *kind* adalah kata sifat, tapi *honesty* kata benda. Harus *honest*.",
      "**Tempat 1: kata penghubung biasa (Longman Skill 24)**, yaitu *and, but, or*. Bandingkan bagian sebelum dan sesudah kata itu. *I like **swimming** and **reading**.* (dua-duanya -ing) Bukan *swimming and to read*.",
      "**Tempat 2: kata penghubung berpasangan (Longman Skill 25)**: *both ... and*, *either ... or*, *neither ... nor*, *not only ... but also*. Bagian setelah kata pertama harus sejajar dengan bagian setelah kata kedua. *She speaks **not only English but also French**.* (benda dengan benda). Pasangannya juga tidak boleh tertukar: *both ... **or*** itu salah, harus *both ... and*.",
      "**Tempat 3: perbandingan (Longman Skill 26)**, yaitu kalimat dengan *more ... than, less ... than, as ... as, the same as, different from*. Dua hal yang dibandingkan harus sebentuk. *Walking is healthier than **driving**.* (-ing dengan -ing), bukan *than to drive*.",
      "Kenapa ini mudah dikenali? Karena soalnya hampir selalu punya **koma berulang** dan kata **and/or** di ujung daftar, atau pasangan seperti *not only*. Begitu melihat tanda itu, langsung bandingkan bentuk tiap anggota daftar."
    ],
    istilah: [
      ["paralel / sejajar", "anggota dalam satu daftar atau perbandingan memakai jenis dan bentuk kata yang sama"],
      ["kata benda / noun", "nama benda, orang, tempat, ide (book, teacher, honesty)"],
      ["kata sifat / adjective", "kata yang menerangkan kata benda (smart, kind, honest)"],
      ["gerund (V-ing)", "kata kerja bentuk -ing yang dipakai seperti kata benda (swimming = kegiatan berenang)"],
      ["infinitive (to + V1)", "bentuk 'to' + kata kerja dasar (to swim, to read)"],
      ["paired conjunction", "kata penghubung berpasangan: both...and, either...or, neither...nor, not only...but also"]
    ],
    ciri: [
      "**A, B, and C** atau **A, B, or C** → A, B, C harus satu jenis (semua noun / adjective / V1 / V-ing / V2 / adverb).",
      "**both X and Y, either X or Y, neither X nor Y, not only X but also Y** → X dan Y sejajar, dan pasangannya tidak boleh tertukar.",
      "**X is more/less ... than Y**, **X is as ... as Y** → X dan Y sebentuk (V-ing dengan V-ing, to V1 dengan to V1, benda dengan benda).",
      "Bandingkan **anggota terakhir dengan anggota pertama**. Anggota yang 'beda sendiri' biasanya jawabannya."
    ],
    contoh: [
      ["The hotel room was clean, quiet, and **comfortable**.", "Kamar hotel itu bersih, tenang, dan nyaman.", "Tiga kata sifat. Salah umum: *and comfort* (kata benda) atau *and comfortably* (adverb)."],
      ["Every morning he runs, swims, and **lifts** weights.", "Setiap pagi dia lari, berenang, dan angkat beban.", "Tiga kata kerja bentuk sama (V-s). Salah umum: *and lifting weights*."],
      ["You can pay **either in cash or by card**.", "Kamu bisa bayar dengan tunai atau dengan kartu.", "*either* berpasangan dengan *or*. Salah umum: *either ... nor*, atau *either ... and*."],
      ["The film was **not only long but also boring**.", "Film itu bukan hanya panjang tapi juga membosankan.", "*long* dan *boring* sama-sama kata sifat. Salah umum: *not only long but also bored people*."],
      ["Learning a new skill is more useful than **watching** TV all day.", "Mempelajari keterampilan baru lebih berguna daripada menonton TV seharian.", "Perbandingan: *Learning* (-ing) vs *watching* (-ing). Salah umum: *than to watch*."]
    ],
    langkah: [
      "**Cari tanda paralel**: *and, but, or*, koma berulang, pasangan *both/either/neither/not only*, atau *than / as ... as*.",
      "**Tentukan jenis anggota pertama** (noun? adjective? V1? V-ing? adverb?).",
      "**Cek tiap anggota lain** satu per satu. Tandai yang bentuknya berbeda.",
      "**Untuk pasangan**, cek dua hal: pasangannya benar (both-and, either-or, neither-nor, not only-but also) dan isinya sejajar.",
      "**Nyatakan perbaikan**: ubah anggota yang beda supaya sama bentuknya dengan yang lain."
    ],
    jebakan: [
      ["Anggota terakhir yang 'kabur'", "*The job requires patience, creativity, and **to be careful*** (salah). Dua anggota pertama kata benda → *and care*."],
      ["Adjective vs adverb dalam daftar", "*He spoke slowly, clearly, and **polite*** (salah). Dua yang lain adverb → *politely*."],
      ["Pasangan tertukar", "*Neither the teacher **or** the students* (salah) → *nor*. *Both A **as well as** B* juga salah → *both A and B*."],
      ["Perbandingan tidak sebentuk", "*To travel by train is cheaper than **flying*** (kurang rapi untuk TOEFL). Sejajarkan: *Traveling ... than flying* atau *To travel ... than to fly*."]
    ],
    soal: [
      {
        q: "The new library is {A|bright}, {B|quiet}, and {C|comfortably} for {D|students}.",
        a: 2,
        fix: "'comfortable' (bukan 'comfortably')",
        steps: [
          "Ada daftar dengan koma dan *and*: *bright, quiet, and comfortably*. Tanda paralel.",
          "*bright* dan *quiet* adalah kata sifat yang menerangkan *the library* (setelah *is*).",
          "*comfortably* adalah adverb (ber -ly), beda sendiri. Harus kata sifat **comfortable**.",
          "D *students* benar (*for students*). Jawaban: **C**."
        ]
      },
      {
        q: "The volunteers {A|not only} cleaned the beach {B|but also} {C|planting} trees {D|along} the road.",
        a: 2,
        fix: "'planted' (bukan 'planting')",
        steps: [
          "Ada pasangan *not only ... but also*. Bagian setelah keduanya harus sejajar.",
          "Setelah *not only*: *cleaned* (V2, waktu lampau). Setelah *but also*: *planting* (V-ing). Tidak sejajar.",
          "Pasangannya sendiri (A dan B) sudah benar. D *along the road* juga benar.",
          "Jawaban: **C**, ubah menjadi **planted**."
        ]
      },
      {
        q: "{A|Riding} a bicycle to work is often {B|cheaper} than {C|to drive} a car {D|through} the city.",
        a: 2,
        fix: "'driving' (bukan 'to drive')",
        steps: [
          "Ada perbandingan *cheaper than*. Dua hal yang dibandingkan harus sebentuk.",
          "Hal pertama: *Riding a bicycle* (V-ing). Hal kedua: *to drive a car* (to + V1). Tidak sejajar.",
          "*cheaper* benar (comparative dari *cheap*), *through the city* benar.",
          "Jawaban: **C**, perbaikannya **driving**."
        ]
      }
    ]
  },
  W3: {
    lg: [27, 28, 29],
    pelan: [
      "Skill ini tentang **membandingkan**. Ada dua bentuk. **Comparative** = membandingkan **dua** hal ('lebih ... daripada'). **Superlative** = memilih satu dari **tiga atau lebih** ('paling ...').",
      "**Cara membentuk (Longman Skill 27).** Kata sifat pendek (1 suku kata, atau 2 suku kata berakhiran -y) diberi **-er / -est**: *tall → taller → the tallest*, *happy → happier → the happiest*. Kata sifat panjang memakai **more / the most**: *beautiful → more beautiful → the most beautiful*. **Jangan dobel**: *more taller* atau *the most tallest* itu salah.",
      "Hafalkan yang tidak beraturan: *good → better → the best*, *bad → worse → the worst*, *far → farther/further → the farthest*, *little → less → the least*, *many/much → more → the most*.",
      "**Cara memakai (Longman Skill 28).** Comparative biasanya ditemani **than**: *Ani is taller **than** Budi.* Superlative biasanya ditemani **the** dan keterangan kelompok seperti *in the world, of all, in the class*: *Ani is **the tallest** student **in** the class.* Kalau ada *of all / in the world*, jangan pakai comparative.",
      "**Pola khusus (Longman Skill 29): the -er, the -er.** Artinya 'semakin ..., semakin ...'. *The more you read, the more you learn.* *The harder you study, the better your score.* Kedua bagian harus memakai **the + comparative**. Salah umum: *The most you read...* atau lupa *the* di bagian kedua.",
      "Satu jebakan lagi dari bank soal: perbandingan harus **logis**, yaitu membandingkan hal yang setara. *The weather in Bandung is cooler than **that in** Jakarta* (cuaca vs cuaca), bukan *cooler than Jakarta* (cuaca vs kota)."
    ],
    istilah: [
      ["comparative", "bentuk 'lebih': -er atau more (taller, more beautiful), dipakai untuk 2 hal"],
      ["superlative", "bentuk 'paling': the -est atau the most (the tallest, the most beautiful), untuk 3 hal atau lebih"],
      ["suku kata", "bagian bunyi dalam kata. tall = 1 suku kata, hap-py = 2, beau-ti-ful = 3"],
      ["irregular", "tidak beraturan, harus dihafal (good-better-best)"],
      ["double comparative", "pola 'the -er ..., the -er ...' = semakin ..., semakin ..."]
    ],
    ciri: [
      "**-er / more + than** → comparative. Kalau ada *than*, bentuknya harus comparative (bukan *as*, bukan superlative).",
      "**the + -est / the most + in/of ...** → superlative. *one of the + superlative + benda jamak*.",
      "**more + kata-er** atau **most + kata-est** → salah karena dobel.",
      "**The + comparative ..., the + comparative ...** → pola 'semakin ..., semakin'.",
      "Kata sifat pendek dengan *more* (*more cheap, more hot*) → biasanya salah, harus *cheaper, hotter*."
    ],
    contoh: [
      ["My new phone is **lighter** than my old one.", "Ponsel baruku lebih ringan daripada yang lama.", "*light* pendek → *lighter*. Salah umum: *more light* atau *more lighter*."],
      ["This is **the most interesting** book I have ever read.", "Ini buku paling menarik yang pernah kubaca.", "*interesting* panjang → *the most interesting*. Salah umum: *the interestingest* atau *the more interesting*."],
      ["Her second test score was much **better** than the first.", "Nilai tes keduanya jauh lebih baik daripada yang pertama.", "*good* tidak beraturan → *better*. Salah umum: *more good* atau *gooder*."],
      ["Mount Everest is **the highest** mountain in the world.", "Gunung Everest adalah gunung tertinggi di dunia.", "Ada *in the world* → superlative. Salah umum: *the higher mountain in the world*."],
      ["**The faster** you drive, **the more dangerous** the trip becomes.", "Semakin cepat kamu menyetir, semakin berbahaya perjalanannya.", "Pola *the -er, the -er*. Salah umum: *The fastest you drive...* atau *...more dangerous the trip* tanpa *the*."]
    ],
    langkah: [
      "**Cari kata bandingan bergaris**: -er, -est, more, most, than, the ... the.",
      "**Cek bentuknya**: kata pendek pakai -er/-est, kata panjang pakai more/most, tidak boleh dobel, kata irregular sesuai hafalan.",
      "**Cek pemakaiannya**: ada *than* → comparative. Ada *in/of the group* → superlative dengan *the*.",
      "**Cek pola 'the ..., the ...'**: dua-duanya harus *the + comparative*.",
      "**Cek logika**: yang dibandingkan setara? Kalau tidak, butuh *that of / those of*."
    ],
    jebakan: [
      ["Bentuk dobel", "*She is **more smarter** than me* (salah) → *smarter*."],
      ["Than dengan superlative", "*This road is **the longest than** that one* (salah) → *longer than*."],
      ["Lupa 'the' pada superlative", "*It is **highest** building in the city* (salah) → *the highest*."],
      ["Most di pola semakin", "*The **most** you practice, the better you get* (salah) → *The more*."],
      ["Perbandingan tidak setara", "*The price of rice is higher than **last year*** (kurang logis) → *than that of last year* atau *than it was last year*."]
    ],
    soal: [
      {
        q: "This year's harvest was {A|more good} than last year's, {B|thanks to} the {C|heavy} {D|rains}.",
        a: 0,
        fix: "'better' (bukan 'more good')",
        steps: [
          "Ada *than* → kalimat ini memakai comparative. Cek bentuk comparative-nya.",
          "*good* adalah kata tidak beraturan: *good → better → the best*. Jadi *more good* salah.",
          "*thanks to* (berkat), *heavy rains* (hujan lebat) sudah benar.",
          "Jawaban: **A**, perbaikannya **better**."
        ]
      },
      {
        q: "Of all the planets {A|in} the solar system, Jupiter {B|has} {C|the stronger} {D|magnetic} field.",
        a: 2,
        fix: "'the strongest' (bukan 'the stronger')",
        steps: [
          "Ada *Of all the planets* → membandingkan banyak planet (lebih dari dua).",
          "Untuk tiga atau lebih wajib superlative: *the strongest*. *the stronger* adalah comparative.",
          "*in the solar system*, *has* (Jupiter tunggal), *magnetic field* sudah benar.",
          "Jawaban: **C**, ubah menjadi **the strongest**."
        ]
      },
      {
        q: "The {A|longer} you practice a language, {B|the} {C|more easy} it {D|becomes} to speak.",
        a: 2,
        fix: "'easier' (bukan 'more easy')",
        steps: [
          "Pola *The longer ..., the ...* = 'semakin lama ..., semakin ...'. Kedua bagian butuh *the + comparative*.",
          "Bagian pertama *The longer* benar. Bagian kedua ada *the* (B) benar.",
          "*easy* adalah kata 2 suku kata berakhiran -y → comparative-nya *easier*, bukan *more easy*.",
          "*becomes* cocok dengan subjek *it*. Jawaban: **C**, perbaikannya **easier**."
        ]
      }
    ]
  },
  W4: {
    lg: [30, 31, 32, 33, 34, 35, 36],
    pelan: [
      "Dalam bahasa Indonesia, kata kerja tidak berubah bentuk: kemarin *makan*, besok *makan*. Dalam bahasa Inggris, kata kerja **berubah bentuk**. Kita pakai singkatan ini: **V1** = bentuk dasar (*go, write*), **V2** = bentuk lampau (*went, wrote*), **V3** = bentuk ketiga/past participle (*gone, written*), **V-ing** (*going, writing*).",
      "**Aturan 1: lihat kata di depannya.** Kata bantu menentukan bentuk kata kerja berikutnya. Setelah **have/has/had** → **V3** (Longman Skill 30): *has **written***, bukan *has wrote*. Setelah **be** (is, are, was, were, been) → **V-ing** (sedang) atau **V3** (dikenai) (Skill 31): *is **writing*** / *was **written***. Setelah **will, would, can, could, may, might, must, should** (disebut modal) → **V1** (Skill 32): *can **write***, bukan *can writes* atau *can writing*.",
      "**Aturan 2: jaga waktu tetap konsisten (Skill 33).** Kalau satu bagian kalimat bercerita tentang masa lalu, bagian lain yang terjadi bersamaan biasanya juga masa lalu. *When I **arrived**, she **was** cooking.* Bukan *she is cooking*. Tapi kalau memang ada dua waktu berbeda, boleh dicampur: *I **know** that he **left** yesterday.*",
      "**Aturan 3: have vs had (Skill 34).** *have/has + V3* (present perfect) menghubungkan masa lalu dengan **sekarang**. *had + V3* (past perfect) berarti 'sudah lebih dulu' sebelum kejadian lain di **masa lalu**. *The train **had left** when we arrived.* Jadi jangan pakai *had* dalam kalimat yang lainnya waktu sekarang.",
      "**Aturan 4: kata keterangan waktu (Skill 35).** *yesterday, last year, in 1990, ago* → **V2** (simple past). *since 2010, for three years (sampai sekarang), already, recently* → **have/has + V3**. *I **have lived** here since 2015.* Bukan *I lived here since 2015*.",
      "**Aturan 5: will vs would (Skill 36).** *will* berpasangan dengan waktu sekarang, *would* dengan waktu lampau. *She **says** she **will** come.* / *She **said** she **would** come.* Begitu juga pengandaian: *If I **had** money, I **would** buy it.* dan *If I **had had** money, I **would have bought** it.*"
    ],
    istilah: [
      ["V1 / V2 / V3", "bentuk dasar / lampau / bentuk ketiga (write - wrote - written)"],
      ["modal", "kata bantu will, would, can, could, may, might, must, should. Selalu diikuti V1"],
      ["present perfect", "have/has + V3: kejadian lampau yang masih terhubung dengan sekarang"],
      ["past perfect", "had + V3: kejadian yang sudah terjadi lebih dulu sebelum kejadian lampau lain"],
      ["tense", "bentuk kata kerja yang menunjukkan waktu (sekarang, lampau, akan datang)"],
      ["irregular verb", "kata kerja yang V2/V3-nya tidak memakai -ed, harus dihafal (go-went-gone)"]
    ],
    ciri: [
      "**have/has/had + ___** → harus **V3**. **be + ___** → **V-ing** atau **V3**. **modal + ___** → **V1**. **to + ___** → **V1**.",
      "**yesterday / ago / last ... / in + tahun lampau** → **V2**. **since / for + sampai sekarang** → **have/has + V3**.",
      "**said / told / thought (lampau)** → pasangannya **would**, bukan *will*.",
      "**When/While + lampau** → kejadian lain di kalimat yang sama juga lampau (*was, were, V2*).",
      "**If + had + V3** → **would have + V3**. **If + V2** → **would + V1**."
    ],
    contoh: [
      ["She has **taken** the medicine already.", "Dia sudah minum obatnya.", "*has* → V3. *take-took-taken*. Salah umum: *has took*."],
      ["The children are **playing** in the yard now.", "Anak-anak sedang bermain di halaman sekarang.", "*are* + V-ing untuk 'sedang'. Salah umum: *are play*."],
      ["You should **drink** more water every day.", "Kamu sebaiknya minum lebih banyak air setiap hari.", "Modal *should* → V1. Salah umum: *should drinks* atau *should drinking*."],
      ["We **have known** each other since 2018.", "Kami sudah saling kenal sejak 2018.", "*since 2018* (sampai sekarang) → present perfect. Salah umum: *We knew each other since 2018*."],
      ["The bus **had** already **left** when I reached the station.", "Bus sudah berangkat ketika aku sampai di stasiun.", "Bus berangkat lebih dulu dari aku sampai, dua-duanya lampau → *had left*. Salah umum: *has already left*."],
      ["He promised that he **would** help me.", "Dia berjanji akan membantuku.", "*promised* lampau → *would*. Salah umum: *will help*."]
    ],
    langkah: [
      "**Lihat kata kerja bergaris** dan kata **tepat sebelumnya**: have/had? be? modal? to? Cocokkan bentuknya (V3, V-ing/V3, V1, V1).",
      "**Cari kata keterangan waktu** di kalimat (yesterday, since, ago, now, last year) dan cocokkan tense-nya.",
      "**Cek konsistensi**: apakah bagian lain kalimat berbicara tentang lampau atau sekarang? *will/would*, *have/had* harus ikut.",
      "**Hafalan irregular**: curigai kata seperti *began/begun, wrote/written, went/gone, rose/risen, took/taken*. Apakah posisinya butuh V2 atau V3?",
      "**Nyatakan perbaikan** dengan bentuk yang tepat."
    ],
    jebakan: [
      ["V2 dan V3 tertukar", "*She has **went** home* (salah) → *has gone*. *He **gone** to school yesterday* (salah) → *went*."],
      ["Modal + -s atau -ing", "*He can **speaks** Japanese* (salah) → *can speak*. Modal tidak pernah diikuti -s atau -ing."],
      ["Since dengan simple past", "*It **rained** since this morning* (salah) → *has rained / has been raining*."],
      ["Will dalam cerita lampau", "*He told me he **will** come* (salah) → *would*."],
      ["To + V-ing", "*I want to **buying** a car* (salah) → *to buy*. Hati-hati: ada beberapa *to* yang memang preposisi (*look forward to meeting*), tapi itu pengecualian."]
    ],
    soal: [
      {
        q: "My brother {A|has} {B|wrote} three letters to the {C|company}, but {D|nobody} has answered.",
        a: 1,
        fix: "'written' (bukan 'wrote')",
        steps: [
          "Kata kerja bergaris: *has* (A) dan *wrote* (B). Lihat kata sebelum *wrote*: *has*.",
          "Setelah *has* wajib **V3**. *write - wrote - written*. *wrote* adalah V2, jadi salah.",
          "*company* dan *nobody* (tunggal, cocok dengan *has answered*) benar.",
          "Jawaban: **B**, perbaikannya **written**."
        ]
      },
      {
        q: "When the {A|storm} {B|hit} the town last night, most families {C|are} sleeping {D|soundly}.",
        a: 2,
        fix: "'were' (bukan 'are')",
        steps: [
          "Ada keterangan waktu *last night* → seluruh cerita terjadi di masa lalu.",
          "*hit* (V2 dari *hit*, bentuknya sama) benar untuk masa lalu.",
          "*are sleeping* adalah waktu sekarang, tidak konsisten. Kejadian sedang tidur di masa lalu → *were sleeping*.",
          "*soundly* (nyenyak) adverb yang benar. Jawaban: **C**, ubah menjadi **were**."
        ]
      },
      {
        q: "The manager said that she {A|will} {B|call} the {C|customers} {D|the next day}.",
        a: 0,
        fix: "'would' (bukan 'will')",
        steps: [
          "Kata kerja utama *said* adalah lampau.",
          "Rencana yang diucapkan di masa lalu memakai **would**, bukan *will*. Kata *the next day* (keesokan harinya) juga khas cerita lampau.",
          "Setelah *would* tetap V1 → *call* benar. *the customers* benar.",
          "Jawaban: **A**, perbaikannya **would**."
        ]
      }
    ]
  },
  W5: {
    lg: [37, 38],
    pelan: [
      "Ada dua cara menceritakan satu kejadian. **Aktif**: subjeknya **melakukan**. *My mother **cooked** the rice.* (Ibu memasak nasi.) **Pasif**: subjeknya **dikenai** atau 'di-...'. *The rice **was cooked** by my mother.* (Nasi dimasak oleh ibu.)",
      "**Rumus pasif hanya satu: BE + V3** (Longman Skill 37). *be* bisa berbentuk *is, am, are, was, were, be, been, being*. Contoh: *is made, are sold, was built, has been eaten, will be done, must be finished*. Dua bagian ini wajib ada dua-duanya.",
      "Kesalahan bentuk yang sering muncul: (1) **be hilang**: *The house built in 1990* sebagai kalimat utuh (harus *was built*); (2) **bukan V3**: *was build, is write*; (3) **pakai V-ing**: *was building by* padahal maksudnya 'dibangun'; (4) **lupa been**: *has made by* (harus *has been made*).",
      "**Kapan aktif, kapan pasif? (Longman Skill 38).** Tanyakan: 'Apakah subjek ini **bisa melakukan** aksinya?' *The letter wrote...* Surat tidak bisa menulis, jadi harus pasif: *The letter **was written***. *The teacher wrote...* Guru bisa menulis, jadi aktif. Perhatikan juga apakah ada objek setelah kata kerja: kalimat pasif biasanya **tidak** punya objek langsung setelah kata kerja.",
      "Petunjuk kuat: kata **by + pelaku** (*by the police, by Edison*) hampir selalu berarti kata kerja sebelumnya harus pasif."
    ],
    istilah: [
      ["aktif", "subjek melakukan aksi (Rina opened the door)"],
      ["pasif", "subjek dikenai aksi, artinya 'di-...' (The door was opened)"],
      ["be", "kata bantu is/am/are/was/were/be/been/being"],
      ["V3 / past participle", "bentuk ketiga kata kerja (opened, written, built)"],
      ["pelaku / agent", "yang melakukan aksi pada kalimat pasif, biasanya setelah 'by'"]
    ],
    ciri: [
      "**be + V3** = pasif yang benar. **be + V1** atau **be + V2** (yang beda dari V3) → salah.",
      "**benda mati/hasil + kata kerja aktif** (*The bridge built..., The cake ate...*) → curigai harus pasif.",
      "**... by + orang/pelaku** → kata kerja sebelumnya biasanya pasif.",
      "**has/have/had + V3 + by** → curigai kurang *been* (*has been made by*).",
      "**modal + be + V3** → pasif setelah modal (*must be signed, can be seen*)."
    ],
    contoh: [
      ["English **is spoken** in many countries.", "Bahasa Inggris dipakai di banyak negara.", "Bahasa tidak bisa berbicara → pasif *is + spoken*. Salah umum: *is speak* atau *speaks in many countries*."],
      ["The thief **was caught** by the police last night.", "Pencuri itu ditangkap polisi tadi malam.", "Ada *by the police* → pasif. Salah umum: *The thief caught by the police* (be hilang)."],
      ["The report **has been finished**.", "Laporannya sudah diselesaikan.", "Present perfect pasif = *has been + V3*. Salah umum: *has finished* (berarti laporan yang menyelesaikan)."],
      ["These forms **must be signed** before Friday.", "Formulir ini harus ditandatangani sebelum Jumat.", "Modal + *be* + V3. Salah umum: *must signed* atau *must be sign*."],
      ["The workers **built** the bridge in two years.", "Para pekerja membangun jembatan itu dalam dua tahun.", "Pekerja bisa membangun, dan ada objek *the bridge* → aktif. Salah umum: *were built the bridge*."]
    ],
    langkah: [
      "**Lihat subjeknya**: orang/pelaku atau benda yang dikenai? Tanyakan 'bisakah dia melakukan ini?'",
      "**Lihat setelah kata kerja**: ada objek (aktif) atau ada *by + pelaku* (pasif)?",
      "**Kalau harus pasif**, cek rumus: ada *be*? Kata kerjanya V3 (bukan V1, V2, atau V-ing)? Setelah have/has/had ada *been*?",
      "**Kalau harus aktif**, pastikan tidak ada *be* yang tidak perlu.",
      "**Nyatakan perbaikan**: tambahkan *be/been*, ganti ke V3, atau ubah ke aktif."
    ],
    jebakan: [
      ["Be yang hilang", "*The museum opened by the mayor in 2001* (jika ini kata kerja utama, salah) → *was opened*."],
      ["V2 bukan V3", "*The window was **broke*** (salah) → *was broken*. *break-broke-broken*."],
      ["V-ing padahal dikenai", "*The new road is **building** by the city* (salah) → *is being built* atau *was built*."],
      ["Lupa been", "*The results have **announced** by the school* (salah) → *have been announced*."]
    ],
    soal: [
      {
        q: "The {A|bridge} across the river {B|was} {C|build} {D|in} 1985.",
        a: 2,
        fix: "'built' (bukan 'build')",
        steps: [
          "Subjek: *The bridge*. Jembatan tidak bisa membangun → harus pasif.",
          "Rumus pasif: be + V3. Sudah ada *was* (B), benar.",
          "*build* adalah V1. V3-nya *built* (*build-built-built*). Jadi C salah.",
          "*in 1985* benar. Jawaban: **C**, perbaikannya **built**."
        ]
      },
      {
        q: "The letters {A|were} {B|delivering} to the wrong {C|address} {D|yesterday}.",
        a: 1,
        fix: "'delivered' (bukan 'delivering')",
        steps: [
          "Subjek: *The letters*. Surat tidak bisa mengantar, surat **diantar** → pasif.",
          "Pasif = be + V3. Ada *were* (benar, jamak, lampau karena *yesterday*).",
          "Tapi setelahnya *delivering* (V-ing) yang berarti surat sedang mengantar. Harus V3 **delivered**.",
          "Jawaban: **B**."
        ]
      },
      {
        q: "Because the director {A|is} sick, the meeting {B|has postponed} {C|until} {D|next week}.",
        a: 1,
        fix: "'has been postponed' (bukan 'has postponed')",
        steps: [
          "Subjek bagian kedua: *the meeting*. Rapat tidak bisa menunda dirinya sendiri, rapat **ditunda** → pasif.",
          "Rumus present perfect pasif: *has + been + V3*. *has postponed* kurang *been*, artinya rapat yang menunda sesuatu.",
          "A *is sick* benar (direktur tunggal). *until next week* benar.",
          "Jawaban: **B**, perbaikannya **has been postponed**."
        ]
      }
    ]
  },
  W6: {
    lg: [39, 40, 41, 42],
    pelan: [
      "Skill ini tentang **kata benda (noun)**, yaitu nama benda, orang, tempat, atau ide. Bahasa Indonesia membuat jamak dengan mengulang kata (*buku-buku*) atau tidak menandainya sama sekali. Bahasa Inggris **wajib** menandai jamak, biasanya dengan **-s/-es**: *one book, two books*.",
      "**Tunggal atau jamak? (Longman Skill 39).** Lihat kata penanda di depan kata benda. Penanda tunggal: *a, an, one, each, every, another, this, that*. Penanda jamak: *two, three, many, several, a few, few, both, these, those, various, a number of*. *Every **student*** (bukan *students*), *several **students*** (bukan *student*). Ingat juga *one of the + jamak*: *one of the **students***.",
      "**Bisa dihitung atau tidak? (Longman Skill 40).** **Countable** = bisa dihitung satu, dua, tiga (*apple, chair, idea*). **Uncountable** = tidak bisa dihitung langsung, tidak punya bentuk jamak (*water, information, advice, money, furniture, equipment, homework, research, knowledge, news*). Jadi *informations* dan *advices* itu salah. Pasangan kata: *many/few/a few + countable jamak*, sedangkan *much/little/a little/a great deal of + uncountable*.",
      "**Jamak tidak beraturan (Longman Skill 41).** Beberapa kata jamaknya tidak memakai -s: *child-children, man-men, woman-women, foot-feet, tooth-teeth, mouse-mice*. Dari bahasa Latin/Yunani: *phenomenon-phenomena, criterion-criteria, datum-data, bacterium-bacteria, analysis-analyses, crisis-crises, thesis-theses*. Ada juga yang sama bentuknya: *species, sheep, deer, fish*.",
      "**Orang atau bidang/benda? (Longman Skill 42).** Banyak kata punya versi 'orang' dan versi 'bidang/hal'. *science* (ilmu) vs *scientist* (ilmuwan), *economy/economics* vs *economist*, *art* vs *artist*, *photography* vs *photographer*, *invention* vs *inventor*. Cek arti kalimat: yang dibutuhkan orang atau halnya?"
    ],
    istilah: [
      ["noun / kata benda", "nama benda, orang, tempat, atau ide"],
      ["countable", "kata benda yang bisa dihitung, punya bentuk tunggal dan jamak (book - books)"],
      ["uncountable", "kata benda yang tidak bisa dihitung langsung, tanpa bentuk jamak (water, advice)"],
      ["irregular plural", "jamak tidak beraturan (child - children, criterion - criteria)"],
      ["penanda jumlah", "kata di depan benda yang memberi tahu tunggal/jamak (a, every, many, several, these)"]
    ],
    ciri: [
      "**a/an/one/each/every/another/this/that + benda** → benda **tunggal**.",
      "**many/several/few/a few/both/these/those/two... + benda** → benda **jamak**. *one of the + jamak*.",
      "**information, advice, equipment, furniture, homework, research, knowledge, news** → tidak pernah diberi -s.",
      "**much/little/a great deal of** → hanya untuk uncountable. **many/few/a number of** → hanya untuk countable jamak.",
      "Kata benda bergaris tentang **orang** atau **bidang**? (science/scientist, art/artist)."
    ],
    contoh: [
      ["I have visited several **cities** in Java.", "Aku sudah mengunjungi beberapa kota di Jawa.", "*several* → jamak. Salah umum: *several city*."],
      ["Every **child** in the village goes to school.", "Setiap anak di desa itu bersekolah.", "*every* → tunggal. Salah umum: *every children*."],
      ["The officer gave us useful **information** about the trip.", "Petugas memberi kami informasi berguna tentang perjalanan itu.", "*information* uncountable. Salah umum: *informations* atau *an information*."],
      ["These **data** were collected over five years.", "Data ini dikumpulkan selama lima tahun.", "*data* jamak dari *datum* (gaya TOEFL), cocok dengan *these* dan *were*."],
      ["My aunt is a famous **photographer**.", "Bibiku seorang fotografer terkenal.", "*a famous ___* tentang orang → *photographer*. Salah umum: *a famous photography* (bidangnya)."]
    ],
    langkah: [
      "**Lihat kata benda bergaris** dan **penanda di depannya** (a, every, many, several, these, much...).",
      "**Cek tunggal/jamak**: penandanya minta tunggal atau jamak? Bentuk bendanya cocok?",
      "**Cek countable/uncountable**: kalau bendanya uncountable, pastikan tanpa -s dan tanpa *a/many*.",
      "**Cek jamak tidak beraturan** (children, criteria, phenomena) dan **orang vs bidang** (scientist vs science).",
      "**Nyatakan perbaikan**: tambah/hapus -s, ganti ke bentuk irregular, atau ganti ke kata orang/bidang."
    ],
    jebakan: [
      ["Uncountable diberi -s", "*She bought new **furnitures*** (salah) → *furniture*. *We did a lot of **researches*** (salah) → *research*."],
      ["Lupa -s setelah penanda jamak", "*There are many **problem** in this plan* (salah) → *problems*."],
      ["Penanda tunggal + jamak", "*Each **students** has a locker* (salah) → *Each student*."],
      ["Jamak tidak beraturan diberi -s", "*The **childrens** are playing* (salah) → *children*. *Two **mans*** (salah) → *men*."],
      ["Orang vs bidang", "*He wants to be a **science*** (salah) → *a scientist*."]
    ],
    soal: [
      {
        q: "Two of my {A|friend} {B|are} studying {C|medicine} {D|abroad}.",
        a: 0,
        fix: "'friends' (bukan 'friend')",
        steps: [
          "Ada penanda *Two of my ...* → kata benda setelahnya harus **jamak**.",
          "*friend* tunggal, jadi A salah. Harus **friends**.",
          "*are* cocok dengan subjek *Two* (jamak). *medicine* (ilmu kedokteran, uncountable) benar. *abroad* benar.",
          "Jawaban: **A**."
        ]
      },
      {
        q: "The teacher gave us {A|some} {B|useful} {C|advices} {D|before} the exam.",
        a: 2,
        fix: "'advice' (bukan 'advices')",
        steps: [
          "Kata benda bergaris: *advices*. Ingat daftar uncountable: *advice* termasuk.",
          "Uncountable tidak punya bentuk jamak → *advices* salah, harus **advice**.",
          "*some* boleh untuk uncountable (*some advice*). *useful* kata sifat benar. *before the exam* benar.",
          "Jawaban: **C**."
        ]
      },
      {
        q: "Marie Curie was a {A|famous} {B|science} who {C|won} two Nobel {D|Prizes}.",
        a: 1,
        fix: "'scientist' (bukan 'science')",
        steps: [
          "*Marie Curie was a famous ___ who ...*. Yang dibutuhkan **orang** (ada *who* dan dia manusia).",
          "*science* = ilmu pengetahuan (bidang). Orangnya: **scientist**. Jadi B salah.",
          "*famous* kata sifat benar. *won* V2 benar. *two Nobel Prizes* jamak benar karena *two*.",
          "Jawaban: **B**."
        ]
      }
    ]
  },
  W7: {
    lg: [43, 44, 45],
    pelan: [
      "**Pronoun (kata ganti)** adalah kata pengganti kata benda supaya kita tidak mengulang-ulang nama. *Rina is my friend. **She** is kind.* Kata *she* menggantikan *Rina*.",
      "**Pronoun subjek vs objek (Longman Skill 43).** Di posisi **subjek** (sebelum kata kerja) pakai: *I, you, he, she, it, we, they*. Di posisi **objek** (setelah kata kerja atau setelah preposisi seperti *to, for, with, between*) pakai: *me, you, him, her, it, us, them*. **She** *called* **me**. Bukan *Her called I*. Hati-hati kalau ada dua orang: *My friend and **I** went...* (subjek), *between **you and me*** (objek setelah preposisi).",
      "**Possessive: milik (Longman Skill 44).** Ada dua jenis. **Possessive adjective** selalu **diikuti kata benda**: *my, your, his, her, its, our, their* (*my book, their house*). **Possessive pronoun** berdiri **sendiri**, tidak diikuti benda: *mine, yours, his, hers, ours, theirs* (*The book is **mine**.*). Jadi *This is mine book* salah, *This book is my* juga salah.",
      "**Kesesuaian rujukan (Longman Skill 45).** Pronoun harus cocok dengan kata yang digantikannya (disebut **antecedent**). Benda tunggal → *it/its*. Benda jamak → *they/them/their*. Orang laki-laki → *he/him/his*. *The **company** raised **its** prices* (perusahaan = satu → *its*). *The **students** forgot **their** books.*",
      "Tambahan dari bank soal: **its** (miliknya, tanpa apostrof) berbeda dari **it's** (= *it is*). Reflexive yang benar: *myself, himself, herself, itself, ourselves, themselves*. Bentuk *hisself, theirselves, themself* salah."
    ],
    istilah: [
      ["pronoun / kata ganti", "kata pengganti kata benda (he, she, it, they, him, their...)"],
      ["subject pronoun", "kata ganti di posisi subjek: I, you, he, she, it, we, they"],
      ["object pronoun", "kata ganti di posisi objek: me, you, him, her, it, us, them"],
      ["possessive adjective", "kata milik + benda: my, your, his, her, its, our, their (my bag)"],
      ["possessive pronoun", "kata milik berdiri sendiri: mine, yours, his, hers, ours, theirs"],
      ["antecedent", "kata benda yang digantikan oleh pronoun"]
    ],
    ciri: [
      "**pronoun + kata kerja** → harus bentuk subjek (I, he, she, we, they).",
      "**kata kerja/preposisi + pronoun** → harus bentuk objek (me, him, her, us, them).",
      "**my/your/their + benda** vs **mine/yours/theirs (tanpa benda)**.",
      "**pronoun yang merujuk benda tunggal** → it/its. **benda jamak** → they/them/their.",
      "**its** = milik. **it's** = it is. **hisself / theirselves** → salah."
    ],
    contoh: [
      ["My cousin and **I** visited the zoo.", "Sepupuku dan aku mengunjungi kebun binatang.", "Bagian subjek → *I*. Salah umum: *My cousin and me visited*."],
      ["The teacher gave **them** a difficult test.", "Guru memberi mereka tes yang sulit.", "Setelah kata kerja *gave* → objek *them*. Salah umum: *gave they*."],
      ["This seat is **yours**, and that one is **mine**.", "Kursi ini milikmu, dan yang itu milikku.", "Tidak ada benda setelahnya → possessive pronoun. Salah umum: *is your*, *is my*."],
      ["The cat licked **its** paw.", "Kucing itu menjilat kakinya.", "*cat* tunggal, bukan orang → *its*. Salah umum: *it's paw* atau *their paw*."],
      ["The farmers sold **their** rice at the market.", "Para petani menjual beras mereka di pasar.", "*farmers* jamak → *their*. Salah umum: *his rice* atau *its rice*."]
    ],
    langkah: [
      "**Lihat pronoun bergaris** dan tentukan posisinya: subjek, objek, atau milik.",
      "**Subjek/objek**: sebelum kata kerja → bentuk subjek; setelah kata kerja/preposisi → bentuk objek.",
      "**Milik**: diikuti benda → *my/their/its*; berdiri sendiri → *mine/theirs*.",
      "**Cari antecedent-nya** (benda yang digantikan) dan cocokkan: tunggal/jamak, orang/benda, laki/perempuan.",
      "**Nyatakan perbaikan** dengan pronoun yang tepat."
    ],
    jebakan: [
      ["Dua subjek dengan 'and'", "*Him and his wife live nearby* (salah) → *He and his wife*. Tips: coba buang 'and his wife', lalu dengarkan: *Him lives nearby* jelas salah."],
      ["Setelah preposisi", "*This is a secret between you and **I*** (salah) → *between you and me*."],
      ["Milik tanpa benda", "*Is this bag **her**?* (salah) → *hers*."],
      ["Their untuk benda tunggal", "*The school opened **their** new library* (salah dalam gaya TOEFL) → *its*."],
      ["Its vs it's", "*The tree lost **it's** leaves* (salah) → *its leaves*."]
    ],
    soal: [
      {
        q: "My sister and {A|me} {B|went} to the market {C|early} to buy {D|fresh} fish.",
        a: 0,
        fix: "'I' (bukan 'me')",
        steps: [
          "Pronoun bergaris: *me* (A). Posisinya bersama *My sister and ...* sebelum kata kerja *went* → posisi **subjek**.",
          "Uji cepat: buang *My sister and* → *me went to the market*. Jelas salah. Harus **I**.",
          "*went* (V2 dari go) benar, *early* adverb benar, *fresh fish* benar.",
          "Jawaban: **A**."
        ]
      },
      {
        q: "The {A|umbrella} on the chair is not {B|my}; I think it {C|belongs} to the woman {D|sitting} by the door.",
        a: 1,
        fix: "'mine' (bukan 'my')",
        steps: [
          "Pronoun milik bergaris: *my* (B). Setelahnya tidak ada kata benda (langsung titik koma).",
          "Milik yang berdiri sendiri harus possessive pronoun: **mine**.",
          "*belongs* cocok dengan *it* (tunggal). *sitting* (wanita yang sedang duduk) benar. *umbrella* benar.",
          "Jawaban: **B**."
        ]
      },
      {
        q: "The old {A|bridge} is famous for {B|its} beauty, and tourists often {C|take} photos of {D|them}.",
        a: 3,
        fix: "'it' (bukan 'them')",
        steps: [
          "Pronoun bergaris: *its* (B) dan *them* (D). Cari yang digantikan.",
          "*its beauty* = keindahan jembatan. Jembatan tunggal → *its* benar.",
          "Turis memotret **jembatan itu** (tunggal), jadi pronoun objeknya harus **it**, bukan *them*.",
          "*take* cocok dengan *tourists* (jamak). Jawaban: **D**."
        ]
      }
    ]
  },
  W8: {
    lg: [46, 47, 48, 49, 50],
    pelan: [
      "Dua jenis kata ini sering tertukar. **Adjective (kata sifat)** menerangkan **kata benda**: *a **quick** answer* (jawaban yang cepat). **Adverb (kata keterangan)** menerangkan **kata kerja, kata sifat, atau adverb lain**: *She answered **quickly*** (menjawab dengan cepat), *a **very** quick answer*, **extremely** *cold*.",
      "**Cara membedakan (Longman Skill 46).** Kebanyakan adverb = adjective + **-ly**: *quick → quickly, careful → carefully, easy → easily*. Jadi tanyakan: 'kata ini menerangkan apa?' Kalau menerangkan benda → adjective. Kalau menerangkan cara melakukan sesuatu atau 'seberapa' sifatnya → adverb. *a **careful** driver* vs *drive **carefully***. Beberapa adverb tanpa -ly: *fast, hard, late, early, well* (adverb dari *good*).",
      "**Setelah linking verb pakai adjective (Longman Skill 47).** **Linking verb** adalah kata kerja yang tidak menunjukkan aksi, tapi menghubungkan subjek dengan sifatnya: *be, seem, appear, become, look, feel, sound, smell, taste, stay, remain*. *The food tastes **good*** (makanannya enak), bukan *tastes well*. *She looks **happy***, bukan *looks happily*.",
      "**Posisi (Longman Skill 48).** Adjective biasanya **sebelum** kata benda: *a **red** car*, bukan *a car red*. Adverb boleh di beberapa tempat, tapi **tidak** di antara kata kerja dan objeknya: *She speaks English **fluently***, bukan *speaks fluently English*.",
      "**Adjective yang berakhiran -ly (Longman Skill 49).** Tidak semua kata -ly adalah adverb! *friendly, lovely, lonely, costly, likely, daily, weekly, monthly, yearly* bisa menjadi **adjective**: *a **friendly** neighbor, a **daily** newspaper*. Jadi jangan otomatis menganggap -ly sebagai adverb.",
      "**Predicate adjective (Longman Skill 50).** Beberapa kata sifat yang diawali huruf **a-** hanya boleh dipakai **setelah linking verb**, tidak boleh di depan benda: *alike, alive, alone, afraid, asleep, awake, aware*. *The baby is **asleep*** benar. *an **asleep** baby* salah, pakai *a **sleeping** baby*. Begitu juga *a **live** fish* atau *a **living** fish*, bukan *an alive fish*."
    ],
    istilah: [
      ["adjective / kata sifat", "menerangkan kata benda (a quick answer, a beautiful house)"],
      ["adverb / kata keterangan", "menerangkan kata kerja, kata sifat, atau adverb lain (run quickly, very cold)"],
      ["linking verb", "kata kerja penghubung, bukan aksi: be, seem, look, feel, sound, taste, smell, become, remain"],
      ["-ly adjective", "kata sifat yang kebetulan berakhiran -ly (friendly, lovely, daily)"],
      ["predicate adjective", "kata sifat yang hanya boleh setelah linking verb (asleep, alive, alone, afraid, alike)"]
    ],
    ciri: [
      "**adjective + noun** (*a careful driver*). **kata kerja aksi + adverb** (*drives carefully*).",
      "**adverb + adjective + noun** (*an extremely hot day*). Salah: *an extreme hot day*.",
      "**linking verb (be/seem/look/feel/sound/taste/smell/become) + adjective** (*sounds strange*).",
      "**kata kerja + adverb + objek** → curigai. Pindahkan adverb ke belakang objek.",
      "**asleep/alive/alone/afraid/alike + benda** → salah. Harus setelah linking verb."
    ],
    contoh: [
      ["He fixed the computer **easily**.", "Dia memperbaiki komputer itu dengan mudah.", "Menerangkan cara *fixed* (kata kerja) → adverb. Salah umum: *fixed the computer easy*."],
      ["It was a **terribly** difficult exam.", "Itu ujian yang sangat sulit.", "Menerangkan *difficult* (kata sifat) → adverb. Salah umum: *a terrible difficult exam*."],
      ["The music sounds **beautiful** tonight.", "Musiknya terdengar indah malam ini.", "*sounds* linking verb → adjective. Salah umum: *sounds beautifully*."],
      ["Our neighbor is a very **friendly** man.", "Tetangga kami pria yang sangat ramah.", "*friendly* adalah adjective walau berakhiran -ly, menerangkan *man*."],
      ["The fish in the bucket was still **alive**.", "Ikan di ember itu masih hidup.", "*alive* setelah *was* → benar. Salah umum: *the alive fish* (harus *the live/living fish*)."]
    ],
    langkah: [
      "**Lihat kata sifat/adverb bergaris** dan tanyakan: 'kata ini menerangkan apa?'",
      "**Menerangkan benda** → adjective. **Menerangkan kata kerja aksi, kata sifat, atau adverb** → adverb (-ly).",
      "**Cek kata kerjanya**: kalau linking verb (be, seem, look, feel, sound, taste, become), pakai adjective.",
      "**Cek posisi**: adjective di depan benda, adverb tidak di antara kata kerja dan objek, kata a- (asleep, alive) tidak di depan benda.",
      "**Nyatakan perbaikan**: tambah/hapus -ly, pindahkan, atau ganti kata (asleep → sleeping)."
    ],
    jebakan: [
      ["Adjective menerangkan kata sifat", "*The water was **incredible** clear* (salah) → *incredibly clear*."],
      ["Adverb setelah linking verb", "*I feel **badly** today* (salah untuk 'merasa tidak enak badan') → *feel bad*."],
      ["Mengira -ly selalu adverb", "*She is a **lovely** girl* sudah benar. Jangan diubah menjadi *love*."],
      ["Predicate adjective di depan benda", "*An **afraid** child cried* (salah) → *A frightened child* atau *The child was afraid*."],
      ["Good vs well", "*He plays guitar **good*** (salah) → *well*. Tapi *The guitar sounds **good*** benar (linking verb)."]
    ],
    soal: [
      {
        q: "The children {A|played} {B|happy} in the garden {C|until} it {D|got} dark.",
        a: 1,
        fix: "'happily' (bukan 'happy')",
        steps: [
          "Kata bergaris *happy* (B) ada setelah kata kerja aksi *played*.",
          "Kata ini menerangkan **cara bermain**, bukan menerangkan benda → harus adverb **happily**.",
          "*got dark* benar karena *got* (= became) adalah linking verb, jadi *dark* adjective sudah tepat.",
          "Jawaban: **B**."
        ]
      },
      {
        q: "After the long walk, we {A|felt} {B|tired}, but the soup {C|tasted} {D|wonderfully}.",
        a: 3,
        fix: "'wonderful' (bukan 'wonderfully')",
        steps: [
          "Ada dua linking verb: *felt* dan *tasted*. Setelah linking verb wajib **adjective**.",
          "*felt tired* → *tired* adjective, benar.",
          "*tasted wonderfully* → *wonderfully* adverb, salah. Sup itu **enak** (sifat sup), jadi **wonderful**.",
          "Jawaban: **D**."
        ]
      },
      {
        q: "The {A|asleep} baby {B|did not} wake up {C|even} when the phone {D|rang}.",
        a: 0,
        fix: "'sleeping' (bukan 'asleep')",
        steps: [
          "Kata bergaris *asleep* (A) ada di depan kata benda *baby*.",
          "*asleep* adalah predicate adjective (diawali a-), hanya boleh setelah linking verb (*The baby was asleep*).",
          "Di depan benda harus memakai **sleeping**: *The sleeping baby*.",
          "*did not wake up*, *even*, *rang* (V2 dari ring) benar. Jawaban: **A**."
        ]
      }
    ]
  },
  W9: {
    lg: [42, 51],
    pelan: [
      "Satu kata dasar bisa punya beberapa 'keluarga': **kata benda**, **kata kerja**, **kata sifat**, dan **adverb**. Contoh keluarga *decide*: *decide* (kata kerja: memutuskan), *decision* (kata benda: keputusan), *decisive* (kata sifat: tegas), *decisively* (adverb: dengan tegas). Soal word form menaruh **anggota keluarga yang salah** di sebuah posisi.",
      "**Cara 1: lihat posisinya.** Setelah *the, a, an, my, his, this* atau setelah kata sifat → butuh **kata benda** (*the **decision***). Setelah *to* atau modal (*can, will, must*) → butuh **kata kerja** (*to **decide***). Sebelum kata benda atau setelah *be/seem/become* → butuh **kata sifat** (*a **decisive** leader*). Menerangkan kata kerja atau kata sifat → butuh **adverb** (*act **decisively***).",
      "**Cara 2: lihat akhirannya (suffix).** Akhiran kata benda: **-tion/-sion, -ment, -ness, -ity, -ance/-ence, -ship, -ism**, dan untuk orang **-er/-or, -ist, -ian** (*information, payment, kindness, ability, importance, friendship, teacher, artist*). Akhiran kata kerja: **-ize, -ify, -en, -ate** (*modernize, simplify, strengthen, activate*). Akhiran kata sifat: **-ful, -less, -ous, -ive, -al, -able/-ible, -ic, -y** (*useful, careless, famous, active, natural, possible, basic, rainy*). Akhiran adverb: **-ly** (*quickly*).",
      "**Orang vs hal (Longman Skill 42)** juga bagian dari word form: *employ* (kata kerja), *employment* (pekerjaan), *employer* (pemberi kerja), *employee* (karyawan). Pilih sesuai arti.",
      "**-ed vs -ing sebagai kata sifat (Longman Skill 51).** Kata sifat **-ing** = benda itu **menyebabkan** perasaan: *The movie is **boring*** (filmnya membosankan). Kata sifat **-ed** = orang itu **merasakan** perasaan: *I am **bored*** (aku merasa bosan). Pasangan lain: *interesting/interested, tiring/tired, exciting/excited, confusing/confused, surprising/surprised*."
    ],
    istilah: [
      ["word form", "bentuk kata dalam satu keluarga: noun, verb, adjective, adverb"],
      ["suffix / akhiran", "bagian di ujung kata yang memberi tahu jenisnya (-tion, -ize, -ful, -ly)"],
      ["noun / kata benda", "posisi setelah the/a/my/kata sifat; akhiran -tion, -ment, -ness, -ity"],
      ["verb / kata kerja", "posisi setelah subjek, to, atau modal; akhiran -ize, -ify, -en"],
      ["adjective -ing / -ed", "-ing = menyebabkan perasaan (boring); -ed = merasakan perasaan (bored)"]
    ],
    ciri: [
      "**the/a/my/this + ___** atau **adjective + ___** → **noun** (-tion, -ment, -ness, -ity, -ance).",
      "**to/can/will/must + ___** → **verb** (V1; -ize, -ify, -en).",
      "**___ + noun** atau **be/seem/become + ___** → **adjective** (-ful, -ous, -ive, -al, -able, -ic).",
      "**menerangkan verb/adjective** → **adverb** (-ly).",
      "**benda/situasi + -ing** (menyebabkan) vs **orang + -ed** (merasakan)."
    ],
    contoh: [
      ["The **development** of the city took twenty years.", "Pembangunan kota itu memakan dua puluh tahun.", "Setelah *The* → noun (-ment). Salah umum: *The develop of the city*."],
      ["We need to **strengthen** the old wall.", "Kita perlu memperkuat dinding tua itu.", "Setelah *to* → verb (-en). Salah umum: *to strength* (noun) atau *to strong* (adjective)."],
      ["She gave a **creative** answer.", "Dia memberi jawaban yang kreatif.", "Sebelum noun *answer* → adjective (-ive). Salah umum: *a creation answer* atau *a creatively answer*."],
      ["Her **ability** to learn languages is amazing.", "Kemampuannya mempelajari bahasa luar biasa.", "Setelah *Her* → noun (-ity). Salah umum: *Her able to learn*."],
      ["The students were **confused** by the **confusing** question.", "Para siswa bingung karena pertanyaan yang membingungkan.", "Siswa **merasakan** bingung → *confused*. Pertanyaan **menyebabkan** bingung → *confusing*."]
    ],
    langkah: [
      "**Lihat kata bergaris yang terlihat seperti 'keluarga' kata** (punya akhiran -tion, -ful, -ly, -ize, dll.).",
      "**Tentukan posisi**: apa kata sebelum dan sesudahnya? Posisi itu butuh noun, verb, adjective, atau adverb?",
      "**Cek akhirannya**: apakah jenis kata itu cocok dengan posisi tadi?",
      "**Untuk -ed/-ing**: tanyakan 'menyebabkan perasaan' (-ing) atau 'merasakan perasaan' (-ed)?",
      "**Nyatakan perbaikan** dengan anggota keluarga yang tepat (misal *discover → discovery*)."
    ],
    jebakan: [
      ["Kata kerja di posisi kata benda", "*The **arrive** of the train was late* (salah) → *arrival*."],
      ["Kata benda di posisi kata kerja", "*They want to **economy** on energy* (salah) → *economize*."],
      ["Kata benda di posisi kata sifat", "*It was a **success** party* (salah) → *successful*."],
      ["-ed/-ing tertukar", "*I am very **interesting** in music* (salah) → *interested*. *The news was **surprised*** (salah) → *surprising*."],
      ["Kata sifat di posisi adverb", "*The plan worked **perfect*** (salah) → *perfectly*."]
    ],
    soal: [
      {
        q: "The {A|discover} of oil {B|changed} the {C|economy} of the region {D|completely}.",
        a: 0,
        fix: "'discovery' (bukan 'discover')",
        steps: [
          "Kata bergaris *discover* (A) berada setelah *The* dan sebelum *of* → posisi ini butuh **kata benda**.",
          "*discover* adalah kata kerja. Kata bendanya **discovery** (penemuan).",
          "*changed* kata kerja utama benar. *the economy* (noun setelah the) benar. *completely* adverb menerangkan *changed*, benar.",
          "Jawaban: **A**."
        ]
      },
      {
        q: "Many students find grammar {A|lessons} {B|bored} because the {C|examples} are {D|repetitive}.",
        a: 1,
        fix: "'boring' (bukan 'bored')",
        steps: [
          "Kata bergaris *bored* (B) menerangkan *grammar lessons* (pelajaran tata bahasa).",
          "Pelajaran **menyebabkan** rasa bosan, bukan merasakan bosan → kata sifat **-ing**: **boring**.",
          "*lessons*, *examples* jamak benar. *repetitive* (berulang-ulang) kata sifat setelah *are*, benar.",
          "Jawaban: **B**."
        ]
      },
      {
        q: "The government plans to {A|improve} public {B|transportation} and {C|modern} the old {D|railway} system.",
        a: 2,
        fix: "'modernize' (bukan 'modern')",
        steps: [
          "Ada *plans to improve ... and ___ the old railway system*. Posisi C sejajar dengan *improve* setelah *to* → butuh **kata kerja**.",
          "*modern* adalah kata sifat. Kata kerjanya pakai akhiran -ize: **modernize** (memodernkan).",
          "*improve* kata kerja benar. *public transportation* (noun -tion) benar. *railway system* benar.",
          "Jawaban: **C**."
        ]
      }
    ]
  },
  W10: {
    lg: [52, 53, 54, 55, 56, 57],
    pelan: [
      "**Article** adalah kata kecil di depan kata benda: **a, an, the**. Bahasa Indonesia tidak punya kata seperti ini, jadi wajar kalau terasa asing. Arti kasarnya: *a/an* = 'sebuah/seorang' (yang mana saja), *the* = 'itu' (yang sudah jelas mana).",
      "**Benda tunggal yang bisa dihitung wajib punya penanda (Longman Skill 52).** Kalau kata benda countable dan tunggal, di depannya harus ada sesuatu: *a/an/the/my/this/one...*. *I bought **a** book* atau *I bought **the** book*, tapi tidak boleh *I bought book*. Benda jamak dan uncountable boleh tanpa article: *I like books. Water is important.*",
      "**A atau an? (Longman Skill 53).** Lihat **bunyi** awal kata berikutnya, bukan hurufnya. Bunyi vokal (a, i, u, e, o) → **an**: *an apple, an hour* (h tidak dibaca). Bunyi konsonan → **a**: *a book, a university* (dibaca 'yu'), *a one-way street* (dibaca 'wan').",
      "**Article harus cocok dengan benda (Longman Skill 54).** *a/an* hanya untuk benda **tunggal** countable. *a books* salah, *an information* salah. **Umum atau khusus? (Longman Skill 55)**: *a/an* untuk benda yang belum jelas atau baru disebut pertama kali; *the* untuk benda yang sudah jelas, sudah disebut sebelumnya, satu-satunya (*the sun, the moon*), atau dibatasi keterangan (*the book **on the table***), dan selalu dengan superlative (*the best*).",
      "**Preposisi** adalah kata kecil seperti *in, on, at, of, for, with, to, from, about*. Ada dua jenis kesalahan. (1) **Preposisi salah (Longman Skill 56)**: pasangan kata yang sudah tetap diganti dengan preposisi lain. *interested **in*** (bukan *on*), *depend **on*** (bukan *of*), *afraid **of***, *good **at***, *different **from***, *responsible **for***, *consist **of***. (2) **Preposisi hilang (Longman Skill 57)**: *listen music* (harus *listen **to** music*), *wait me* (harus *wait **for** me*).",
      "Preposisi waktu yang sering keluar: **in** + bulan/tahun/abad/pagi-sore (*in May, in 1998, in the morning*), **on** + hari/tanggal (*on Monday, on May 5*), **at** + jam/malam (*at 7 o'clock, at night*). Cara terbaik menguasai preposisi adalah **menghafal pasangan** sedikit demi sedikit."
    ],
    istilah: [
      ["article", "kata a, an, the di depan kata benda"],
      ["a / an", "'sebuah/seorang', untuk benda tunggal yang belum jelas mana. an sebelum bunyi vokal"],
      ["the", "untuk benda yang sudah jelas/khusus, satu-satunya, atau superlative"],
      ["preposisi", "kata depan: in, on, at, of, for, with, to, from, about, dll."],
      ["collocation", "pasangan kata yang sudah tetap dan harus dihafal (interested in, depend on)"]
    ],
    ciri: [
      "**kata benda countable tunggal tanpa a/an/the/my/this** → curigai kurang article.",
      "**a + bunyi vokal** atau **an + bunyi konsonan** → salah (perhatikan *hour, honest, university, European*).",
      "**a/an + benda jamak atau uncountable** → salah (*a books, an advice*).",
      "**benda yang sudah disebut sebelumnya / dibatasi keterangan / superlative** → pakai **the**.",
      "**kata kerja/sifat + preposisi** → cek pasangannya (*interested in, depend on, consist of*); **listen, wait, look** → jangan lupa preposisi."
    ],
    contoh: [
      ["My father is **an** engineer.", "Ayahku seorang insinyur.", "*engineer* diawali bunyi vokal → *an*. Juga wajib ada article karena *engineer* countable tunggal. Salah umum: *My father is engineer*."],
      ["She waited for **an** hour.", "Dia menunggu selama satu jam.", "*hour* bunyinya 'aur' (h tidak dibaca) → *an*. Salah umum: *a hour*."],
      ["I saw a cat in the garden. **The** cat was black.", "Aku melihat seekor kucing di kebun. Kucing itu hitam.", "Disebut pertama kali → *a cat*. Disebut lagi → *the cat*."],
      ["This soup consists **of** vegetables and rice.", "Sup ini terdiri dari sayuran dan nasi.", "Pasangan tetap *consist of*. Salah umum: *consists from*."],
      ["We often listen **to** the radio in the evening.", "Kami sering mendengarkan radio di sore hari.", "*listen* butuh *to* sebelum objek. Salah umum: *listen the radio*."]
    ],
    langkah: [
      "**Lihat article atau preposisi bergaris**, juga kata benda tunggal yang tidak punya penanda.",
      "**Untuk a/an**: ucapkan kata berikutnya, lihat bunyi awalnya.",
      "**Untuk a/an/the**: cek benda tunggal atau jamak/uncountable, dan sudah jelas (the) atau belum (a/an).",
      "**Untuk preposisi**: ingat pasangan tetapnya, dan cek apakah ada preposisi yang hilang.",
      "**Nyatakan perbaikan**: ganti, tambah, atau hapus article/preposisi."
    ],
    jebakan: [
      ["a/an menurut huruf, bukan bunyi", "*an university* (salah) → *a university*. *a honest man* (salah) → *an honest man*."],
      ["Benda tunggal tanpa article", "*She is teacher at my school* (salah) → *a teacher*."],
      ["a + jamak/uncountable", "*He gave me **a** good news* (salah) → *some good news* atau *good news*."],
      ["Preposisi mirip", "*She is good **in** math* (kurang tepat untuk TOEFL) → *good at*. *depend **of*** → *depend on*."],
      ["Preposisi hilang", "*Please wait **me** here* (salah) → *wait for me*."]
    ],
    soal: [
      {
        q: "She waited for {A|a} hour {B|at} the bus stop {C|before} the bus {D|arrived}.",
        a: 0,
        fix: "'an' (bukan 'a')",
        steps: [
          "Article bergaris: *a* (A) di depan *hour*.",
          "Huruf *h* pada *hour* tidak dibunyikan, jadi bunyi awalnya vokal ('aur') → harus **an**.",
          "*at the bus stop* benar, *before* benar, *arrived* (V2) benar.",
          "Jawaban: **A**."
        ]
      },
      {
        q: "My brother is {A|interested} {B|on} {C|learning} {D|Japanese}.",
        a: 1,
        fix: "'in' (bukan 'on')",
        steps: [
          "Ada preposisi bergaris *on* setelah *interested*.",
          "Pasangan tetapnya adalah **interested in** (tertarik pada).",
          "*learning* (V-ing setelah preposisi) benar. *Japanese* (bahasa, tanpa article) benar.",
          "Jawaban: **B**."
        ]
      },
      {
        q: "Last year my father bought {A|a} new car, but {B|car} broke down {C|after} only {D|three} months.",
        a: 1,
        fix: "'the car' (bukan 'car')",
        steps: [
          "*car* adalah kata benda countable tunggal. Di B tidak ada penanda apa pun → curigai.",
          "Mobil ini sudah disebut sebelumnya (*a new car*), jadi sekarang sudah jelas mobil yang mana → **the car**.",
          "A *a new car* benar (disebut pertama kali). *after only three months* benar.",
          "Jawaban: **B**."
        ]
      }
    ]
  },
  W11: {
    lg: [58, 59, 60],
    pelan: [
      "Skill terakhir ini berisi kata-kata yang **artinya mirip tapi pemakaiannya beda**, plus kebiasaan menulis kata yang **berlebihan**. Kita bahas satu per satu, pelan-pelan.",
      "**Make vs do (Longman Skill 58).** Dua-duanya bisa diartikan 'membuat/melakukan'. Pegangan kasarnya: **make** = menghasilkan sesuatu yang baru (*make a cake, make a plan, make a decision, make a mistake, make money, make progress, make an effort, make a noise*). **do** = mengerjakan kegiatan/tugas (*do homework, do the dishes, do research, do an exercise, do a job, do business, do your best, do someone a favor*). Karena tidak selalu logis, pasangan ini perlu **dihafal**.",
      "**Like, alike, unlike, dislike (Longman Skill 59).** **like** (= seperti) diikuti benda: **Like** *his father, he is tall.* **alike** (= mirip/sama) biasanya berdiri **di akhir**, tidak diikuti benda: *The twins look **alike**.* **unlike** (= tidak seperti/berbeda dengan) diikuti benda: **Unlike** *his brother, he is short.* **dislike** adalah kata kerja (= tidak suka): *I **dislike** spicy food.* Jadi *Alike his father* salah, harus *Like his father*.",
      "**Other, another, others (Longman Skill 60).** **another** = 'satu lagi', diikuti benda **tunggal**: *another cup*. **other** diikuti benda **jamak** atau uncountable: *other cups, other information*. **the other** = 'yang lainnya (sisa yang sudah jelas)': *one hand ... the other hand*. **others** berdiri **sendiri** tanpa benda (artinya 'yang lain-lain'): *Some people like tea; **others** like coffee.* Jadi *another books* dan *others books* salah.",
      "**Such vs so** (dari bank soal): **such + (a) + kata sifat + benda + that**: *It was **such a** hot day **that** we stayed home.* **so + kata sifat/adverb + that**: *It was **so** hot **that** we stayed home.*",
      "**Redundansi** = memakai kata yang artinya **sudah tercakup** di kata lain, jadi kalimatnya berlebihan. *return **back*** (return sudah berarti kembali), *repeat **again***, *advance **forward***, *join **together***, *the reason is **because*** (harus *the reason is that*), *new **innovation***, *each and every*. Kalau satu kata bergaris terasa 'mengulang arti', biasanya itulah jawabannya, dan perbaikannya adalah **menghapusnya**."
    ],
    istilah: [
      ["usage", "cara pemakaian kata yang benar menurut kebiasaan bahasa Inggris"],
      ["make / do", "make = menghasilkan sesuatu; do = mengerjakan kegiatan. Banyak yang harus dihafal"],
      ["like / alike / unlike", "like + benda = seperti; alike (di akhir) = mirip; unlike + benda = tidak seperti"],
      ["another / other / others", "another + tunggal; other + jamak; others = berdiri sendiri"],
      ["redundansi", "kata yang berlebihan karena artinya sudah ada di kata lain (return back)"]
    ],
    ciri: [
      "**make/do + benda** → cek pasangannya (*make a mistake, do research*).",
      "**Alike + benda** → salah, harus *Like*. **like/alike di akhir kalimat** → *alike* (*They are alike*).",
      "**another + jamak** atau **others + benda** → salah. *another* + tunggal, *other* + jamak, *others* sendirian.",
      "**such + a + adj + noun + that** / **so + adj + that**.",
      "**return back, repeat again, the reason is because, advance forward, join together** → hapus kata yang berlebih."
    ],
    contoh: [
      ["Everyone **makes** mistakes when learning a language.", "Semua orang membuat kesalahan saat belajar bahasa.", "*make a mistake* pasangan tetap. Salah umum: *does mistakes*."],
      ["I **do** my homework every evening.", "Aku mengerjakan PR setiap malam.", "*do homework* pasangan tetap. Salah umum: *make my homework*."],
      ["**Unlike** her sister, Dewi enjoys cooking.", "Tidak seperti kakaknya, Dewi suka memasak.", "*Unlike + benda* di awal kalimat. Salah umum: *Dislike her sister* atau *Alike her sister*."],
      ["Can I have **another** piece of cake?", "Boleh aku minta sepotong kue lagi?", "*another + piece* (tunggal). Salah umum: *another pieces* atau *other piece*."],
      ["The reason I was late is **that** the bus broke down.", "Alasan aku terlambat adalah bus mogok.", "*The reason is that*, bukan *is because* (redundan, karena *reason* sudah berarti alasan)."]
    ],
    langkah: [
      "**Cari kata-kata 'langganan' skill ini** yang bergaris: make/do, like/alike/unlike, other/another/others, such/so, atau kata yang mengulang arti.",
      "**make/do**: cek pasangan bendanya sesuai hafalan.",
      "**like/alike/unlike**: ada benda setelahnya? → *like/unlike*. Tidak ada (di akhir)? → *alike*.",
      "**other/another/others**: lihat benda setelahnya tunggal, jamak, atau tidak ada.",
      "**Redundansi**: kalau ada kata yang artinya sudah tercakup kata lain, jawabannya kata itu, dan perbaikannya dihapus."
    ],
    jebakan: [
      ["Make/do tertukar", "*They **made** an experiment in the lab* (kurang tepat) → *did an experiment*. *She **did** a decision* (salah) → *made a decision*."],
      ["Alike di depan benda", "*Alike most children, he loves candy* (salah) → *Like most children*."],
      ["Another + jamak", "*We need **another** chairs* (salah) → *other chairs* atau *another chair*."],
      ["Others + benda", "*The **others** students went home* (salah) → *The other students*."],
      ["Kata yang mengulang arti", "*Please **repeat** it **again*** (salah) → *repeat it*. *The two companies **merged together*** (redundan) → *merged*."]
    ],
    soal: [
      {
        q: "The students {A|did} {B|several} mistakes on the test {C|because} they {D|were} in a hurry.",
        a: 0,
        fix: "'made' (bukan 'did')",
        steps: [
          "Ada *did ... mistakes*. Pasangan make/do perlu dicek.",
          "Pasangan tetapnya adalah **make a mistake / make mistakes**. Jadi *did* salah, harus **made** (lampau).",
          "*several mistakes* (jamak) benar, *because* benar, *were* cocok dengan *they*.",
          "Jawaban: **A**."
        ]
      },
      {
        q: "Tom {A|enjoys} fishing on weekends, {B|alike} his father, {C|who} {D|taught} him.",
        a: 1,
        fix: "'like' (bukan 'alike')",
        steps: [
          "Kata bergaris *alike* (B) diikuti benda *his father*.",
          "*alike* tidak boleh diikuti benda. Untuk arti 'seperti + benda' pakai **like**.",
          "*enjoys* cocok dengan *Tom*. *who* untuk orang (ayahnya) benar. *taught* (V2 dari teach) benar.",
          "Jawaban: **B**."
        ]
      },
      {
        q: "After the holiday, the workers {A|returned} {B|back} to the factory {C|to finish} {D|the} order.",
        a: 1,
        fix: "hapus 'back' ('returned to the factory')",
        steps: [
          "Ada *returned back*. *return* sudah berarti 'kembali', jadi *back* mengulang arti → redundansi.",
          "Perbaikannya bukan mengganti, tapi **menghapus** *back*: *the workers returned to the factory*.",
          "*returned* (V2) benar, *to finish* (tujuan) benar, *the order* (pesanan tertentu) benar.",
          "Jawaban: **B**."
        ]
      }
    ]
  }
});
