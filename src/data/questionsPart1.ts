import type { QuizQuestion } from '../types/quiz';

export const QUESTIONS_PART_1: QuizQuestion[] = [
  {
    id: 1,
    category: 'Penalaran Deduktif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.25, b: 0.55, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Kebiasaan menelusuri berita krisis secara obsesif pada larut malam (doomscrolling) dapat memangkas durasi tidur nyenyak. Penurunan kualitas tidur ini secara bertahap memicu kabut otak yang melemahkan ketahanan seseorang terhadap kecemasan kronis. Di sisi lain, individu yang dilanda kecemasan kronis kerap memanfaatkan doomscrolling sebagai upaya mencari kepastian semu di tengah situasi yang tidak menentu.',
      ],
    },
    questionText: 'Berdasarkan informasi tersebut, manakah simpulan berikut yang BENAR?',
    options: [
      {
        key: 'A',
        text: 'Setiap individu yang mengalami kabut otak pasti memiliki kebiasaan doomscrolling pada larut malam.',
      },
      {
        key: 'B',
        text: 'Kabut otak hanya dapat mereda apabila seseorang terbebas sepenuhnya dari kecemasan kronis.',
      },
      {
        key: 'C',
        text: 'Penurunan durasi tidur nyenyak tidak berhubungan sama sekali dengan upaya mencari kepastian semu.',
      },
      {
        key: 'D',
        text: 'Seseorang yang tidak mengalami kecemasan kronis dipastikan tidak pernah melakukan doomscrolling.',
      },
      {
        key: 'E',
        text: 'Kebiasaan doomscrolling berpotensi membentuk siklus yang saling memperkuat dengan kecemasan kronis melalui gangguan tidur dan kabut otak.',
      },
    ],
    correctAnswer: 'E',
    formal: {
      analisisStimulus:
        'Teks menyajikan rantai sebab-akibat berarah ganda (umpan balik). Kalimat 1–2 membentuk rantai maju dari doomscrolling menuju kecemasan kronis melalui perantara penurunan tidur dan kabut otak. Kalimat 3 menambahkan jalur balik dari kecemasan kronis menuju doomscrolling.',
      informasiPenting: [
        'Doomscrolling larut malam → durasi tidur nyenyak berkurang.',
        'Penurunan kualitas tidur → kabut otak → ketahanan terhadap kecemasan kronis melemah.',
        'Kecemasan kronis → kerap memicu doomscrolling (mencari kepastian semu).',
      ],
      langkahPenalaran: [
        'Gabungkan rantai maju (doomscrolling → tidur turun → kabut otak → kecemasan kronis menguat) dengan jalur balik (kecemasan kronis → kerap memicu doomscrolling).',
        'Terbentuklah hubungan sirkular atau siklus saling memperkuat (feedback loop).',
        'Perhatikan modalitas kalimat dalam teks: digunakan kata "dapat" dan "kerap", bukan "pasti" atau "selalu". Maka simpulan yang sah wajib menggunakan bahasa kehati-hatian ("berpotensi").',
      ],
      alasanBenar:
        'Opsi E secara akurat merangkum interaksi dua arah antara doomscrolling dan kecemasan kronis lengkap dengan variabel perantara (gangguan tidur dan kabut otak) serta mempertahankan sifat tidak mutlak ("berpotensi").',
      alasanOpsiSalah: {
        A: 'Keliru karena membalik hubungan sebab-akibat dan menambahkan kata mutlak "pasti"; kabut otak dapat disebabkan faktor lain selain doomscrolling.',
        B: 'Keliru karena memuat klaim ekstrem "hanya" dan "sepenuhnya" yang tidak pernah dinyatakan dalam teks.',
        C: 'Keliru karena justru terdapat rantai penghubung: mencari kepastian semu mendorong doomscrolling yang memangkas durasi tidur nyenyak.',
        D: 'Keliru karena teks menyatakan kecemasan kronis "kerap" memicu doomscrolling, bukan satu-satunya penyebab tunggal.',
        E: 'Opsi ini adalah jawaban benar karena selaras penuh dengan rantai kausal dua arah dalam stimulus.',
      },
      kesimpulan: 'Simpulan yang paling tepat dan sah secara logis adalah E.',
    },
    quick: {
      kataKunci: ['dapat memangkas', 'kabut otak', 'kerap memanfaatkan', 'berpotensi', 'siklus'],
      trikCepat:
        'Buang semua opsi yang memakai kata absolut ("pasti", "hanya", "tidak pernah", "tidak sama sekali") karena teks hanya memakai kata probabilitas ("dapat", "kerap").',
      teknikEliminasi: [
        'A ada kata "pasti" → coret.',
        'B ada kata "hanya" dan "sepenuhnya" → coret.',
        'C ada "tidak berhubungan sama sekali" → coret.',
        'D ada kata "dipastikan tidak pernah" → coret.',
      ],
      ringkasan: 'Rantai A → B → C → D dan D → A otomatis membentuk siklus saling memperkuat. Pilih E.',
    },
    spokenStimulus:
      'Kebiasaan menelusuri berita krisis secara obsesif pada larut malam atau doomscrolling dapat memangkas durasi tidur nyenyak. Penurunan kualitas tidur ini secara bertahap memicu kabut otak yang melemahkan ketahanan seseorang terhadap kecemasan kronis. Di sisi lain, individu yang dilanda kecemasan kronis kerap memanfaatkan doomscrolling sebagai upaya mencari kepastian semu di tengah situasi yang tidak menentu.',
    spokenQuestion: 'Berdasarkan informasi tersebut, manakah simpulan berikut yang benar?',
  },
  {
    id: 2,
    category: 'Penalaran Deduktif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.1, b: 0.4, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Nadia adalah pianis konser yang sangat disiplin sehingga setiap malam tanpa terkecuali ia selalu berlatih tangga nada kromatik. Pada Kamis malam pukul 19.30, listrik di kompleks studionya padam total akibat hujan badai dan ia bersama asistennya segera mengungsi ke rumah kerabat yang memiliki ruang tamu luas.',
      ],
    },
    questionText: 'Manakah simpulan di bawah ini yang MUNGKIN BENAR?',
    options: [
      {
        key: 'A',
        text: 'Nadia sudah berlatih pada Kamis siang sehingga tidak berlatih sama sekali pada Kamis malam.',
      },
      {
        key: 'B',
        text: 'Nadia memutuskan meniadakan latihan tangga nada kromatik khusus pada Kamis malam.',
      },
      {
        key: 'C',
        text: 'Nadia membawa papan tuts portabel bertenaga baterai dan tetap berlatih di rumah kerabatnya.',
      },
      {
        key: 'D',
        text: 'Petugas listrik menunda perbaikan jaringan agar Nadia dapat menyelesaikan latihannya terlebih dahulu.',
      },
      {
        key: 'E',
        text: 'Nadia dipastikan gagal tampil pada konser bulan depan akibat pemadaman listrik tersebut.',
      },
    ],
    correctAnswer: 'C',
    formal: {
      analisisStimulus:
        'Stimulus menetapkan satu aturan universal tanpa pengecualian: setiap malam Nadia selalu berlatih tangga nada kromatik. Peristiwa Kamis malam berupa pemadaman listrik hanyalah hambatan situasi, bukan pembatalan aturan universal.',
      informasiPenting: [
        'Fakta mutlak: setiap malam tanpa terkecuali, Nadia berlatih tangga nada kromatik.',
        'Kejadian khusus: listrik studio padam pukul 19.30 Kamis malam dan ia pindah ke rumah kerabat.',
        'Pertanyaan mencari simpulan yang MUNGKIN BENAR (konsisten dengan seluruh premis).',
      ],
      langkahPenalaran: [
        'Uji setiap opsi terhadap aturan "setiap malam tanpa terkecuali".',
        'Opsi yang menyatakan Nadia tidak berlatih pada Kamis malam langsung melanggar premis mutlak.',
        'Cari opsi yang tetap menjaga premis mutlak tersebut terpenuhi secara masuk akal pada situasi rumah kerabat.',
      ],
      alasanBenar:
        'Opsi C masuk akal secara situasional dan menjaga fakta "setiap malam tanpa terkecuali ia berlatih" tetap bernilai benar meskipun listrik di studionya padam.',
      alasanOpsiSalah: {
        A: 'Bertentangan dengan frasa "setiap malam tanpa terkecuali" karena latihan siang tidak menggantikan kewajiban malam.',
        B: 'Secara langsung mengingkari premis "tanpa terkecuali".',
        C: 'Ini adalah jawaban benar karena selaras dengan seluruh premis.',
        D: 'Tidak masuk akal dan bertentangan dengan fakta bahwa listrik padam akibat hujan badai.',
        E: 'Menarik klaim ekstrem ("dipastikan gagal") yang tidak memiliki dasar informasi dalam teks.',
      },
      kesimpulan: 'Satu-satunya opsi yang konsisten dan mungkin benar adalah C.',
    },
    quick: {
      kataKunci: ['setiap malam tanpa terkecuali', 'MUNGKIN BENAR'],
      trikCepat:
        'Fokus pada fakta "tanpa terkecuali". Opsi mana pun yang bilang Nadia absen latihan malam Kamis otomatis gugur!',
      teknikEliminasi: [
        'A dan B bilang tidak latihan malam → coret langsung.',
        'D tidak logis (petugas menunda perbaikan demi latihan).',
        'E overclaim "dipastikan gagal".',
      ],
      ringkasan: 'Hanya C yang memungkinkan Nadia tetap memenuhi syarat "tanpa terkecuali".',
    },
    spokenStimulus:
      'Nadia adalah pianis konser yang sangat disiplin sehingga setiap malam tanpa terkecuali ia selalu berlatih tangga nada kromatik. Pada Kamis malam pukul tujuh lewat tiga puluh menit, listrik di kompleks studionya padam total akibat hujan badai dan ia bersama asistennya segera mengungsi ke rumah kerabat yang memiliki ruang tamu luas.',
    spokenQuestion: 'Manakah simpulan di bawah ini yang mungkin benar?',
  },
  {
    id: 3,
    category: 'Penalaran Deduktif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.4, b: 0.95, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Sistem transportasi publik suatu kota yang mengintegrasikan jadwal secara waktu nyata akan mendorong ketepatan waktu armada, menekan biaya perjalanan warga, serta meningkatkan kepercayaan publik.',
        'Sebuah kota metropolitan akan mencapai penurunan kemacetan struktural apabila memiliki ketepatan waktu armada, biaya perjalanan yang rendah, serta kepercayaan publik yang tinggi.',
        'Kota K belum mengintegrasikan jadwal transportasi publiknya secara waktu nyata. Simpulan berdasarkan informasi tersebut adalah Kota K tidak akan mencapai penurunan kemacetan struktural.',
      ],
    },
    questionText: 'Manakah pernyataan berikut yang paling tepat menggambarkan kualitas simpulan tersebut?',
    options: [
      {
        key: 'A',
        text: 'Simpulan tersebut pasti benar karena integrasi jadwal merupakan satu-satunya jalan menurunkan kemacetan.',
      },
      {
        key: 'B',
        text: 'Simpulan tersebut pasti salah karena setiap kota metropolitan pasti mampu menurunkan kemacetan struktural.',
      },
      {
        key: 'C',
        text: 'Simpulan tersebut mungkin benar karena tidak adanya integrasi jadwal selalu menghilangkan kepercayaan publik.',
      },
      {
        key: 'D',
        text: 'Simpulan tersebut tidak dapat dinilai kebenarannya karena teks tidak menjelaskan apakah penurunan kemacetan hanya bisa dicapai melalui integrasi jadwal.',
      },
      {
        key: 'E',
        text: 'Simpulan tersebut tidak relevan dengan informasi yang disajikan dalam teks.',
      },
    ],
    correctAnswer: 'D',
    formal: {
      analisisStimulus:
        'Teks membentuk dua implikasi satu arah: (1) P → Q dan (2) Q → R, dengan P = integrasi jadwal waktu nyata, Q = armada tepat waktu + biaya rendah + kepercayaan publik tinggi, dan R = penurunan kemacetan struktural.',
      informasiPenting: [
        'Premis 1 & 2 menghasilkan rantai P → R.',
        'Fakta khusus: ¬P (Kota K belum mengintegrasikan jadwal waktu nyata).',
        'Simpulan yang diuji: ¬R (Kota K tidak akan menurunkan kemacetan struktural).',
      ],
      langkahPenalaran: [
        'Pola ¬P lalu menyimpulkan ¬R merupakan sesat pikir menyangkal anteseden (denying the antecedent).',
        'Ketiadaan P tidak menghalangi Q maupun R tercapai melalui mekanisme alternatif lain (misalnya jalan berbayar atau pembatasan kendaraan pribadi).',
        'Karena teks tidak menyatakan apakah P merupakan syarat mutlak (hanya-jika), kebenaran ¬R tidak dapat dipastikan.',
      ],
      alasanBenar:
        'Opsi D dengan tepat mengidentifikasi alasan logis mengapa simpulan tidak dapat dipastikan: teks hanya memberikan syarat cukup (P → R), bukan syarat perlu (R hanya jika P).',
      alasanOpsiSalah: {
        A: 'Keliru karena menambahkan kata "satu-satunya" yang tidak ada dalam teks.',
        B: 'Keliru karena mengklaim pasti salah dengan asumsi tak berdasar bahwa semua kota metropolitan mampu menurunkan kemacetan.',
        C: 'Keliru karena menyatakan ketiadaan integrasi jadwal "selalu" menghilangkan kepercayaan publik (overclaim).',
        D: 'Ini adalah jawaban benar karena secara tepat mengungkap kekosongan informasi syarat perlu.',
        E: 'Keliru karena simpulan jelas membahas topik yang sama (integrasi jadwal dan kemacetan Kota K), hanya saja penalaran deduktifnya tidak sah.',
      },
      kesimpulan: 'Kualitas simpulan paling tepat digambarkan oleh opsi D.',
    },
    quick: {
      kataKunci: ['P → Q → R', '¬P', 'tidak dapat dinilai', 'syarat cukup'],
      trikCepat:
        'Rumus klasik SNBT: Jika P → R dan diketahui ¬P, maka hasilnya TIDAK DAPAT DISIMPULKAN (kecuali teks bilang "hanya jika").',
      teknikEliminasi: [
        'A bilang "satu-satunya" (tidak ada di teks) → coret.',
        'B bilang "pasti salah" → terlalu ekstrem.',
        'C bilang "selalu menghilangkan" → coret.',
        'E bilang "tidak relevan" → salah, topiknya nyambung.',
      ],
      ringkasan: 'Menyangkal anteseden (¬P ⇏ ¬R) → informasi tidak cukup. Pilih D.',
    },
    spokenStimulus:
      'Sistem transportasi publik suatu kota yang mengintegrasikan jadwal secara waktu nyata akan mendorong ketepatan waktu armada, menekan biaya perjalanan warga, serta meningkatkan kepercayaan publik. Sebuah kota metropolitan akan mencapai penurunan kemacetan struktural apabila memiliki ketepatan waktu armada, biaya perjalanan yang rendah, serta kepercayaan publik yang tinggi. Kota K belum mengintegrasikan jadwal transportasi publiknya secara waktu nyata. Simpulan berdasarkan informasi tersebut adalah Kota K tidak akan mencapai penurunan kemacetan struktural.',
    spokenQuestion: 'Manakah pernyataan berikut yang paling tepat menggambarkan kualitas simpulan tersebut?',
  },
  {
    id: 4,
    category: 'Penalaran Induktif',
    formatLabel: 'Pilihan Ganda · Tabel B/S',
    language: 'id',
    irt: { a: 1.55, b: 1.35, c: 0.2 },
    stimulus: {
      type: 'table-bs',
      leadParagraph:
        'Sebuah studi pendidikan terbaru menyimpulkan bahwa metode belajar active recall berjarak (spaced retrieval) mampu mempertahankan daya ingat jangka panjang mahasiswa hingga dua tahun setelah ujian. Selain itu, metode ini diklaim menurunkan tingkat kelelahan mental ketika mahasiswa menghadapi ujian pemecahan masalah kompleks. Tentukan apakah setiap pernyataan pada tabel berikut Memperlemah (B) atau Tidak Memperlemah (S) simpulan studi tersebut!',
      tableTitle: 'Tabel Evaluasi Pernyataan',
      colBLabel: 'Memperlemah (B)',
      colSLabel: 'Tidak Memperlemah (S)',
      rows: [
        {
          id: 1,
          statement:
            'Riset longitudinal independen menemukan bahwa mahasiswa pengguna active recall melupakan lebih dari 70% materi dalam enam bulan pertama.',
        },
        {
          id: 2,
          statement:
            'Mahasiswa yang menerapkan active recall memerlukan waktu 30% lebih lama untuk menyusun kartu soal dibanding sekadar membaca ulang.',
        },
        {
          id: 3,
          statement:
            'Dalam uji acak terkontrol, kelompok active recall melaporkan skor beban kognitif dan kelelahan mental lebih tinggi saat ujian kompleks.',
        },
        {
          id: 4,
          statement:
            'Sekelompok kecil mahasiswa yang menghafal catatan semalam sebelum ujian meraih nilai kuis harian lebih tinggi daripada kelompok active recall.',
        },
        {
          id: 5,
          statement:
            'Penelitian lain menunjukkan bahwa tidur cukup delapan jam juga mempercepat konsolidasi memori pada peserta ujian.',
        },
      ],
    },
    questionText:
      'Urutan yang tepat untuk kolom Memperlemah (B) dan Tidak Memperlemah (S) dari baris 1 hingga 5 adalah...',
    options: [
      { key: 'A', text: 'BBSBS' },
      { key: 'B', text: 'BSBSS' },
      { key: 'C', text: 'SBSBS' },
      { key: 'D', text: 'BSBBS' },
      { key: 'E', text: 'SSBSB' },
    ],
    correctAnswer: 'B',
    formal: {
      analisisStimulus:
        'Terdapat dua klaim inti yang dapat diserang (diperlemah): (Klaim 1) mempertahankan memori jangka panjang hingga 2 tahun; dan (Klaim 2) menurunkan kelelahan mental saat ujian pemecahan masalah kompleks.',
      informasiPenting: [
        'Baris 1 menyerang Klaim 1 secara langsung (lupa >70% dalam 6 bulan) → Memperlemah (B).',
        'Baris 2 hanya membahas durasi persiapan kartu soal (bukan retensi 2 tahun maupun kelelahan saat ujian) → Tidak Memperlemah (S).',
        'Baris 3 menyerang Klaim 2 secara langsung melalui uji acak terkontrol → Memperlemah (B).',
        'Baris 4 hanya mengukur kuis harian jangka pendek pada kelompok kecil tanpa membantah memori 2 tahun atau kelelahan saat ujian kompleks → Tidak Memperlemah (S).',
        'Baris 5 menyajikan faktor pendukung lain (tidur cukup) yang tidak bertentangan dengan efektivitas active recall → Tidak Memperlemah (S).',
      ],
      langkahPenalaran: [
        'Evaluasi setiap baris satu per satu terhadap kedua klaim asli studi.',
        'Hasil berurutan: Baris 1 = B, Baris 2 = S, Baris 3 = B, Baris 4 = S, Baris 5 = S.',
        'Gabungkan urutan lima huruf: BSBSS.',
      ],
      alasanBenar:
        'Opsi B (BSBSS) tepat karena hanya baris 1 dan baris 3 yang secara langsung membantah klaim inti studi.',
      alasanOpsiSalah: {
        A: 'Keliru karena menilai baris 2 sebagai memperlemah (B) padahal durasi membuat kartu tidak membantah dua klaim inti.',
        B: 'Ini adalah jawaban benar (B-S-B-S-S).',
        C: 'Keliru pada baris 1, 2, 3, dan 4.',
        D: 'Keliru karena menganggap baris 4 (kuis harian jangka pendek, sampel kecil) mampu meruntuhkan klaim retensi 2 tahun.',
        E: 'Keliru pada baris 1 dan baris 5.',
      },
      kesimpulan: 'Urutan yang benar adalah BSBSS (opsi B).',
    },
    quick: {
      kataKunci: ['memori 2 tahun', 'kelelahan mental ujian kompleks', 'langsung membantah'],
      trikCepat:
        'Tandai klaim asli: [Retensi 2 tahun] & [Lelah mental turun]. Pernyataan yang bicara di luar dua kotak ini = S!',
      teknikEliminasi: [
        'Baris 1 bantah 2 tahun → B (eliminasi C, E).',
        'Baris 2 bicara waktu bikin kartu (di luar kotak) → S (eliminasi A).',
        'Baris 4 bicara kuis harian (bukan 2 tahun) → S (eliminasi D).',
      ],
      ringkasan: 'Tersisa B (BSBSS).',
    },
    spokenStimulus:
      'Sebuah studi pendidikan menyimpulkan bahwa metode active recall berjarak mampu mempertahankan daya ingat hingga dua tahun dan menurunkan kelelahan mental saat ujian kompleks. Evaluasi lima pernyataan pada tabel. Pernyataan 1: riset independen menemukan pengguna melupakan lebih dari 70 persen materi dalam enam bulan pertama. Pernyataan 2: waktu menyusun kartu soal 30 persen lebih lama. Pernyataan 3: uji acak terkontrol menemukan kelelahan mental lebih tinggi saat ujian kompleks. Pernyataan 4: sekelompok kecil penghafal semalam meraih nilai kuis harian lebih tinggi. Pernyataan 5: tidur delapan jam mempercepat konsolidasi memori.',
    spokenQuestion:
      'Tentukan urutan yang tepat untuk memperlemah atau B, dan tidak memperlemah atau S, dari baris satu hingga lima.',
  },
  {
    id: 5,
    category: 'Penalaran Deduktif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.6, b: 1.45, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Jika suatu perusahaan menerapkan audit energi berkala, maka biaya operasional pabriknya tidak melonjak.',
        'Jika suatu perusahaan mengganti mesin tua atau menggunakan panel surya, maka emisi karbonnya berada di bawah ambang regulasi.',
        'Saat ini, Perusahaan X mengalami lonjakan biaya operasional pabrik atau emisi karbonnya melampaui ambang regulasi.',
      ],
    },
    questionText: 'Simpulan yang PALING SAH berdasarkan ketiga pernyataan di atas adalah...',
    options: [
      {
        key: 'A',
        text: 'Perusahaan X tidak menerapkan audit energi berkala, dan tidak mengganti mesin tua atau tidak menggunakan panel surya.',
      },
      {
        key: 'B',
        text: 'Perusahaan X tidak menerapkan audit energi berkala, atau tidak mengganti mesin tua dan tidak menggunakan panel surya.',
      },
      {
        key: 'C',
        text: 'Perusahaan X tidak menerapkan audit energi berkala, tidak mengganti mesin tua, dan tidak menggunakan panel surya.',
      },
      {
        key: 'D',
        text: 'Perusahaan X menerapkan audit energi berkala, atau tidak mengganti mesin tua dan tidak menggunakan panel surya.',
      },
      {
        key: 'E',
        text: 'Tidak dapat ditarik simpulan yang sah.',
      },
    ],
    correctAnswer: 'B',
    formal: {
      analisisStimulus:
        'Gunakan notasi proposisi: A = audit energi berkala; B = biaya operasional melonjak; C = mengganti mesin tua; D = menggunakan panel surya; E = emisi di bawah ambang regulasi.',
      informasiPenting: [
        'Premis 1: A → ¬B (kontraposisi: B → ¬A).',
        'Premis 2: (C ∨ D) → E (kontraposisi: ¬E → ¬(C ∨ D)).',
        'Hukum De Morgan: ¬(C ∨ D) ekuivalen dengan (¬C ∧ ¬D).',
        'Premis 3: B ∨ ¬E.',
      ],
      langkahPenalaran: [
        'Dari kontraposisi Premis 1, jika B terjadi maka ¬A terjadi.',
        'Dari kontraposisi Premis 2, jika ¬E terjadi maka ¬C ∧ ¬D terjadi.',
        'Dengan aturan Dilema Konstruktif terhadap Premis 3 (B ∨ ¬E), disimpulkan ¬A ∨ (¬C ∧ ¬D).',
      ],
      alasanBenar:
        'Opsi B menerjemahkan ¬A ∨ (¬C ∧ ¬D) secara persis: tidak menerapkan audit energi berkala, ATAU tidak mengganti mesin tua DAN tidak menggunakan panel surya.',
      alasanOpsiSalah: {
        A: 'Keliru karena menukar operator "atau" menjadi "dan" serta "dan" menjadi "atau" (kesalahan De Morgan ganda).',
        B: 'Ini adalah jawaban benar karena merupakan hasil sah Dilema Konstruktif dan De Morgan.',
        C: 'Keliru karena menggunakan penghubung "dan" semua; cukup salah satu cabang disjungsi Premis 3 yang terjadi.',
        D: 'Keliru karena bagian pertama menyatakan A (bukan ¬A).',
        E: 'Keliru karena terdapat simpulan sah yang dapat diturunkan secara deduktif.',
      },
      kesimpulan: 'Simpulan paling sah adalah opsi B.',
    },
    quick: {
      kataKunci: ['kontraposisi', 'De Morgan', 'B atau tidak E'],
      trikCepat:
        'Terapkan negasi balik tiap premis: (1) B → ¬A. (2) ¬E → (¬C DAN ¬D). Karena premis 3 pakai ATAU, gabungkan keduanya dengan ATAU.',
      teknikEliminasi: [
        'Ubah "mengganti atau surya" → negasinya wajib "tidak mengganti DAN tidak surya" (coret A).',
        'Premis 3 adalah "atau", bukan "dan" (coret C).',
        'Lonjakan biaya membatalkan audit (coret D).',
      ],
      ringkasan: '¬A ∨ (¬C ∧ ¬D) = opsi B.',
    },
    spokenStimulus:
      'Premis satu: jika suatu perusahaan menerapkan audit energi berkala, maka biaya operasional pabriknya tidak melonjak. Premis dua: jika suatu perusahaan mengganti mesin tua atau menggunakan panel surya, maka emisi karbonnya berada di bawah ambang regulasi. Premis tiga: saat ini Perusahaan X mengalami lonjakan biaya operasional pabrik atau emisi karbonnya melampaui ambang regulasi.',
    spokenQuestion: 'Simpulan yang paling sah berdasarkan ketiga pernyataan di atas adalah?',
  },
  {
    id: 6,
    category: 'Penalaran Induktif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.2, b: 0.7, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Sejak pengelola pelabuhan logistik di Kabupaten W diganti tiga tahun lalu, waktu bongkar muat rata-rata turun 42% dan pendapatan daerah dari sektor pelabuhan meningkat tajam. Hal ini berbeda dengan masa pengelola sebelumnya yang gagal mengurai antrean kapal meskipun kapasitas dermaga sempat diperluas. Pengelola baru menyampaikan bahwa sejak awal masa tugasnya, perusahaan pelayaran diwajibkan mengunggah dokumen bea cukai secara terpadu 24 jam sebelum kapal bersandar.',
      ],
    },
    questionText:
      'Manakah pernyataan di bawah ini yang PALING TEPAT menjelaskan perbedaan keberhasilan antara kedua masa pengelolaan tersebut?',
    options: [
      {
        key: 'A',
        text: 'Pengelola baru dan pengelola lama sama-sama hanya mengandalkan perluasan fisik dermaga untuk menekan antrean.',
      },
      {
        key: 'B',
        text: 'Volume kapal kargo yang datang ke Kabupaten W secara kebetulan turun drastis selama tiga tahun terakhir.',
      },
      {
        key: 'C',
        text: 'Pengelola lama lebih berfokus pada perluasan fisik tanpa membenahi alur administrasi pra-sandar yang menjadi hambatan utama.',
      },
      {
        key: 'D',
        text: 'Seluruh nakhoda kapal pada masa pengelola baru secara pribadi lebih disiplin meskipun tidak ada perubahan aturan pelabuhan.',
      },
      {
        key: 'E',
        text: 'Baik perbaikan sistem dokumen maupun perluasan dermaga tidak berpengaruh terhadap kecepatan bongkar muat kapal.',
      },
    ],
    correctAnswer: 'C',
    formal: {
      analisisStimulus:
        'Teks membandingkan dua periode kepemimpinan dengan hasil berlawanan: periode lama gagal mengurai antrean walau dermaga diperluas; periode baru berhasil menurunkan waktu bongkar muat 42% melalui integrasi dokumen pra-sandar 24 jam.',
      informasiPenting: [
        'Perbedaan tindakan: lama = perluasan fisik dermaga; baru = kewajiban unggah dokumen terpadu 24 jam pra-sandar.',
        'Perbedaan hasil: lama = gagal mengurai antrean; baru = waktu bongkar muat turun 42% dan pendapatan naik tajam.',
      ],
      langkahPenalaran: [
        'Identifikasi penjelasan kausal yang menjembatani tindakan berbeda menuju hasil berbeda tanpa bertentangan dengan fakta.',
        'Opsi C tepat menggambarkan bahwa akar masalah antrean bukan sekadar ruang fisik, melainkan hambatan koordinasi dokumen sebelum kapal bersandar.',
      ],
      alasanBenar:
        'Opsi C menjelaskan secara logis dan konsisten mengapa kebijakan pengelola baru efektif sementara upaya fisik pengelola lama gagal.',
      alasanOpsiSalah: {
        A: 'Keliru karena pengelola baru menerapkan kewajiban dokumen terpadu pra-sandar, bukan hanya perluasan fisik.',
        B: 'Keliru karena jika volume turun drastis, pendapatan daerah tidak akan mudah meningkat tajam dan itu juga bukan penjelasan berdasarkan tindakan pengelola.',
        C: 'Ini adalah jawaban benar karena selaras dengan perbandingan strategi dan hasil kedua pengelola.',
        D: 'Bertentangan dengan teks yang jelas menyebutkan adanya perubahan aturan unggah dokumen 24 jam.',
        E: 'Bertentangan dengan fakta keberhasilan pengelola baru.',
      },
      kesimpulan: 'Pernyataan yang paling tepat adalah opsi C.',
    },
    quick: {
      kataKunci: ['perbedaan keberhasilan', 'perluasan dermaga', 'dokumen pra-sandar 24 jam'],
      trikCepat:
        'Cari opsi yang menyoroti kontras inti: [strategi lama: fisik] vs [strategi baru: alur dokumen].',
      teknikEliminasi: [
        'A bilang sama-sama fisik → salah.',
        'B melemahkan klaim pendapatan naik tajam → coret.',
        'D bilang tidak ada aturan baru → salah fakta.',
        'E menyangkal dampak → salah.',
      ],
      ringkasan: 'Kontras fisik vs administrasi langsung mengarah ke C.',
    },
    spokenStimulus:
      'Sejak pengelola pelabuhan logistik di Kabupaten W diganti tiga tahun lalu, waktu bongkar muat rata-rata turun 42 persen dan pendapatan daerah dari sektor pelabuhan meningkat tajam. Pada masa pengelola sebelumnya, antrean kapal gagal terurai meskipun kapasitas dermaga sempat diperluas. Pengelola baru mewajibkan perusahaan pelayaran mengunggah dokumen bea cukai secara terpadu 24 jam sebelum kapal bersandar.',
    spokenQuestion:
      'Manakah pernyataan di bawah ini yang paling tepat menjelaskan perbedaan keberhasilan antara kedua masa pengelolaan tersebut?',
  },
  {
    id: 7,
    category: 'Penalaran Deduktif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.15, b: 0.5, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Quinoa merupakan biji semu tinggi protein nabati yang mengandung sembilan asam amino esensial. Setiap 100 gram quinoa matang menyediakan sekitar 4,4 gram protein dan 2,8 gram serat pangan. Menurut catatan ahli gizi klinik, konsumsi quinoa lebih dari 300 gram per hari bagi individu dengan riwayat batu ginjal oksalat berisiko memicu peningkatan kadar oksalat urin secara signifikan. Sebaliknya, bagi individu sehat tanpa gangguan ginjal, quinoa aman dikonsumsi hingga 250 gram per hari.',
      ],
    },
    questionText: 'Pernyataan di bawah ini yang PASTI SALAH adalah...',
    options: [
      {
        key: 'A',
        text: 'Mengonsumsi 200 gram quinoa matang memberikan asupan protein sekitar 8,8 gram.',
      },
      {
        key: 'B',
        text: 'Individu dengan riwayat batu ginjal oksalat tetap bebas dari risiko peningkatan oksalat urin meski mengonsumsi 400 gram quinoa per hari.',
      },
      {
        key: 'C',
        text: 'Individu sehat tanpa gangguan ginjal masih berada dalam batas aman apabila mengonsumsi 250 gram quinoa setiap hari.',
      },
      {
        key: 'D',
        text: 'Penambahan quinoa dalam menu makan dapat turut membantu pemenuhan kebutuhan serat pangan harian.',
      },
      {
        key: 'E',
        text: 'Penderita riwayat batu ginjal oksalat sebaiknya membatasi konsumsi harian quinoa di bawah 300 gram.',
      },
    ],
    correctAnswer: 'B',
    formal: {
      analisisStimulus:
        'Pertanyaan mencari pernyataan yang PASTI SALAH, yakni pernyataan yang secara langsung berkontradiksi dengan fakta numerik atau ketentuan dalam bacaan.',
      informasiPenting: [
        '100 gram quinoa matang ≈ 4,4 gram protein dan 2,8 gram serat pangan.',
        'Riwayat batu ginjal oksalat + konsumsi >300 gram/hari → berisiko memicu peningkatan oksalat urin secara signifikan.',
        'Individu sehat → aman hingga 250 gram/hari.',
      ],
      langkahPenalaran: [
        'Bandingkan tiap opsi dengan ambang angka dan kelompok sasaran pada teks.',
        'Opsi B menyebut porsi 400 gram/hari (jelas >300 gram) pada penderita riwayat batu ginjal oksalat, lalu mengklaim "tetap bebas dari risiko". Ini berkontradiksi langsung.',
      ],
      alasanBenar:
        'Opsi B pasti salah karena secara frontal bertentangan dengan kalimat peringatan ahli gizi mengenai ambang 300 gram per hari.',
      alasanOpsiSalah: {
        A: 'Benar secara aritmetika: 2 × 4,4 = 8,8 gram protein.',
        B: 'Ini adalah jawaban yang diminta karena pasti salah menurut teks.',
        C: 'Benar karena 250 gram tepat berada pada batas aman individu sehat.',
        D: 'Benar karena quinoa mengandung 2,8 gram serat pangan per 100 gram.',
        E: 'Selaras dengan peringatan batas risiko 300 gram per hari.',
      },
      kesimpulan: 'Pernyataan yang pasti salah adalah opsi B.',
    },
    quick: {
      kataKunci: ['PASTI SALAH', 'lebih dari 300 gram', 'batu ginjal oksalat'],
      trikCepat:
        'Pada soal "PASTI SALAH", cari kalimat yang langsung membalik fakta angka dalam teks.',
      teknikEliminasi: [
        'A: 200/100 × 4,4 = 8,8 → sesuai.',
        'C: 250 g untuk orang sehat → sesuai.',
        'D & E → masuk akal dan selaras.',
      ],
      ringkasan: '400 g > 300 g tetapi diklaim bebas risiko → B pasti salah.',
    },
    spokenStimulus:
      'Quinoa adalah biji semu tinggi protein nabati dengan sembilan asam amino esensial. Setiap 100 gram quinoa matang mengandung sekitar 4,4 gram protein dan 2,8 gram serat pangan. Konsumsi lebih dari 300 gram per hari bagi individu dengan riwayat batu ginjal oksalat berisiko meningkatkan oksalat urin secara signifikan, sedangkan individu sehat aman hingga 250 gram per hari.',
    spokenQuestion: 'Pernyataan di bawah ini yang pasti salah adalah?',
  },
  {
    id: 8,
    category: 'Penalaran Induktif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.25, b: 0.85, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Latihan bermain dalam ansambel orkestra menuntut kemampuan memantau banyak jalur bunyi secara serentak (persepsi auditori analitis), membaca partitur kompleks secara waktu nyata, mematuhi aba-aba konduktor dengan disiplin tempo, serta menyesuaikan dinamika secara spontan ketika instrumen lain berubah ritme. Studi perkembangan menunjukkan bahwa peserta orkestra jangka panjang cenderung memiliki koordinasi tim yang matang dan kepekaan tinggi terhadap ketidakselarasan detail.',
      ],
    },
    questionText:
      'Jika seseorang aktif bermain dalam orkestra sejak usia remaja, simpulan penerapan karier masa dewasa yang PALING DIDUKUNG oleh teks adalah...',
    options: [
      {
        key: 'A',
        text: 'Ia dipastikan akan menjadi konduktor orkestra internasional karena terbiasa membaca partitur.',
      },
      {
        key: 'B',
        text: 'Ia berpotensi berkinerja baik sebagai pengatur lalu lintas udara yang menuntut pemantauan serentak, kepatuhan instruksi, dan penyesuaian cepat terhadap anomali.',
      },
      {
        key: 'C',
        text: 'Ia akan sukses menjadi atlet lari jarak pendek karena telah terbiasa menjaga tempo permainan.',
      },
      {
        key: 'D',
        text: 'Ia cenderung memilih pekerjaan riset tunggal tanpa kolaborasi karena selalu fokus pada instrumennya sendiri.',
      },
      {
        key: 'E',
        text: 'Ia pasti unggul dalam bidang audit perpajakan karena latihan orkestra mengasah perhitungan bunga majemuk.',
      },
    ],
    correctAnswer: 'B',
    formal: {
      analisisStimulus:
        'Teks merinci empat kompetensi hasil latihan orkestra: pemantauan serentak, pemrosesan informasi waktu nyata, disiplin koordinasi, dan respons adaptif terhadap anomali/ketidakselarasan.',
      informasiPenting: [
        'Memantau banyak sinyal secara serentak.',
        'Membaca dan menindaklanjuti data waktu nyata.',
        'Disiplin tempo/instruksi dan koordinasi tim yang matang.',
        'Peka terhadap ketidakselarasan detail dan adaptasi spontan.',
      ],
      langkahPenalaran: [
        'Uji kesepadanan profil kompetensi tiap profesi pada opsi jawaban dengan daftar kompetensi stimulus.',
        'Hindari opsi dengan klaim berlebihan ("dipastikan", "pasti") atau transfer yang tak nyambung (lari sprint, bunga majemuk).',
        'Pengatur lalu lintas udara (air traffic controller) memetakan langsung keempat kompetensi inti tersebut tanpa klaim absolut.',
      ],
      alasanBenar:
        'Opsi B memetakan secara presisi kompetensi pemantauan simultan, kepatuhan prosedur, dan respons cepat terhadap anomali, dengan diksi hati-hati "berpotensi".',
      alasanOpsiSalah: {
        A: 'Terlalu absolut ("dipastikan") dan tidak setiap pemain orkestra memenuhi syarat menjadi konduktor internasional.',
        B: 'Ini adalah jawaban benar karena selaras penuh dengan transfer keterampilan dalam stimulus.',
        C: 'Lari sprint menuntut ledakan otot fisik, bukan pemantauan multisinyal dan koordinasi ansambel.',
        D: 'Bertentangan langsung dengan fakta "koordinasi tim yang matang".',
        E: 'Menghubungkan orkestra dengan bunga majemuk merupakan lompatan logika tanpa dasar.',
      },
      kesimpulan: 'Simpulan penerapan yang paling didukung teks adalah opsi B.',
    },
    quick: {
      kataKunci: ['pemantauan serentak', 'waktu nyata', 'berpotensi', 'ketidakselarasan'],
      trikCepat:
        'Cocokkan daftar skill di teks dengan deskripsi profesi, sekaligus buang kata "pasti/dipastikan".',
      teknikEliminasi: [
        'A & E ada "dipastikan/pasti" → coret.',
        'C hanya bahas fisik tempo lari → kurang relevan.',
        'D bilang tanpa kolaborasi → kontradiksi.',
      ],
      ringkasan: 'Pemetaan skill paling pas tanpa overclaim ada pada B.',
    },
    spokenStimulus:
      'Latihan ansambel orkestra menuntut kemampuan memantau banyak jalur bunyi secara serentak, membaca partitur kompleks secara waktu nyata, mematuhi aba-aba dengan disiplin tempo, serta menyesuaikan dinamika saat terjadi perubahan ritme. Peserta orkestra jangka panjang cenderung memiliki koordinasi tim matang dan peka terhadap ketidakselarasan detail.',
    spokenQuestion:
      'Jika seseorang aktif bermain orkestra sejak remaja, simpulan penerapan karier masa dewasa yang paling didukung teks adalah?',
  },
  {
    id: 9,
    category: 'Penalaran Deduktif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.3, b: 0.75, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Jika suatu riset klinis memenuhi standar etika ketat, maka protokolnya telah disetujui komite independen, seluruh relawan menandatangani persetujuan sadar, data efek samping tidak disembunyikan, dan hasil uji dapat diaudit pihak eksternal.',
        'Diketahui bahwa pada Riset Z, protokolnya telah disetujui komite independen dan seluruh relawan menandatangani persetujuan sadar, namun data efek samping disembunyikan dari laporan sementara.',
      ],
    },
    questionText: 'Manakah simpulan yang PASTI BENAR berdasarkan informasi di atas?',
    options: [
      {
        key: 'A',
        text: 'Riset Z mungkin masih memenuhi standar etika ketat karena dua syarat utamanya sudah terpenuhi.',
      },
      {
        key: 'B',
        text: 'Riset Z tidak memenuhi standar etika ketat.',
      },
      {
        key: 'C',
        text: 'Komite independen turut terlibat dalam penyembunyian data efek samping Riset Z.',
      },
      {
        key: 'D',
        text: 'Hasil uji Riset Z dipastikan juga tidak dapat diaudit oleh pihak eksternal.',
      },
      {
        key: 'E',
        text: 'Standar etika ketat hanya ditentukan oleh keterbukaan data efek samping semata.',
      },
    ],
    correctAnswer: 'B',
    formal: {
      analisisStimulus:
        'Struktur premis berupa implikasi dengan konsekuen konjungsi (empat syarat terhubung oleh kata "dan"): P → (Q1 ∧ Q2 ∧ Q3 ∧ Q4).',
      informasiPenting: [
        'P = memenuhi standar etika ketat.',
        'Q1 benar (disetujui komite), Q2 benar (persetujuan sadar), Q3 salah (efek samping disembunyikan).',
        'Dalam logika konjungsi, satu saja komponen bernilai salah membuat keseluruhan (Q1 ∧ Q2 ∧ Q3 ∧ Q4) bernilai salah.',
      ],
      langkahPenalaran: [
        'Karena Q3 salah, maka (Q1 ∧ Q2 ∧ Q3 ∧ Q4) bernilai salah.',
        'Dengan Modus Tollens terhadap P → (Q1 ∧ Q2 ∧ Q3 ∧ Q4), diperoleh simpulan wajib ¬P.',
        'Artinya, Riset Z pasti tidak memenuhi standar etika ketat.',
      ],
      alasanBenar:
        'Opsi B menyatakan ¬P secara tegas dan tepat sesuai kaidah Modus Tollens pada konsekuen konjungtif.',
      alasanOpsiSalah: {
        A: 'Keliru karena dalam syarat konjungsi ("dan"), memenuhi sebagian syarat tidak pernah cukup untuk mempertahankan status P.',
        B: 'Ini adalah jawaban benar sesuai Modus Tollens.',
        C: 'Tidak berdasar; persetujuan komite tidak membuktikan keterlibatan dalam penyembunyian data.',
        D: 'Keliru karena status Q4 (dapat diaudit) tidak diketahui; kegagalan Q3 tidak otomatis menggagalkan Q4.',
        E: 'Keliru karena teks menyebut empat syarat sekaligus.',
      },
      kesimpulan: 'Simpulan pasti benar adalah opsi B.',
    },
    quick: {
      kataKunci: ['DAN', 'satu gagal semua gagal', 'Modus Tollens'],
      trikCepat:
        'Jika konsekuen memakai kata "DAN", cukup SATU syarat dilanggar maka subjek langsung GAGAL memenuhi premis depan.',
      teknikEliminasi: [
        'A bilang "mungkin masih memenuhi" → salah!',
        'C & D menebak hal yang tidak diceritakan.',
        'E mengabaikan tiga syarat lainnya.',
      ],
      ringkasan: 'Q3 gagal → P otomatis gugur → pilih B.',
    },
    spokenStimulus:
      'Jika suatu riset klinis memenuhi standar etika ketat, maka protokolnya telah disetujui komite independen, seluruh relawan menandatangani persetujuan sadar, data efek samping tidak disembunyikan, dan hasil uji dapat diaudit pihak eksternal. Pada Riset Z, protokolnya disetujui dan relawan menandatangani persetujuan, namun data efek samping disembunyikan dari laporan sementara.',
    spokenQuestion: 'Manakah simpulan yang pasti benar berdasarkan informasi di atas?',
  },
  {
    id: 10,
    category: 'Penalaran Induktif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.45, b: 1.15, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Skor rata-rata literasi keuangan lulusan program inkubasi wirausaha Aksara selalu mengalami kenaikan tajam setiap tahun selama empat tahun terakhir, sehingga kurikulumnya dinilai paling berhasil di tingkat nasional.',
      ],
    },
    questionText: 'Manakah pernyataan berikut yang PALING MEMPERLEMAH klaim tersebut?',
    options: [
      {
        key: 'A',
        text: 'Program inkubasi lain di tingkat provinsi mulai membuka kelas literasi keuangan pada tahun ketiga.',
      },
      {
        key: 'B',
        text: 'Jumlah pendaftar program Aksara meningkat dua kali lipat sejak tahun kedua berkat promosi daring.',
      },
      {
        key: 'C',
        text: 'Mulai tahun kedua, panitia Aksara hanya meluluskan peserta yang sejak tes masuk sudah berada di atas persentil 85.',
      },
      {
        key: 'D',
        text: 'Sebagian alumni Aksara menerima pendanaan awal dari investor lokal pada tahun keempat.',
      },
      {
        key: 'E',
        text: 'Materi perpajakan dasar pada kurikulum Aksara diperbarui setiap dua tahun sekali.',
      },
    ],
    correctAnswer: 'C',
    formal: {
      analisisStimulus:
        'Kalimat mengandung klaim sebab-akibat implisit: kenaikan skor rata-rata lulusan selama 4 tahun dianggap membuktikan keunggulan kurikulum Aksara secara nasional.',
      informasiPenting: [
        'Fakta klaim: skor rata-rata lulusan naik tajam tiap tahun.',
        'Kesimpulan yang diserang: kurikulum Aksara paling berhasil di tingkat nasional.',
      ],
      langkahPenalaran: [
        'Cari pernyataan yang menunjukkan bahwa kenaikan skor berasal dari faktor artifisial atau bias seleksi, bukan kualitas pengajaran kurikulum.',
        'Jika hanya peserta yang sejak awal sudah sangat pintar (persentil >85) yang diluluskan, skor lulusan otomatis melonjak meski kurikulumnya biasa saja.',
      ],
      alasanBenar:
        'Opsi C membongkar bias seleksi (selection bias) yang secara telak meruntuhkan validitas kesimpulan bahwa lonjakan skor disebabkan oleh keberhasilan kurikulum.',
      alasanOpsiSalah: {
        A: 'Tidak memengaruhi klaim kenaikan skor ataupun keberhasilan kurikulum Aksara.',
        B: 'Peningkatan pendaftar karena promosi justru bisa mengesankan daya tarik tinggi dan tidak membantah efektivitas kurikulum.',
        C: 'Ini adalah jawaban benar karena menghadirkan penjelasan alternatif berupa bias penyaringan.',
        D: 'Justru mendukung klaim keberhasilan program.',
        E: 'Pembaruan materi cenderung netral atau mendukung kualitas kurikulum.',
      },
      kesimpulan: 'Pernyataan yang paling memperlemah adalah opsi C.',
    },
    quick: {
      kataKunci: ['bias seleksi', 'persentil 85', 'bukan karena kurikulum'],
      trikCepat:
        'Untuk memperlemah klaim "output bagus berkat kurikulum", cari opsi yang bilang "inputnya saja yang disaring ketat sejak awal".',
      teknikEliminasi: [
        'D & E cenderung mendukung → coret.',
        'A & B tidak meruntuhkan hubungan kurikulum → skor.',
      ],
      ringkasan: 'Bias seleksi (C) langsung meruntuhkan klaim keunggulan kurikulum.',
    },
    spokenStimulus:
      'Skor rata-rata literasi keuangan lulusan program inkubasi wirausaha Aksara selalu mengalami kenaikan tajam setiap tahun selama empat tahun terakhir, sehingga kurikulumnya dinilai paling berhasil di tingkat nasional.',
    spokenQuestion: 'Manakah pernyataan berikut yang paling memperlemah klaim tersebut?',
  },
  {
    id: 11,
    category: 'Penalaran Deduktif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.5, b: 1.25, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Jika seluruh pemerintah daerah mengoptimalkan transportasi massal terintegrasi dan membatasi emisi kendaraan pribadi, maka kualitas udara perkotaan akan membaik secara berkelanjutan.',
      ],
    },
    questionText: 'Pernyataan di bawah ini yang PASTI SALAH berdasarkan kalimat tersebut adalah...',
    options: [
      {
        key: 'A',
        text: 'Sebagian pemerintah daerah tidak mengoptimalkan transportasi massal, tetapi kualitas udara perkotaan tetap membaik secara berkelanjutan.',
      },
      {
        key: 'B',
        text: 'Seluruh pemerintah daerah tidak mengoptimalkan transportasi massal dan tidak membatasi emisi kendaraan pribadi, maka kualitas udara tidak membaik.',
      },
      {
        key: 'C',
        text: 'Seluruh pemerintah daerah mengoptimalkan transportasi massal terintegrasi dan membatasi emisi kendaraan pribadi, tetapi kualitas udara perkotaan tidak membaik secara berkelanjutan.',
      },
      {
        key: 'D',
        text: 'Sebagian pemerintah daerah membatasi emisi kendaraan pribadi, tetapi kualitas udara perkotaan belum membaik secara berkelanjutan.',
      },
      {
        key: 'E',
        text: 'Seluruh pemerintah daerah mengoptimalkan transportasi massal, namun tidak membatasi emisi kendaraan pribadi, dan kualitas udara tetap buruk.',
      },
    ],
    correctAnswer: 'C',
    formal: {
      analisisStimulus:
        'Kalimat berbentuk implikasi P → Q. Dalam logika klasik, pernyataan yang PASTI SALAH (berkontradiksi langsung) adalah negasi dari P → Q, yaitu P ∧ ¬Q.',
      informasiPenting: [
        'P: seluruh pemerintah daerah mengoptimalkan transportasi massal terintegrasi DAN membatasi emisi kendaraan pribadi.',
        'Q: kualitas udara perkotaan membaik secara berkelanjutan.',
        'Negasi (P ∧ ¬Q): P benar terjadi, tetapi Q tidak terjadi.',
      ],
      langkahPenalaran: [
        'Periksa opsi mana yang menyatakan kedua syarat P terpenuhi secara utuh pada SELURUH pemerintah daerah, tetapi diakhiri dengan kegagalan Q.',
        'Opsi C memenuhi persis bentuk P ∧ ¬Q.',
      ],
      alasanBenar:
        'Opsi C adalah negasi logis sejati dari kalimat stimulus (P benar, Q salah), sehingga mustahil benar bersamaan dengan stimulus.',
      alasanOpsiSalah: {
        A: 'Masih mungkin benar karena P salah ("sebagian tidak") sehingga implikasi tetap bernilai benar.',
        B: 'Masih mungkin benar karena P salah.',
        C: 'Ini adalah jawaban benar (pasti salah terhadap stimulus) karena tepat berbentuk P ∧ ¬Q.',
        D: 'Masih mungkin benar karena syarat "seluruh daerah" pada P tidak terpenuhi.',
        E: 'Masih mungkin benar karena syarat kedua P ("membatasi emisi") tidak terpenuhi.',
      },
      kesimpulan: 'Pernyataan yang pasti salah adalah opsi C.',
    },
    quick: {
      kataKunci: ['PASTI SALAH', 'negasi implikasi', 'P terjadi tetapi Q gagal'],
      trikCepat:
        'Rumus kilat negasi "Jika P maka Q" adalah "P tetapi TIDAK Q". Pastikan kata "SELURUH" dan "DAN" tetap utuh pada bagian P!',
      teknikEliminasi: [
        'A & D memakai "sebagian" → bukan P utuh.',
        'B meniadakan P → bukan negasi.',
        'E membatalkan syarat kedua P → bukan P utuh.',
      ],
      ringkasan: 'Hanya C yang memuat P utuh + "tetapi tidak Q".',
    },
    spokenStimulus:
      'Jika seluruh pemerintah daerah mengoptimalkan transportasi massal terintegrasi dan membatasi emisi kendaraan pribadi, maka kualitas udara perkotaan akan membaik secara berkelanjutan.',
    spokenQuestion: 'Pernyataan di bawah ini yang pasti salah berdasarkan kalimat tersebut adalah?',
  },
  {
    id: 12,
    category: 'Penalaran Induktif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.25, b: 0.8, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Dinas Pariwisata Pulau N menyatakan bahwa lonjakan kunjungan wisatawan mancanegara dalam delapan bulan terakhir terutama disebabkan oleh beroperasinya rute penerbangan langsung baru dari tiga kota hub Asia tanpa transit.',
      ],
    },
    questionText:
      'Manakah pernyataan berikut yang, jika benar, PALING MEMPERKUAT penjelasan Dinas Pariwisata Pulau N?',
    options: [
      {
        key: 'A',
        text: 'Seluruh destinasi wisata lain di kawasan timur juga mencatat lonjakan wisatawan mancanegara akibat pelemahan nilai tukar mata uang.',
      },
      {
        key: 'B',
        text: 'Survei kedatangan bandara menunjukkan mayoritas tambahan wisatawan berasal dari tiga kota hub tersebut dan memilih Pulau N karena efisiensi penerbangan tanpa transit.',
      },
      {
        key: 'C',
        text: 'Maskapai domestik sudah rutin menawarkan potongan harga tiket antarpulau sejak lima tahun sebelumnya.',
      },
      {
        key: 'D',
        text: 'Jumlah hotel berbintang di Pulau N telah melampaui dua pulau tetangga sejak satu dekade lalu.',
      },
      {
        key: 'E',
        text: 'Jumlah rute penerbangan langsung dari benua Eropa tidak mengalami perubahan selama tiga tahun terakhir.',
      },
    ],
    correctAnswer: 'B',
    formal: {
      analisisStimulus:
        'Klaim sebab-akibat: [Sebab: rute langsung baru dari 3 kota hub Asia] → [Akibat: lonjakan wisatawan mancanegara 8 bulan terakhir].',
      informasiPenting: [
        'Penguat terkuat harus membuktikan tautan langsung antara sebab dan akibat, bukan sekadar korelasi waktu.',
        'Alternatif penyebab (kurs mata uang) justru memperlemah penjelasan awal.',
      ],
      langkahPenalaran: [
        'Opsi A memunculkan sebab pesaing (nilai tukar), sehingga melemahkan.',
        'Opsi C dan D merupakan kondisi lama (5 dan 10 tahun lalu), tidak menjelaskan lonjakan 8 bulan terakhir.',
        'Opsi B memverifikasi asal wisatawan (3 kota hub) sekaligus motif langsung (efisiensi tanpa transit).',
      ],
      alasanBenar:
        'Opsi B menyediakan bukti empiris langsung yang menyatukan asal lonjakan dan mekanisme penyebab sesuai klaim Dinas Pariwisata.',
      alasanOpsiSalah: {
        A: 'Justru memperlemah dengan mengajukan faktor alternatif global (nilai tukar).',
        B: 'Ini adalah jawaban benar karena langsung membuktikan rantai kausal.',
        C: 'Tidak relevan dengan wisatawan mancanegara maupun rentang waktu 8 bulan terakhir.',
        D: 'Faktor konstan selama satu dekade tidak dapat menjelaskan lonjakan mendadak 8 bulan terakhir.',
        E: 'Membahas pasar Eropa yang bukan fokus klaim tiga kota hub Asia.',
      },
      kesimpulan: 'Pernyataan penguat terkuat adalah opsi B.',
    },
    quick: {
      kataKunci: ['memperkuat', 'bukti langsung', 'tiga kota hub', 'tanpa transit'],
      trikCepat:
        'Pilih opsi yang mengunci DUA hal sekaligus: asal data sesuai sebab + alasan pelaku sesuai sebab.',
      teknikEliminasi: [
        'A = penyebab alternatif (memperlemah).',
        'C & D = kejadian lama.',
        'E = di luar topik Asia.',
      ],
      ringkasan: 'Survei langsung menghubungkan 3 hub Asia → lonjakan = B.',
    },
    spokenStimulus:
      'Dinas Pariwisata Pulau N menyatakan bahwa lonjakan kunjungan wisatawan mancanegara dalam delapan bulan terakhir terutama disebabkan oleh beroperasinya rute penerbangan langsung baru dari tiga kota hub Asia tanpa transit.',
    spokenQuestion:
      'Manakah pernyataan berikut yang jika benar paling memperkuat penjelasan Dinas Pariwisata Pulau N?',
  },
  {
    id: 13,
    category: 'Penalaran Deduktif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.45, b: 1.1, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Jika Raka mengaktifkan mode hemat daya, maka sinkronisasi awan pada laptopnya otomatis berhenti. Cadangan berkas harian Raka tidak terbarui apabila sinkronisasi awan otomatis berhenti. Tim audit kehilangan versi revisi terbaru jika cadangan berkas harian Raka tidak terbarui.',
      ],
    },
    questionText: 'Simpulan yang PALING SAH berdasarkan rangkaian pernyataan di atas adalah...',
    options: [
      {
        key: 'A',
        text: 'Jika tim audit kehilangan versi revisi terbaru, maka Raka mengaktifkan mode hemat daya.',
      },
      {
        key: 'B',
        text: 'Jika Raka tidak mengaktifkan mode hemat daya, maka tim audit tidak kehilangan versi revisi terbaru.',
      },
      {
        key: 'C',
        text: 'Jika tim audit tidak kehilangan versi revisi terbaru, maka Raka tidak mengaktifkan mode hemat daya.',
      },
      {
        key: 'D',
        text: 'Jika sinkronisasi awan tidak berhenti, maka cadangan berkas harian Raka pasti terbarui.',
      },
      {
        key: 'E',
        text: 'Jika tim audit kehilangan versi revisi terbaru, maka cadangan berkas harian Raka tetap terbarui.',
      },
    ],
    correctAnswer: 'C',
    formal: {
      analisisStimulus:
        'Misalkan A = aktif mode hemat daya; B = sinkronisasi berhenti; C = cadangan tidak terbarui; D = tim audit kehilangan revisi terbaru.',
      informasiPenting: [
        'Kalimat 1: A → B.',
        'Kalimat 2 ("... apabila ..."): B → C.',
        'Kalimat 3 ("... jika ..."): C → D.',
      ],
      langkahPenalaran: [
        'Dengan silogisme hipotetis berantai diperoleh A → D.',
        'Bentuk yang ekuivalen secara logika dengan A → D adalah kontraposisinya: ¬D → ¬A.',
        'Pernyataan ¬D → ¬A berbunyi: jika tim audit tidak kehilangan versi revisi terbaru, maka Raka tidak mengaktifkan mode hemat daya.',
      ],
      alasanBenar:
        'Opsi C adalah kontraposisi sah dari hasil rantai implikasi A → D.',
      alasanOpsiSalah: {
        A: 'Salah (D → A): menegaskan konsekuen tidak sah.',
        B: 'Salah (¬A → ¬D): menyangkal anteseden tidak sah.',
        C: 'Ini adalah jawaban benar (kontraposisi ¬D → ¬A).',
        D: 'Salah (¬B → ¬C): menyangkal anteseden dari Premis 2.',
        E: 'Salah karena D tidak menjamin ¬C.',
      },
      kesimpulan: 'Simpulan paling sah adalah opsi C.',
    },
    quick: {
      kataKunci: ['A → B → C → D', 'kontraposisi', '¬D → ¬A'],
      trikCepat:
        'Tarik garis lurus A → D. Tidak ada opsi A → D? Langsung cari kembarannya: BALIK dan NEGASI (¬D → ¬A).',
      teknikEliminasi: [
        'A cuma dibalik tanpa negasi → coret.',
        'B cuma dinegasi tanpa dibalik → coret.',
        'D cuma dinegasi tanpa dibalik → coret.',
        'E bertentangan dengan kalimat 3 → coret.',
      ],
      ringkasan: 'Balik + negasi dari A → D menghasilkan C.',
    },
    spokenStimulus:
      'Jika Raka mengaktifkan mode hemat daya, maka sinkronisasi awan pada laptopnya otomatis berhenti. Cadangan berkas harian Raka tidak terbarui apabila sinkronisasi awan otomatis berhenti. Tim audit kehilangan versi revisi terbaru jika cadangan berkas harian Raka tidak terbarui.',
    spokenQuestion: 'Simpulan yang paling sah berdasarkan rangkaian pernyataan di atas adalah?',
  },
  {
    id: 14,
    category: 'Penalaran Kuantitatif',
    formatLabel: 'Pilihan Ganda · Daftar Bernomor',
    language: 'id',
    irt: { a: 1.7, b: 1.65, c: 0.2 },
    stimulus: {
      type: 'numbered-list',
      leadParagraph:
        'Kurir A dan Kurir B berangkat dari Gudang Pusat menuju Bandara melalui rute yang sama dengan kecepatan rata-rata konstan. Perhatikan empat informasi berikut:',
      listTitle: 'Daftar Informasi Perjalanan',
      items: [
        {
          num: 1,
          text: 'Kecepatan rata-rata Kurir A tepat 25% lebih lambat dibandingkan kecepatan rata-rata Kurir B.',
        },
        {
          num: 2,
          text: 'Waktu tempuh Kurir B lebih cepat 30 menit dibandingkan waktu tempuh Kurir A.',
        },
        {
          num: 3,
          text: 'Jarak tempuh dari Gudang Pusat menuju Bandara adalah 90 km.',
        },
        {
          num: 4,
          text: 'Kurir A sempat memeriksa alamat pengiriman selama 10 menit sebelum berangkat.',
        },
      ],
    },
    questionText:
      'Kombinasi informasi manakah yang PALING TEPAT dan CUKUP untuk menentukan kecepatan rata-rata Kurir A?',
    options: [
      { key: 'A', text: '1 dan 2 saja' },
      { key: 'B', text: '1 dan 3 saja' },
      { key: 'C', text: '2 dan 3 saja' },
      { key: 'D', text: '1, 2, dan 3' },
      { key: 'E', text: '1, 2, dan 4' },
    ],
    correctAnswer: 'D',
    formal: {
      analisisStimulus:
        'Kita ingin menentukan nilai numerik unik v_A menggunakan relasi jarak-kecepatan-waktu: d = v × t, atau t = d / v.',
      informasiPenting: [
        'Info 1: v_A = 0,75 × v_B (dua variabel tak diketahui: v_A, v_B).',
        'Info 2: t_A − t_B = 0,5 jam ⇒ d/v_A − d/v_B = 0,5 (tiga variabel: d, v_A, v_B).',
        'Info 3: d = 90 km (menetapkan nilai d).',
        'Info 4: kejadian sebelum berangkat, tidak memengaruhi persamaan tempuh v_A.',
      ],
      langkahPenalaran: [
        'Gabungkan 1 dan 2: d/(0,75 v_B) − d/v_B = 0,5 ⇒ (1/3)·(d/v_B) = 0,5 ⇒ d/v_B = 1,5. Ini hanya memberi waktu tempuh Kurir B (t_B = 1,5 jam), belum kecepatan karena d belum diketahui.',
        'Gabungkan 1, 2, dan 3: substitusi d = 90 ke d/v_B = 1,5 menghasilkan 90/v_B = 1,5 ⇒ v_B = 60 km/jam.',
        'Gunakan Info 1: v_A = 0,75 × 60 = 45 km/jam (nilai tunggal dan pasti).',
      ],
      alasanBenar:
        'Opsi D (1, 2, dan 3) adalah kombinasi minimal yang cukup untuk menghitung nilai eksak v_A = 45 km/jam.',
      alasanOpsiSalah: {
        A: 'Hanya menghasilkan t_B = 1,5 jam dan t_A = 2 jam; tanpa jarak d, kecepatan tetap tak terhitung.',
        B: 'Tanpa selisih waktu, rasio kecepatan dan jarak tak membentuk persamaan waktu.',
        C: 'Memuat dua variabel kecepatan (v_A dan v_B) dalam satu persamaan sehingga tak bisa diselesaikan.',
        D: 'Ini adalah jawaban benar: v_B = 60 km/jam dan v_A = 45 km/jam.',
        E: 'Informasi 4 tidak memberi nilai jarak d.',
      },
      kesimpulan: 'Kombinasi informasi yang cukup adalah 1, 2, dan 3 (opsi D).',
    },
    quick: {
      kataKunci: ['3 variabel (d, v_A, v_B)', '3 persamaan', 'Info 4 pengecoh'],
      trikCepat:
        'Hitung jumlah variabel: d, v_A, v_B (3 variabel!). Minimal butuh 3 informasi matematis relevan. Info 4 cuma cerita sebelum berangkat → buang!',
      teknikEliminasi: [
        'A, B, C hanya 2 info untuk 3 variabel → coret.',
        'E memakai Info 4 (tidak relevan) → coret.',
      ],
      ringkasan: 'Info 1 + 2 + 3 menghasilkan v_A = 45 km/jam → D.',
    },
    spokenStimulus:
      'Kurir A dan Kurir B berangkat dari Gudang Pusat ke Bandara melalui rute yang sama dengan kecepatan rata-rata konstan. Informasi satu: kecepatan Kurir A tepat 25 persen lebih lambat dari Kurir B. Informasi dua: waktu tempuh Kurir B lebih cepat 30 menit dibanding Kurir A. Informasi tiga: jarak Gudang Pusat ke Bandara adalah 90 kilometer. Informasi empat: Kurir A memeriksa alamat selama 10 menit sebelum berangkat.',
    spokenQuestion:
      'Kombinasi informasi manakah yang paling tepat dan cukup untuk menentukan kecepatan rata-rata Kurir A?',
  },
  {
    id: 15,
    category: 'Penalaran Deduktif',
    formatLabel: 'Pilihan Ganda · Bahasa Buatan',
    language: 'id',
    irt: { a: 1.5, b: 1.3, c: 0.2 },
    stimulus: {
      type: 'artificial-language',
      leadText: 'Perhatikan tiga contoh penerjemahan kalimat dari bahasa buatan berikut ini:',
      examples: [
        {
          phrase: 'Dokter memeriksa berkas di klinik',
          translation: 'vasana dema porenlo mira',
        },
        {
          phrase: 'Perawat memeriksa obat di klinik',
          translation: 'vasana kovi porenlo talu',
        },
        {
          phrase: 'Dokter membawa resep di gudang',
          translation: 'nekona luri bateklo mira',
        },
      ],
      targetPhrase: 'Perawat memeriksa resep di gudang',
    },
    questionText:
      'Berdasarkan pola tata bahasa dan kosakata di atas, terjemahan yang tepat untuk kalimat "Perawat memeriksa resep di gudang" adalah...',
    options: [
      { key: 'A', text: 'talu porenlo luri nekona' },
      { key: 'B', text: 'neko luri porenlo talu' },
      { key: 'C', text: 'nekona luri porenlo talu' },
      { key: 'D', text: 'nekona kovi porenlo talu' },
      { key: 'E', text: 'nekona luri bateklo talu' },
    ],
    correctAnswer: 'C',
    formal: {
      analisisStimulus:
        'Bahasa buatan memiliki aturan urutan terbalik dari bahasa Indonesia: [Subjek] [Kata Kerja] [Objek] [di Tempat] → [Tempat+na] [Objek] [Kata Kerja+lo] [Subjek].',
      informasiPenting: [
        'Bandingkan contoh 1 & 2: sama-sama "memeriksa" (porenlo, posisi 3) dan "di klinik" (vasana, posisi 1). Maka Dokter = mira, Perawat = talu (posisi 4), berkas = dema, obat = kovi (posisi 2).',
        'Bandingkan contoh 1 & 3: sama-sama "Dokter" (mira, posisi 4). Maka "di gudang" = nekona (posisi 1), "membawa" = bateklo (posisi 3), "resep" = luri (posisi 2).',
      ],
      langkahPenalaran: [
        'Susun kalimat target sesuai pola [di Tempat] [Objek] [Kata Kerja] [Subjek].',
        'di gudang = nekona.',
        'resep = luri.',
        'memeriksa = porenlo.',
        'Perawat = talu.',
        'Gabungan: "nekona luri porenlo talu".',
      ],
      alasanBenar:
        'Opsi C tepat secara kosakata, penanda imbuhan (-na dan -lo), serta urutan terbalik keempat komponen kalimat.',
      alasanOpsiSalah: {
        A: 'Keliru karena mempertahankan urutan Indonesia (Subjek-Kerja-Objek-Tempat), bukan pola bahasa buatan.',
        B: 'Keliru karena menghilangkan akhiran lokasi "-na" pada "neko".',
        C: 'Ini adalah jawaban benar.',
        D: 'Keliru karena "kovi" berarti obat, bukan resep.',
        E: 'Keliru karena "bateklo" berarti membawa, bukan memeriksa.',
      },
      kesimpulan: 'Terjemahan yang benar adalah opsi C: nekona luri porenlo talu.',
    },
    quick: {
      kataKunci: ['posisi terbalik', 'nekona', 'luri', 'porenlo', 'talu'],
      trikCepat:
        'Jangan bedah semuanya! Cukup cocokkan satu perbedaan per posisi: akhir dengan "-na" di depan (coret A, B); kata ke-2 "resep" = luri (coret D); kata ke-3 "memeriksa" = porenlo (coret E).',
      teknikEliminasi: [
        'Posisi 1 wajib "nekona" → coret A, B.',
        'Posisi 2 wajib "luri" → coret D.',
        'Posisi 3 wajib "porenlo" → coret E.',
      ],
      ringkasan: 'Tersisa C: nekona luri porenlo talu.',
    },
    spokenStimulus:
      'Contoh satu: Dokter memeriksa berkas di klinik, diterjemahkan menjadi vasana dema porenlo mira. Contoh dua: Perawat memeriksa obat di klinik, diterjemahkan menjadi vasana kovi porenlo talu. Contoh tiga: Dokter membawa resep di gudang, diterjemahkan menjadi nekona luri bateklo mira.',
    spokenQuestion:
      'Bagaimanakah terjemahan yang tepat untuk kalimat: Perawat memeriksa resep di gudang?',
  },
];
