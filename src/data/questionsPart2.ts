import type { QuizQuestion } from '../types/quiz';

export const QUESTIONS_PART_2: QuizQuestion[] = [
  {
    id: 16,
    category: 'Penalaran Deduktif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.35, b: 0.95, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Semua modul sensor di Laboratorium V menggunakan kerangka titanium. Sebagian alat yang menggunakan kerangka titanium tidak dirancang untuk kondisi vakum tinggi.',
      ],
    },
    questionText: 'Berdasarkan informasi tersebut, manakah simpulan berikut yang PALING BENAR?',
    options: [
      {
        key: 'A',
        text: 'Sebagian modul sensor di Laboratorium V tidak dirancang untuk kondisi vakum tinggi.',
      },
      {
        key: 'B',
        text: 'Seluruh modul sensor di Laboratorium V dirancang untuk kondisi vakum tinggi.',
      },
      {
        key: 'C',
        text: 'Tidak semua alat yang menggunakan kerangka titanium dirancang untuk kondisi vakum tinggi.',
      },
      {
        key: 'D',
        text: 'Sebagian alat yang tidak menggunakan kerangka titanium pasti dirancang untuk kondisi vakum tinggi.',
      },
      {
        key: 'E',
        text: 'Seluruh alat yang tidak dirancang untuk kondisi vakum tinggi merupakan modul sensor di Laboratorium V.',
      },
    ],
    correctAnswer: 'C',
    formal: {
      analisisStimulus:
        'Terdapat dua premis kategoris: Premis 1 (universal afirmatif): ∀x (V(x) → T(x)). Premis 2 (partikular negatif): ∃x (T(x) ∧ ¬K(x)), dengan V = modul sensor Lab V, T = kerangka titanium, K = dirancang untuk vakum tinggi.',
      informasiPenting: [
        'Himpunan V seluruhnya berada di dalam himpunan T.',
        'Sebagian anggota T berada di luar himpunan K.',
        'Irisan antara V dan (T \\ K) tidak dijamin ada maupun tidak ada.',
      ],
      langkahPenalaran: [
        'Karena letak anggota T yang bukan K belum tentu bersinggungan dengan V, klaim mengenai V terhadap K tidak dapat dipastikan.',
        'Sebaliknya, pernyataan "sebagian T bukan K" secara langsung ekuivalen dengan "tidak semua T adalah K".',
      ],
      alasanBenar:
        'Opsi C adalah bentuk ekuivalen logis eksak dari Premis 2 ("sebagian alat berkerangka titanium tidak dirancang untuk vakum tinggi").',
      alasanOpsiSalah: {
        A: 'Keliru karena himpunan V dapat saja seluruhnya berada pada bagian T yang dirancang untuk vakum tinggi.',
        B: 'Keliru karena tidak ada informasi yang menjamin seluruh anggota V berada di dalam K.',
        C: 'Ini adalah jawaban benar karena pasti sah secara logis.',
        D: 'Keliru karena premis tidak pernah membahas sifat alat yang tidak berkerangka titanium.',
        E: 'Keliru karena membalik relasi dan melampaui ruang lingkup himpunan V.',
      },
      kesimpulan: 'Simpulan yang paling benar adalah opsi C.',
    },
    quick: {
      kataKunci: ['ekuivalen logis', 'tidak semua', 'sebagian ... tidak'],
      trikCepat:
        'Ingat jebakan Diagram Venn! Lingkaran V kecil ada di dalam T, sedangkan "sebagian T bukan K" bisa saja jatuh di luar V. Pilih opsi yang ekuivalen langsung: "sebagian bukan" = "tidak semua".',
      teknikEliminasi: [
        'A & B memaksa hubungan V dengan K padahal tak pasti → coret.',
        'D bicara di luar T → coret.',
        'E membalik seluruh himpunan → coret.',
      ],
      ringkasan: '"Sebagian T tidak K" ≡ "Tidak semua T adalah K" → C.',
    },
    spokenStimulus:
      'Semua modul sensor di Laboratorium V menggunakan kerangka titanium. Sebagian alat yang menggunakan kerangka titanium tidak dirancang untuk kondisi vakum tinggi.',
    spokenQuestion: 'Berdasarkan informasi tersebut, manakah simpulan berikut yang paling benar?',
  },
  {
    id: 17,
    category: 'Penalaran Induktif',
    formatLabel: 'Pilihan Ganda · Daftar Bernomor',
    language: 'id',
    irt: { a: 1.3, b: 0.85, c: 0.2 },
    stimulus: {
      type: 'numbered-list',
      leadParagraph:
        'Pendekatan flipped classroom kolaboratif mendorong siswa mempelajari konsep dasar secara mandiri melalui simulasi interaktif sebelum sesi tatap muka, sedangkan waktu kelas difokuskan pada diskusi studi kasus nyata, debat analitis antarkelompok, dan umpan balik langsung dari fasilitator. Perhatikan lima pernyataan berikut:',
      listTitle: 'Daftar Pernyataan',
      items: [
        {
          num: 1,
          text: 'Siswa tidak perlu memahami konsep dasar sebelum menghadiri sesi tatap muka di kelas.',
        },
        {
          num: 2,
          text: 'Waktu tatap muka lebih banyak diarahkan pada pendalaman analisis melalui interaksi antarkelompok.',
        },
        {
          num: 3,
          text: 'Setiap sekolah yang memakai flipped classroom otomatis meraih nilai kelulusan tertinggi secara nasional.',
        },
        {
          num: 4,
          text: 'Tahap penguasaan awal materi menuntut peran aktif siswa memanfaatkan media simulasi secara mandiri.',
        },
        {
          num: 5,
          text: 'Fasilitator hanya memberikan ceramah satu arah sepanjang berlangsungnya sesi kelas.',
        },
      ],
    },
    questionText:
      'Manakah DUA simpulan yang PALING DIDUKUNG oleh bacaan tersebut?',
    options: [
      { key: 'A', text: '1 dan 3' },
      { key: 'B', text: '1 dan 5' },
      { key: 'C', text: '2 dan 3' },
      { key: 'D', text: '2 dan 4' },
      { key: 'E', text: '4 dan 5' },
    ],
    correctAnswer: 'D',
    formal: {
      analisisStimulus:
        'Teks membagi alur flipped classroom menjadi dua fase: (a) pra-kelas mandiri lewat simulasi interaktif untuk konsep dasar, dan (b) tatap muka kolaboratif untuk diskusi kasus, debat analitis, serta umpan balik langsung.',
      informasiPenting: [
        'Pernyataan 1 bertentangan dengan kewajiban belajar konsep dasar sebelum sesi tatap muka.',
        'Pernyataan 2 tepat merangkum fokus waktu kelas pada diskusi kasus dan debat antarkelompok.',
        'Pernyataan 3 berisi klaim ekstrem ("otomatis tertinggi secara nasional") yang tak ada di teks.',
        'Pernyataan 4 tepat merangkum fase pra-kelas mandiri menggunakan simulasi interaktif.',
        'Pernyataan 5 bertentangan dengan peran fasilitator yang memberi umpan balik langsung dalam diskusi.',
      ],
      langkahPenalaran: [
        'Cocokkan kelima pernyataan terhadap dua fase inti flipped classroom.',
        'Hanya nomor 2 dan nomor 4 yang didukung langsung tanpa tambahan asumsi atau kontradiksi.',
      ],
      alasanBenar:
        'Opsi D (2 dan 4) secara presisi mewakili kedua fase pembelajaran yang dijelaskan dalam bacaan.',
      alasanOpsiSalah: {
        A: 'Keduanya salah (1 kontradiksi, 3 overclaim).',
        B: 'Keduanya bertentangan langsung dengan isi bacaan.',
        C: 'Pernyataan 3 tidak didukung bacaan.',
        D: 'Ini adalah jawaban benar (2 dan 4).',
        E: 'Pernyataan 5 bertentangan dengan konsep umpan balik diskusi.',
      },
      kesimpulan: 'Dua simpulan yang paling didukung adalah 2 dan 4 (opsi D).',
    },
    quick: {
      kataKunci: ['pra-kelas simulasi mandiri', 'tatap muka debat/diskusi'],
      trikCepat:
        'Singkirkan nomor yang ekstrem (3 ada "otomatis tertinggi") dan kontradiktif (1 & 5)!',
      teknikEliminasi: [
        'Ada 1 → coret A, B.',
        'Ada 3 → coret C.',
        'Ada 5 → coret E.',
      ],
      ringkasan: 'Tersisa D (2 dan 4).',
    },
    spokenStimulus:
      'Pendekatan flipped classroom kolaboratif mendorong siswa mempelajari konsep dasar secara mandiri melalui simulasi interaktif sebelum sesi tatap muka, sedangkan waktu kelas difokuskan pada diskusi studi kasus nyata, debat analitis antarkelompok, dan umpan balik langsung dari fasilitator. Pernyataan 1: siswa tidak perlu memahami konsep dasar sebelum tatap muka. Pernyataan 2: waktu tatap muka diarahkan pada pendalaman analisis antarkelompok. Pernyataan 3: setiap sekolah otomatis meraih kelulusan tertinggi nasional. Pernyataan 4: penguasaan awal menuntut peran aktif siswa memakai simulasi mandiri. Pernyataan 5: fasilitator hanya ceramah satu arah.',
    spokenQuestion: 'Manakah dua simpulan yang paling didukung oleh bacaan tersebut?',
  },
  {
    id: 18,
    category: 'Penalaran Induktif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.4, b: 1.05, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Pengamat A menyatakan, "Sebagian besar karyawan bekerja lebih produktif karena adanya fleksibilitas jam kerja jarak jauh."',
        'Pengamat B menyatakan, "Sebagian besar karyawan bekerja lebih produktif karena penerapan sistem bonus berbasis target mingguan."',
        'Data survei internal pada karyawan berproduktivitas tinggi di Perusahaan Q menunjukkan bahwa produktivitas mereka melonjak tajam sejak perusahaan menerapkan bonus target mingguan, meskipun jadwal kerja telah kembali diwajibkan penuh di kantor.',
      ],
    },
    questionText:
      'Manakah penilaian yang PALING TEPAT mengenai hubungan data tersebut terhadap pernyataan kedua pengamat?',
    options: [
      { key: 'A', text: 'Memperkuat pernyataan Pengamat A saja.' },
      {
        key: 'B',
        text: 'Memperkuat pernyataan Pengamat B sekaligus memperlemah pernyataan Pengamat A.',
      },
      { key: 'C', text: 'Memperlemah pernyataan Pengamat B sekaligus memperkuat pernyataan Pengamat A.' },
      { key: 'D', text: 'Memperkuat pernyataan Pengamat A dan Pengamat B.' },
      { key: 'E', text: 'Tidak relevan dengan pernyataan Pengamat A maupun Pengamat B.' },
    ],
    correctAnswer: 'B',
    formal: {
      analisisStimulus:
        'Terdapat dua hipotesis penyebab produktivitas tinggi: A (fleksibilitas kerja jarak jauh) dan B (bonus target mingguan). Data empiris memisahkan kedua faktor tersebut secara bersamaan.',
      informasiPenting: [
        'Produktivitas melonjak tajam ketika bonus target mingguan diberlakukan → sejalan dengan B.',
        'Lonjakan terjadi meskipun fleksibilitas kerja jarak jauh dicabut (wajib penuh di kantor) → berlawanan dengan A.',
      ],
      langkahPenalaran: [
        'Uji dampak data terhadap A: faktor A dihilangkan tetapi akibat (produktivitas tinggi) justru menguat → melemahkan klaim A.',
        'Uji dampak data terhadap B: faktor B hadir dan bertepatan langsung dengan lonjakan akibat → memperkuat klaim B.',
      ],
      alasanBenar:
        'Opsi B secara akurat menangkap dua efek simultan data terhadap masing-masing pengamat.',
      alasanOpsiSalah: {
        A: 'Keliru karena kerja jarak jauh sudah dihapus dalam data tersebut.',
        B: 'Ini adalah jawaban benar.',
        C: 'Membalik peran A dan B secara keliru.',
        D: 'Keliru karena data justru bertolak belakang dengan syarat kerja jarak jauh Pengamat A.',
        E: 'Keliru karena data secara eksplisit menguji kedua variabel yang diperdebatkan.',
      },
      kesimpulan: 'Penilaian paling tepat adalah opsi B.',
    },
    quick: {
      kataKunci: ['bonus diterapkan → naik', 'meskipun wajib di kantor'],
      trikCepat:
        'Pisahkan dua efek: [Bonus ada → produktivitas naik = B kuat], [WFH dihapus → produktivitas tetap naik = A lemah].',
      teknikEliminasi: [
        'A & D menyebut memperkuat A → coret.',
        'C terbalik → coret.',
        'E bilang tak relevan → coret.',
      ],
      ringkasan: 'B menguat, A melemah → pilih B.',
    },
    spokenStimulus:
      'Pengamat A menyatakan sebagian besar karyawan bekerja lebih produktif karena fleksibilitas jam kerja jarak jauh. Pengamat B menyatakan sebagian besar karyawan lebih produktif karena sistem bonus berbasis target mingguan. Data survei menunjukkan produktivitas melonjak tajam sejak perusahaan menerapkan bonus target mingguan, meskipun jadwal kerja kembali diwajibkan penuh di kantor.',
    spokenQuestion:
      'Manakah penilaian yang paling tepat mengenai hubungan data tersebut terhadap kedua pengamat?',
  },
  {
    id: 19,
    category: 'Penalaran Deduktif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.2, b: 0.65, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Limpasan pupuk sintetis berlebih dari lahan pertanian di hulu meningkatkan kadar nitrogen di danau. Lonjakan kadar nitrogen memicu ledakan pertumbuhan alga yang menghalangi masuknya cahaya matahari ke dasar perairan dan menurunkan kadar oksigen terlarut. Meskipun dinas lingkungan secara rutin memanen alga di permukaan, kematian massal ikan air tawar tetap terjadi karena penurunan kadar oksigen terlarut yang berkelanjutan.',
      ],
    },
    questionText: 'Berdasarkan informasi di atas, manakah pernyataan berikut yang BENAR?',
    options: [
      {
        key: 'A',
        text: 'Pemanenan alga di permukaan menyebabkan terjadinya kematian massal ikan air tawar.',
      },
      {
        key: 'B',
        text: 'Limpasan pupuk sintetis berlebih di hulu berkontribusi pada terjadinya kematian massal ikan air tawar.',
      },
      {
        key: 'C',
        text: 'Kematian massal ikan air tawar mengakibatkan lonjakan kadar nitrogen di danau.',
      },
      {
        key: 'D',
        text: 'Pemanenan alga yang tidak maksimal menyebabkan petani menambah penggunaan pupuk sintetis.',
      },
      {
        key: 'E',
        text: 'Penetrasi cahaya matahari ke dasar perairan meningkat seiring meluasnya ledakan pertumbuhan alga.',
      },
    ],
    correctAnswer: 'B',
    formal: {
      analisisStimulus:
        'Teks membentuk rantai kausal satu arah: limpasan pupuk berlebih → kadar nitrogen meningkat → ledakan alga → cahaya terhalang & oksigen turun → kematian massal ikan.',
      informasiPenting: [
        'Sebab awal: limpasan pupuk sintetis berlebih di hulu.',
        'Perantara: nitrogen naik → ledakan alga → oksigen terlarut turun.',
        'Akibat akhir: kematian massal ikan air tawar.',
        'Pemanenan alga merupakan upaya mitigasi yang belum menghentikan penurunan oksigen.',
      ],
      langkahPenalaran: [
        'Telusuri arah panah kausal dari awal hingga akhir.',
        'Hubungan transitif sah: limpasan pupuk sintetis berlebih berkontribusi pada kematian massal ikan air tawar.',
      ],
      alasanBenar:
        'Opsi B sesuai sepenuhnya dengan urutan transitif rantai sebab-akibat pada bacaan.',
      alasanOpsiSalah: {
        A: 'Keliru karena pemanenan alga adalah upaya penanganan, bukan penyebab kematian ikan.',
        B: 'Ini adalah jawaban benar.',
        C: 'Keliru karena membalik arah sebab-akibat.',
        D: 'Tidak ada hubungan kausal semacam ini di dalam teks.',
        E: 'Bertentangan dengan teks yang menyatakan cahaya justru terhalang oleh alga.',
      },
      kesimpulan: 'Pernyataan yang benar adalah opsi B.',
    },
    quick: {
      kataKunci: ['rantai transitif', 'pupuk → nitrogen → alga → oksigen turun → ikan mati'],
      trikCepat:
        'Gambar panah pendek: Pupuk → N → Alga → O2 turun → Ikan mati. Cek opsi mana yang arah panahnya TIDAK terbalik!',
      teknikEliminasi: [
        'A & D mencampuradukkan mitigasi sebagai penyebab.',
        'C arah panah terbalik.',
        'E kontradiksi soal cahaya.',
      ],
      ringkasan: 'Panah maju Pupuk → Ikan mati = B.',
    },
    spokenStimulus:
      'Limpasan pupuk sintetis berlebih di hulu meningkatkan kadar nitrogen danau. Lonjakan nitrogen memicu ledakan alga yang menghalangi cahaya matahari dan menurunkan oksigen terlarut. Meskipun dinas lingkungan memanen alga di permukaan, kematian massal ikan tetap terjadi karena penurunan oksigen terlarut yang berkelanjutan.',
    spokenQuestion: 'Berdasarkan informasi di atas, manakah pernyataan berikut yang benar?',
  },
  {
    id: 20,
    category: 'Penalaran Deduktif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.55, b: 1.4, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Apabila jaringan server cadangan tidak aktif, sebagian teknisi gagal mengunggah laporan inspeksi harian. Kondisi tersebut terjadi apabila tim pemeliharaan melakukan pembaruan perangkat lunak inti pada jam kerja.',
      ],
    },
    questionText: 'Manakah simpulan berikut yang BENAR?',
    options: [
      {
        key: 'A',
        text: 'Tim pemeliharaan tidak melakukan pembaruan perangkat lunak inti pada jam kerja apabila jaringan server cadangan aktif.',
      },
      {
        key: 'B',
        text: 'Sebagian teknisi gagal mengunggah laporan inspeksi harian apabila tim pemeliharaan tidak melakukan pembaruan perangkat lunak inti.',
      },
      {
        key: 'C',
        text: 'Jaringan server cadangan tidak aktif apabila sebagian teknisi gagal mengunggah laporan inspeksi harian.',
      },
      {
        key: 'D',
        text: 'Tim pemeliharaan melakukan pembaruan perangkat lunak inti apabila seluruh teknisi berhasil mengunggah laporan inspeksi harian.',
      },
      {
        key: 'E',
        text: 'Sebagian teknisi berhasil mengunggah laporan inspeksi harian apabila jaringan server cadangan tidak aktif.',
      },
    ],
    correctAnswer: 'A',
    formal: {
      analisisStimulus:
        'Terjemahkan kata "apabila" sebagai penanda anteseden (sebab): jika [klausa setelah apabila], maka [klausa utama]. Misalkan S = server cadangan aktif, G = sebagian teknisi gagal unggah, U = pembaruan perangkat lunak pada jam kerja.',
      informasiPenting: [
        'Kalimat 1: ¬S → G.',
        'Kalimat 2 ("Kondisi tersebut" merujuk pada ¬S): U → ¬S.',
        'Rantai gabungan: U → ¬S → G.',
      ],
      langkahPenalaran: [
        'Ambil kontraposisi dari Premis 2 (U → ¬S): ¬(¬S) → ¬U, yaitu S → ¬U.',
        'Terjemahkan kembali ke bahasa Indonesia: apabila jaringan server cadangan aktif (S), maka tim pemeliharaan tidak melakukan pembaruan perangkat lunak inti pada jam kerja (¬U).',
      ],
      alasanBenar:
        'Opsi A tepat merupakan kontraposisi sah S → ¬U dari premis kedua.',
      alasanOpsiSalah: {
        A: 'Ini adalah jawaban benar (kontraposisi S → ¬U).',
        B: 'Menyangkal anteseden (¬U → G) — tidak sah.',
        C: 'Menegaskan konsekuen (G → ¬S) — tidak sah.',
        D: 'Mencampuradukkan negasi dan urutan (¬G → U) — tidak sah.',
        E: 'Menulis ¬S → ¬G yang bertentangan langsung dengan kalimat pertama.',
      },
      kesimpulan: 'Simpulan yang benar adalah opsi A.',
    },
    quick: {
      kataKunci: ['apabila = syarat jika', 'kontraposisi', 'U → ¬S ≡ S → ¬U'],
      trikCepat:
        'Baca klausa SETELAH kata "apabila" sebagai bagian depan panah! Premis 2 = U → ¬S. Balik & negasi = S → ¬U.',
      teknikEliminasi: [
        'B menyangkal depan → coret.',
        'C membalik tanpa negasi → coret.',
        'D & E bertentangan dengan arah premis → coret.',
      ],
      ringkasan: 'Kontraposisi S → ¬U cocok persis dengan opsi A.',
    },
    spokenStimulus:
      'Apabila jaringan server cadangan tidak aktif, sebagian teknisi gagal mengunggah laporan inspeksi harian. Kondisi tersebut terjadi apabila tim pemeliharaan melakukan pembaruan perangkat lunak inti pada jam kerja.',
    spokenQuestion: 'Manakah simpulan berikut yang benar?',
  },
  {
    id: 21,
    category: 'Analisis Data & Visual',
    formatLabel: 'Pilihan Ganda · Grafik Batang Berkelompok',
    language: 'id',
    irt: { a: 1.5, b: 1.25, c: 0.2 },
    stimulus: {
      type: 'grouped-bar',
      leadText:
        'Grafik batang berikut menunjukkan data modal dan pendapatan (dalam juta rupiah) pada unit usaha Sinar Logistik selama lima tahun terakhir.',
      chartTitle: 'Modal dan Pendapatan Sinar Logistik (Tahun 1–5)',
      xLabel: 'Tahun ke-',
      yLabel: 'Nilai (juta rupiah)',
      unitLabel: 'jt',
      seriesAName: 'Modal',
      seriesBName: 'Pendapatan',
      yMax: 80,
      yStep: 10,
      categories: [
        { label: 'Tahun 1', seriesA: 20, seriesB: 32 },
        { label: 'Tahun 2', seriesA: 15, seriesB: 27 },
        { label: 'Tahun 3', seriesA: 25, seriesB: 43 },
        { label: 'Tahun 4', seriesA: 40, seriesB: 64 },
        { label: 'Tahun 5', seriesA: 50, seriesB: 70 },
      ],
    },
    questionText:
      'Berdasarkan grafik tersebut, pada tahun ke berapakah Sinar Logistik memperoleh PERSENTASE keuntungan terbesar?',
    options: [
      { key: 'A', text: 'Tahun ke-1' },
      { key: 'B', text: 'Tahun ke-2' },
      { key: 'C', text: 'Tahun ke-3' },
      { key: 'D', text: 'Tahun ke-4' },
      { key: 'E', text: 'Tahun ke-5' },
    ],
    correctAnswer: 'B',
    formal: {
      analisisStimulus:
        'Persentase keuntungan dihitung relatif terhadap modal, bukan hanya selisih nominal (laba kotor): Persentase Keuntungan = ((Pendapatan − Modal) / Modal) × 100%.',
      informasiPenting: [
        'Tahun 1: Modal = 20, Pendapatan = 32 → Laba = 12 → 12/20 = 60,0%.',
        'Tahun 2: Modal = 15, Pendapatan = 27 → Laba = 12 → 12/15 = 80,0%.',
        'Tahun 3: Modal = 25, Pendapatan = 43 → Laba = 18 → 18/25 = 72,0%.',
        'Tahun 4: Modal = 40, Pendapatan = 64 → Laba = 24 → 24/40 = 60,0%.',
        'Tahun 5: Modal = 50, Pendapatan = 70 → Laba = 20 → 20/50 = 40,0%.',
      ],
      langkahPenalaran: [
        'Hitung selisih (Pendapatan − Modal) setiap tahun.',
        'Bagi setiap laba dengan Modal pada tahun bersangkutan.',
        'Bandingkan seluruh rasio: 80% > 72% > 60% = 60% > 40%.',
      ],
      alasanBenar:
        'Tahun ke-2 mencatat persentase keuntungan tertinggi sebesar 80,0% (12 juta dari modal 15 juta).',
      alasanOpsiSalah: {
        A: 'Persentase keuntungannya hanya 60,0% (lebih kecil dari Tahun 2 dan 3).',
        B: 'Ini adalah jawaban benar (80,0%).',
        C: 'Persentase keuntungannya 72,0% — tinggi namun masih di bawah Tahun 2.',
        D: 'Meski laba nominal terbesar (24 juta), modalnya besar (40 juta) sehingga rasionya hanya 60,0%.',
        E: 'Meski pendapatan tertinggi (70 juta), modal 50 juta membuat persentase keuntungannya paling rendah (40,0%).',
      },
      kesimpulan: 'Persentase keuntungan terbesar terjadi pada Tahun ke-2 (opsi B).',
    },
    quick: {
      kataKunci: ['laba ÷ modal', 'Tahun 2 = 12/15', 'jebakan nominal'],
      trikCepat:
        'Jangan tertipu batang tertinggi (Tahun 5) atau selisih terpanjang (Tahun 4)! Bandingkan cepat rasio laba/modal: 12/20 = 0,6; 12/15 = 0,8; 18/25 = 0,72; 24/40 = 0,6; 20/50 = 0,4.',
      teknikEliminasi: [
        'Tahun 1 & 4 sama-sama 0,60 → coret.',
        'Tahun 5 cuma 0,40 → coret.',
        '0,80 > 0,72 → Tahun 2 menang!',
      ],
      ringkasan: 'Rasio tertinggi 80% ada pada Tahun ke-2 (opsi B).',
    },
    spokenStimulus:
      'Grafik batang menunjukkan modal dan pendapatan Sinar Logistik dalam juta rupiah selama lima tahun. Tahun 1: modal 20, pendapatan 32. Tahun 2: modal 15, pendapatan 27. Tahun 3: modal 25, pendapatan 43. Tahun 4: modal 40, pendapatan 64. Tahun 5: modal 50, pendapatan 70.',
    spokenQuestion:
      'Pada tahun ke berapakah Sinar Logistik memperoleh persentase keuntungan terbesar?',
  },
  {
    id: 22,
    category: 'Analisis Data & Visual',
    formatLabel: 'Pilihan Ganda · Grafik Sebar',
    language: 'id',
    irt: { a: 1.45, b: 1.1, c: 0.2 },
    stimulus: {
      type: 'scatter-plot',
      leadText:
        'Grafik sebar berikut menyajikan data waktu tempuh (jam) dan jarak tempuh (km) dari lima kendaraan kurir otonom: A, B, C, D, dan E.',
      chartTitle: 'Jarak vs Waktu Tempuh Lima Kendaraan',
      xLabel: 'Waktu Tempuh (jam)',
      yLabel: 'Jarak Tempuh (km)',
      xMax: 5,
      yMax: 80,
      points: [
        { label: 'A', x: 2.5, y: 45 },
        { label: 'B', x: 1.5, y: 30 },
        { label: 'C', x: 4.0, y: 74 },
        { label: 'D', x: 2.0, y: 42 },
        { label: 'E', x: 3.0, y: 57 },
      ],
    },
    questionText:
      'Berdasarkan grafik sebar di atas, kendaraan manakah yang melaju dengan kecepatan rata-rata PALING CEPAT?',
    options: [
      { key: 'A', text: 'Kendaraan A' },
      { key: 'B', text: 'Kendaraan B' },
      { key: 'C', text: 'Kendaraan C' },
      { key: 'D', text: 'Kendaraan D' },
      { key: 'E', text: 'Kendaraan E' },
    ],
    correctAnswer: 'D',
    formal: {
      analisisStimulus:
        'Kecepatan rata-rata didefinisikan sebagai v = Jarak / Waktu (y / x), yang secara geometris sama dengan kemiringan (gradien) garis lurus dari titik asal (0,0) ke masing-masing titik data.',
      informasiPenting: [
        'Kendaraan A (2,5 jam; 45 km) → v = 45 / 2,5 = 18,0 km/jam.',
        'Kendaraan B (1,5 jam; 30 km) → v = 30 / 1,5 = 20,0 km/jam.',
        'Kendaraan C (4,0 jam; 74 km) → v = 74 / 4,0 = 18,5 km/jam.',
        'Kendaraan D (2,0 jam; 42 km) → v = 42 / 2,0 = 21,0 km/jam.',
        'Kendaraan E (3,0 jam; 57 km) → v = 57 / 3,0 = 19,0 km/jam.',
      ],
      langkahPenalaran: [
        'Hitung nilai y/x secara eksak untuk kelima kendaraan.',
        'Urutkan dari tertinggi: D (21,0) > B (20,0) > E (19,0) > C (18,5) > A (18,0).',
      ],
      alasanBenar:
        'Kendaraan D memiliki kecepatan rata-rata tertinggi yaitu 21,0 km/jam (kemiringan terbesar dari titik asal).',
      alasanOpsiSalah: {
        A: 'Kecepatannya 18,0 km/jam (paling lambat).',
        B: 'Kecepatannya 20,0 km/jam (urutan kedua, hampir menyamai D).',
        C: 'Meski jaraknya terjauh (74 km), waktunya lama (4 jam) sehingga kecepatannya hanya 18,5 km/jam.',
        D: 'Ini adalah jawaban benar (21,0 km/jam).',
        E: 'Kecepatannya 19,0 km/jam.',
      },
      kesimpulan: 'Kendaraan paling cepat adalah Kendaraan D (opsi D).',
    },
    quick: {
      kataKunci: ['v = jarak ÷ waktu', 'gradien dari (0,0)'],
      trikCepat:
        'Bandingkan titik ke garis patokan v = 20 km/jam! B tepat di 20 (30 ÷ 1,5). D (42 ÷ 2 = 21) jelas DI ATAS 20! Yang lain semuanya di bawah 20 (A=18, C=18,5, E=19).',
      teknikEliminasi: [
        'A (45 < 50), C (74 < 80), E (57 < 60) → semua < 20 km/jam!',
        'B pas 20, D lebih dari 20 (42 > 40).',
      ],
      ringkasan: 'Hanya D yang menembus 20 km/jam (21 km/jam).',
    },
    spokenStimulus:
      'Grafik sebar menunjukkan waktu dalam jam dan jarak dalam kilometer. Titik A: 2,5 jam dan 45 km. Titik B: 1,5 jam dan 30 km. Titik C: 4 jam dan 74 km. Titik D: 2 jam dan 42 km. Titik E: 3 jam dan 57 km.',
    spokenQuestion:
      'Kendaraan manakah yang melaju dengan kecepatan rata-rata paling cepat?',
  },
  {
    id: 23,
    category: 'Analisis Data & Visual',
    formatLabel: 'Pilihan Ganda · Tabel Data',
    language: 'id',
    irt: { a: 1.35, b: 0.9, c: 0.2 },
    stimulus: {
      type: 'data-table',
      leadText:
        'Tabel berikut memuat perkembangan jumlah produksi empat komoditas perkebunan di Kecamatan R selama tahun 2022 hingga 2025.',
      tableTitle: 'Produksi Komoditas Perkebunan Kecamatan R (ton)',
      rowHeader: 'Komoditas',
      columns: ['2022', '2023', '2024', '2025'],
      unitNote: 'Satuan: ton per tahun',
      rows: [
        { name: 'Kopi Arabika', values: [120, 114, 105, 96] },
        { name: 'Kakao', values: [90, 96, 104, 115] },
        { name: 'Cengkeh', values: [85, 89, 91, 98] },
        { name: 'Lada', values: [100, 108, 102, 110] },
      ],
    },
    questionText:
      'Jika Kepala Dinas Pertanian meninjau tabel tersebut, rekomendasi kebijakan yang PALING TEPAT untuk disampaikan adalah...',
    options: [
      {
        key: 'A',
        text: 'Membina petani cengkeh secara darurat karena produksi cengkeh selalu menjadi yang terendah setiap tahunnya.',
      },
      {
        key: 'B',
        text: 'Memprioritaskan penyuluhan dan evaluasi teknis bagi petani kopi arabika karena produksinya terus mengalami penurunan dari tahun 2022 hingga 2025.',
      },
      {
        key: 'C',
        text: 'Menghentikan bantuan bagi petani kakao karena tren produksinya cenderung merosot tajam pada dua tahun terakhir.',
      },
      {
        key: 'D',
        text: 'Mengevaluasi total program pertanian karena total produksi keempat komoditas mencapai puncak pada tahun 2022 dan terus turun sesudahnya.',
      },
      {
        key: 'E',
        text: 'Memfokuskan bantuan pemupukan hanya pada lada karena produksi lada mengalami penurunan beruntun tiga tahun terakhir.',
      },
    ],
    correctAnswer: 'B',
    formal: {
      analisisStimulus:
        'Analisis dilakukan dengan memeriksa tren tiap baris komoditas serta total produksi tiap kolom tahun.',
      informasiPenting: [
        'Kopi Arabika: 120 → 114 → 105 → 96 (turun beruntun −24 ton / −20%).',
        'Kakao: 90 → 96 → 104 → 115 (naik beruntun +25 ton).',
        'Cengkeh: 85 → 89 → 91 → 98 (naik beruntun +13 ton; tahun 2025 sudah lebih tinggi dari kopi arabika 96).',
        'Lada: 100 → 108 → 102 → 110 (naik bersih +10 ton, hanya turun sekali di 2024).',
        'Total produksi tahunan: 2022 = 395; 2023 = 407; 2024 = 402; 2025 = 419 ton (tertinggi).',
      ],
      langkahPenalaran: [
        'Cek kebenaran faktual klaim data pada masing-masing opsi.',
        'Hanya opsi B yang menyajikan fakta tren akurat dan rekomendasi relevan.',
      ],
      alasanBenar:
        'Kopi arabika adalah satu-satunya komoditas yang mengalami tren penurunan konsisten selama empat tahun berturut-turut, sehingga sangat tepat diprioritaskan penyuluhannya.',
      alasanOpsiSalah: {
        A: 'Keliru karena pada tahun 2025 produksi cengkeh (98 ton) melampaui kopi arabika (96 ton), lagipula tren cengkeh selalu naik.',
        B: 'Ini adalah jawaban benar.',
        C: 'Keliru karena kakao justru meningkat konsisten setiap tahun.',
        D: 'Keliru karena total produksi tertinggi justru terjadi pada tahun 2025 (419 ton), bukan 2022 (395 ton).',
        E: 'Keliru karena lada hanya turun pada 2024 lalu naik lagi di 2025.',
      },
      kesimpulan: 'Rekomendasi kebijakan paling tepat adalah opsi B.',
    },
    quick: {
      kataKunci: ['tren turun beruntun', 'Kopi Arabika', 'total 2025 = 419'],
      trikCepat:
        'Pindai baris mana yang angkanya makin kecil tiap tahun: hanya Kopi Arabika (120→114→105→96). Tiga komoditas lain semuanya berakhir lebih tinggi dari 2022!',
      teknikEliminasi: [
        'A salah cek 2025 (98 > 96).',
        'C, D, E semuanya membalik fakta tabel.',
      ],
      ringkasan: 'Satu-satunya tren turun konsisten = Kopi Arabika → B.',
    },
    spokenStimulus:
      'Tabel produksi perkebunan Kecamatan R dalam ton dari 2022 sampai 2025. Kopi Arabika: 120, 114, 105, 96. Kakao: 90, 96, 104, 115. Cengkeh: 85, 89, 91, 98. Lada: 100, 108, 102, 110.',
    spokenQuestion:
      'Rekomendasi kebijakan manakah yang paling tepat untuk disampaikan Kepala Dinas Pertanian?',
  },
  {
    id: 24,
    category: 'Analisis Data & Visual',
    formatLabel: 'Pilihan Ganda · Grafik Garis Multi-Seri',
    language: 'id',
    irt: { a: 1.4, b: 1.0, c: 0.2 },
    stimulus: {
      type: 'multi-line',
      leadText:
        'Grafik garis berikut menunjukkan jumlah unit terjual untuk tiga model perangkat audio (Seri Aether, Seri Nova, dan Seri Pulse) dari Senin hingga Jumat.',
      chartTitle: 'Penjualan Harian Tiga Model Perangkat Audio',
      xLabel: 'Hari',
      yLabel: 'Jumlah Unit Terjual',
      yMax: 20,
      yStep: 4,
      xLabels: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'],
      series: [
        {
          name: 'Seri Aether',
          color: '#0052D4',
          marker: 'circle',
          values: [12, 14, 15, 17, 18],
        },
        {
          name: 'Seri Nova',
          color: '#06B6D4',
          marker: 'diamond',
          dash: '6 4',
          values: [16, 13, 14, 10, 14],
        },
        {
          name: 'Seri Pulse',
          color: '#0A192F',
          marker: 'square',
          dash: '2 4',
          values: [10, 12, 11, 15, 9],
        },
      ],
    },
    questionText:
      'Berdasarkan grafik garis tersebut, TOTAL penjualan ketiga model terbanyak terjadi pada hari...',
    options: [
      { key: 'A', text: 'Senin' },
      { key: 'B', text: 'Selasa' },
      { key: 'C', text: 'Rabu' },
      { key: 'D', text: 'Kamis' },
      { key: 'E', text: 'Jumat' },
    ],
    correctAnswer: 'D',
    formal: {
      analisisStimulus:
        'Total penjualan harian dihitung dengan menjumlahkan nilai ketiga seri (Aether + Nova + Pulse) pada setiap hari Senin hingga Jumat.',
      informasiPenting: [
        'Senin: 12 + 16 + 10 = 38 unit.',
        'Selasa: 14 + 13 + 12 = 39 unit.',
        'Rabu: 15 + 14 + 11 = 40 unit.',
        'Kamis: 17 + 10 + 15 = 42 unit.',
        'Jumat: 18 + 14 + 9 = 41 unit.',
      ],
      langkahPenalaran: [
        'Baca nilai tiap titik dengan cermat menggunakan label sumbu Y.',
        'Jumlahkan ketiga model pada setiap hari.',
        'Bandingkan total: 42 (Kamis) > 41 (Jumat) > 40 (Rabu) > 39 (Selasa) > 38 (Senin).',
      ],
      alasanBenar:
        'Hari Kamis memiliki total penjualan tertinggi sebesar 42 unit meskipun Seri Nova menyentuh titik terendah (10 unit).',
      alasanOpsiSalah: {
        A: 'Total Senin 38 unit (terendah).',
        B: 'Total Selasa 39 unit.',
        C: 'Total Rabu 40 unit.',
        D: 'Ini adalah jawaban benar (42 unit).',
        E: 'Meski Seri Aether tertinggi (18 unit), anjloknya Seri Pulse (9 unit) membuat total Jumat hanya 41 unit.',
      },
      kesimpulan: 'Total penjualan terbanyak terjadi pada hari Kamis (opsi D).',
    },
    quick: {
      kataKunci: ['jumlah vertikal', 'Kamis = 42', 'Jumat = 41'],
      trikCepat:
        'Bandingkan cepat selisih Kamis vs Jumat saja setelah menyingkirkan Senin–Rabu: Aether (+1 di Jumat), Nova (+4 di Jumat), Pulse (−6 di Jumat) ⇒ Jumat kalah 1 unit (1 + 4 − 6 = −1)!',
      teknikEliminasi: [
        'Senin 38, Selasa 39, Rabu 40 → semuanya di bawah 41.',
        'Jumat (41) kalah 1 unit dari Kamis (42).',
      ],
      ringkasan: 'Total tertinggi 42 unit terjadi pada hari Kamis (D).',
    },
    spokenStimulus:
      'Grafik garis penjualan tiga model audio dari Senin hingga Jumat. Senin: Aether 12, Nova 16, Pulse 10. Selasa: Aether 14, Nova 13, Pulse 12. Rabu: Aether 15, Nova 14, Pulse 11. Kamis: Aether 17, Nova 10, Pulse 15. Jumat: Aether 18, Nova 14, Pulse 9.',
    spokenQuestion: 'Total penjualan ketiga model terbanyak terjadi pada hari apa?',
  },
  {
    id: 25,
    category: 'Penalaran Kuantitatif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.55, b: 1.35, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Jumlah pengguna aktif platform riset terbuka di Kota Aurora selalu berlipat ganda setiap 5 tahun. Namun, setiap tepat kelipatan 15 tahun sejak tahun 2020 (sesaat setelah penggandaan pada tahun tersebut), dilakukan migrasi server yang mengurangi tepat 25% jumlah pengguna aktif saat itu.',
        'Apabila pada tahun 2020 terdapat 4.000 pengguna aktif, ...',
      ],
    },
    questionText:
      'Pada tahun berapakah jumlah pengguna aktif di Kota Aurora PERTAMA KALI melampaui 200.000 pengguna?',
    options: [
      { key: 'A', text: '2045' },
      { key: 'B', text: '2050' },
      { key: 'C', text: '2055' },
      { key: 'D', text: '2060' },
      { key: 'E', text: '2065' },
    ],
    correctAnswer: 'C',
    formal: {
      analisisStimulus:
        'Pertumbuhan eksponensial dengan pengali 2 tiap 5 tahun disertai koreksi ×0,75 tepat pada tahun kelipatan 15 tahun sejak 2020 (yaitu 2035, 2050, dst.) setelah penggandaan berlangsung.',
      informasiPenting: [
        '2020: 4.000 pengguna.',
        '2025: 4.000 × 2 = 8.000 pengguna.',
        '2030: 8.000 × 2 = 16.000 pengguna.',
        '2035 (15 th): (16.000 × 2) × 0,75 = 32.000 × 0,75 = 24.000 pengguna.',
        '2040: 24.000 × 2 = 48.000 pengguna.',
        '2045: 48.000 × 2 = 96.000 pengguna.',
        '2050 (30 th): (96.000 × 2) × 0,75 = 192.000 × 0,75 = 144.000 pengguna.',
        '2055: 144.000 × 2 = 288.000 pengguna (> 200.000).',
      ],
      langkahPenalaran: [
        'Simulasikan pertumbuhan per 5 tahun secara berurutan.',
        'Jangan melupakan pengurangan 25% tepat setelah penggandaan di tahun 2035 dan 2050.',
        'Pada 2050 nilai akhir belum mencapai 200.000 (hanya 144.000). Batas 200.000 pertama kali dilampaui pada 2055 (288.000).',
      ],
      alasanBenar:
        'Tahun 2055 adalah pertama kalinya jumlah pengguna melampaui 200.000 dengan nilai 288.000.',
      alasanOpsiSalah: {
        A: 'Pada 2045 baru mencapai 96.000 pengguna.',
        B: 'Jebakan klasik bila melupakan migrasi −25% (tanpa migrasi: 256.000); nilai riil 2050 adalah 144.000.',
        C: 'Ini adalah jawaban benar (288.000 > 200.000).',
        D: 'Pada 2060 sudah mencapai 576.000 (bukan pertama kali).',
        E: 'Terlalu jauh setelah ambang 200.000 terlampaui.',
      },
      kesimpulan: 'Ambang 200.000 pengguna pertama kali terlampaui pada tahun 2055 (opsi C).',
    },
    quick: {
      kataKunci: ['kali 2 tiap 5 th', '× 0,75 tiap 15 th', '2050 jebakan'],
      trikCepat:
        'Ubah satuan ke ribuan (4→8→16→24→48→96→144→288). Pada tahun 2035 dan 2050 cukup kalikan 1,5 (karena 2 × 0,75 = 1,5)!',
      teknikEliminasi: [
        '2050: 96 × 1,5 = 144 ribu (belum 200 ribu) → coret A, B.',
        '2055: 144 × 2 = 288 ribu (> 200 ribu) → berhenti di C!',
      ],
      ringkasan: 'Pengali sakti 1,5 pada tahun kelipatan 15 → tembus 200 ribu di 2055 (C).',
    },
    spokenStimulus:
      'Jumlah pengguna aktif platform riset Kota Aurora berlipat ganda setiap lima tahun. Setiap kelipatan lima belas tahun sejak tahun 2020, sesaat setelah penggandaan, terjadi migrasi server yang mengurangi 25 persen pengguna aktif. Pada tahun 2020 terdapat 4.000 pengguna aktif.',
    spokenQuestion:
      'Pada tahun berapakah jumlah pengguna aktif pertama kali melampaui 200.000 pengguna?',
  },
  {
    id: 26,
    category: 'Penalaran Kuantitatif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.65, b: 1.55, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Bima memiliki anggaran sebesar Rp145.000 untuk membeli pensil mekanik bagi peserta pelatihan. Sebuah toko menjual tiga jenis paket yang tidak dapat dipecah: Paket Besar berisi 20 buah seharga Rp48.000, Paket Sedang berisi 12 buah seharga Rp26.000, dan Paket Satuan berisi 1 buah seharga Rp3.000.',
      ],
    },
    questionText:
      'Jumlah MAKSIMUM pensil mekanik yang dapat dibeli Bima dengan anggaran tersebut adalah...',
    options: [
      { key: 'A', text: '59 buah' },
      { key: 'B', text: '60 buah' },
      { key: 'C', text: '62 buah' },
      { key: 'D', text: '64 buah' },
      { key: 'E', text: '65 buah' },
    ],
    correctAnswer: 'E',
    formal: {
      analisisStimulus:
        'Ini adalah masalah optimasi diskrit (knapsack). Jangan otomatis memilih paket terbesar; hitung terlebih dahulu harga satuan masing-masing paket!',
      informasiPenting: [
        'Paket Besar: Rp48.000 ÷ 20 = Rp2.400 per buah.',
        'Paket Sedang: Rp26.000 ÷ 12 ≈ Rp2.166,67 per buah (PALING HEMAT).',
        'Paket Satuan: Rp3.000 per buah.',
      ],
      langkahPenalaran: [
        'Uji seluruh kemungkinan jumlah Paket Besar (b) dari 0 sampai 3:',
        '• b = 0: maks 5 Paket Sedang (Rp130.000, sisa Rp15.000) → 5 Satuan. Total = (5×12) + 5 = 65 buah.',
        '• b = 1 (Rp48.000, sisa Rp97.000): maks 3 Sedang (Rp78.000, sisa Rp19.000) → 6 Satuan. Total = 20 + 36 + 6 = 62 buah.',
        '• b = 2 (Rp96.000, sisa Rp49.000): maks 1 Sedang (Rp26.000, sisa Rp23.000) → 7 Satuan. Total = 40 + 12 + 7 = 59 buah.',
        '• b = 3 (Rp144.000, sisa Rp1.000): 0 Satuan. Total = 60 buah.',
      ],
      alasanBenar:
        'Kombinasi 5 Paket Sedang + 5 Paket Satuan tepat menghabiskan Rp145.000 dan menghasilkan jumlah maksimum 65 buah pensil.',
      alasanOpsiSalah: {
        A: 'Diperoleh dari 2 Besar + 1 Sedang + 7 Satuan (bukan maksimum).',
        B: 'Jebakan greedy jika langsung membeli 3 Paket Besar (sisa Rp1.000 hangus).',
        C: 'Diperoleh dari 1 Besar + 3 Sedang + 6 Satuan.',
        D: 'Bukan hasil optimum dari kombinasi anggaran.',
        E: 'Ini adalah jawaban benar (65 buah).',
      },
      kesimpulan: 'Jumlah maksimum pensil mekanik yang dapat dibeli adalah 65 buah (opsi E).',
    },
    quick: {
      kataKunci: ['cek harga satuan!', 'Paket Sedang termurah'],
      trikCepat:
        'Selalu cek harga per buah! Besar = 2.400, Sedang = 2.167 (termurah!). Borong Paket Sedang sebanyak mungkin: 5 × 26rb = 130rb (60 buah), sisa 15rb beli 5 satuan → total 65 buah!',
      teknikEliminasi: [
        'Jangan langsung ambil 3 Besar (= 60 buah)!',
        '5 Sedang saja sudah 60 buah dan masih ada sisa Rp15.000!',
      ],
      ringkasan: '5 Sedang + 5 Satuan = 65 buah (opsi E).',
    },
    spokenStimulus:
      'Bima memiliki anggaran Rp145.000. Paket Besar berisi 20 pensil seharga Rp48.000. Paket Sedang berisi 12 pensil seharga Rp26.000. Paket Satuan berisi 1 pensil seharga Rp3.000.',
    spokenQuestion:
      'Berapakah jumlah maksimum pensil mekanik yang dapat dibeli Bima?',
  },
  {
    id: 27,
    category: 'Penalaran Kuantitatif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.55, b: 1.4, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Sebuah laboratorium menyiapkan 75 liter larutan nutrisi homogen yang terdiri atas air murni, konsentrat A, dan konsentrat B. Perbandingan volume air murni terhadap konsentrat A adalah 5 : 2, sedangkan perbandingan volume konsentrat A terhadap konsentrat B adalah 3 : 2.',
        'Dari tangki tersebut, tepat 25 liter larutan campuran diambil untuk pengujian, kemudian ke dalam sisa larutan di tangki ditambahkan 10 liter air murni.',
      ],
    },
    questionText:
      'Berapakah selisih volume air murni dan konsentrat A di dalam tangki pada kondisi akhir?',
    options: [
      { key: 'A', text: '18 liter' },
      { key: 'B', text: '24 liter' },
      { key: 'C', text: '28 liter' },
      { key: 'D', text: '32 liter' },
      { key: 'E', text: '37 liter' },
    ],
    correctAnswer: 'C',
    formal: {
      analisisStimulus:
        'Rasio diberikan secara berantai (dua tahap), kemudian terjadi pengambilan campuran homogen (proporsi tetap sama) diikuti penambahan air murni saja.',
      informasiPenting: [
        'Air : A = 5 : 2 = 15 : 6.',
        'A : B = 3 : 2 = 6 : 4.',
        'Rasio gabungan Air : A : B = 15 : 6 : 4 (jumlah bagian = 25).',
        'Volume awal 75 L (1 bagian = 3 L): Air = 45 L, A = 18 L, B = 12 L.',
      ],
      langkahPenalaran: [
        'Pengambilan 25 L campuran homogen menyisakan 50 L larutan dengan proporsi yang tetap 15 : 6 : 4.',
        'Pada sisa 50 L (1 bagian = 50/25 = 2 L): Air = 30 L, A = 12 L, B = 8 L.',
        'Tambahkan 10 L air murni: Air akhir = 30 + 10 = 40 L; A akhir = 12 L; B akhir = 8 L.',
        'Selisih Air akhir dan A akhir = 40 − 12 = 28 liter.',
      ],
      alasanBenar:
        'Setelah pengambilan 25 liter larutan homogen dan penambahan 10 liter air murni, selisih air murni dan konsentrat A adalah tepat 28 liter.',
      alasanOpsiSalah: {
        A: 'Hasil jika melupakan penambahan 10 liter air murni (30 − 12 = 18).',
        B: 'Kesalahan menghitung rasio gabungan.',
        C: 'Ini adalah jawaban benar (40 − 12 = 28 liter).',
        D: 'Kesalahan mengurangkan bagian konsentrat B.',
        E: 'Jebakan jika melupakan pengambilan 25 liter larutan awal (45 + 10 − 18 = 37).',
      },
      kesimpulan: 'Selisih volume air murni dan konsentrat A adalah 28 liter (opsi C).',
    },
    quick: {
      kataKunci: ['15 : 6 : 4', 'sisa 50 L → ×2', '+10 L air'],
      trikCepat:
        'Langsung hitung dari sisa 50 L saja (karena homogen, rasio tak berubah!): 15:6:4 jumlahnya 25 → kali 2 jadi 30 : 12 : 8. Tambah 10 air → 40 − 12 = 28 L!',
      teknikEliminasi: [
        'Tak perlu hitung volume 75 L dulu!',
        'Sisa 50 L ÷ 25 = 2 → selisih awal (15−6)×2 = 18 → tambah 10 air = 28 L.',
      ],
      ringkasan: '(15−6)×2 + 10 = 28 liter (opsi C).',
    },
    spokenStimulus:
      'Sebuah laboratorium menyiapkan 75 liter larutan homogen terdiri atas air murni, konsentrat A, dan konsentrat B. Perbandingan air murni dan konsentrat A adalah 5 banding 2, sedangkan konsentrat A dan konsentrat B adalah 3 banding 2. Lalu 25 liter larutan diambil, dan ditambahkan 10 liter air murni ke sisa larutan.',
    spokenQuestion:
      'Berapakah selisih volume air murni dan konsentrat A pada kondisi akhir?',
  },
  {
    id: 28,
    category: 'Penalaran Kuantitatif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.6, b: 1.5, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Dita bersepeda menuju puncak bukit dengan jarak total tertentu. Pada etape pertama, ia menempuh 1/4 dari total jarak. Pada etape kedua, ia menempuh 2/5 dari sisa jarak setelah etape pertama, ditambah lagi 6 km. Setelah menyelesaikan etape kedua, masih tersisa 48 km menuju puncak bukit.',
      ],
    },
    questionText:
      'Berapakah total jarak (dalam km) yang ditempuh Dita dari titik awal hingga tiba di puncak bukit?',
    options: [
      { key: 'A', text: '96 km' },
      { key: 'B', text: '108 km' },
      { key: 'C', text: '112 km' },
      { key: 'D', text: '120 km' },
      { key: 'E', text: '132 km' },
    ],
    correctAnswer: 'D',
    formal: {
      analisisStimulus:
        'Soal pecahan bertahap dengan konstanta tambahan (+6 km) sangat efisien diselesaikan secara mundur dari sisa akhir 48 km.',
      informasiPenting: [
        'Sisa akhir setelah tambahan 6 km = 48 km.',
        'Etape 2 = (2/5 × Sisa_1) + 6 km.',
        'Etape 1 = 1/4 × Total, sehingga Sisa_1 = 3/4 × Total.',
      ],
      langkahPenalaran: [
        'Mundur dari akhir: sebelum tambahan 6 km, sisa = 48 + 6 = 54 km.',
        '54 km merupakan (1 − 2/5) = 3/5 dari Sisa_1 ⇒ Sisa_1 = 54 × (5/3) = 90 km.',
        '90 km merupakan (1 − 1/4) = 3/4 dari Total ⇒ Total = 90 × (4/3) = 120 km.',
        'Verifikasi maju: 1/4×120 = 30 (sisa 90); 2/5×90 + 6 = 42 (sisa 48 km). Cocok!',
      ],
      alasanBenar:
        'Total jarak perjalanan Dita adalah tepat 120 km.',
      alasanOpsiSalah: {
        A: '96 km hanya menghasilkan sisa 37,2 km (tidak sesuai).',
        B: '108 km adalah hasil jika 6 km keliru dikurangkan saat mundur.',
        C: '112 km tidak memenuhi syarat sisa 48 km.',
        D: 'Ini adalah jawaban benar (120 km).',
        E: '132 km menghasilkan sisa akhir terlalu besar (53,4 km).',
      },
      kesimpulan: 'Total jarak tempuh adalah 120 km (opsi D).',
    },
    quick: {
      kataKunci: ['kerjakan mundur', '+6 jadi 54', '×5/3 ×4/3'],
      trikCepat:
        'Balik operasinya dari belakang! 48 + 6 = 54 → bagi 3/5 dapat 90 → bagi 3/4 dapat 120!',
      teknikEliminasi: [
        'Uji cepat opsi D = 120: ¼(120)=30 (sisa 90) → ⅖(90)=36+6=42 → sisa 48!',
      ],
      ringkasan: '((48 + 6) × 5/3) × 4/3 = 120 km (opsi D).',
    },
    spokenStimulus:
      'Dita bersepeda menuju puncak bukit. Etape pertama menempuh seperempat dari total jarak. Etape kedua menempuh dua per lima dari sisa jarak, ditambah 6 kilometer. Setelah itu masih tersisa 48 kilometer menuju puncak.',
    spokenQuestion:
      'Berapakah total jarak yang ditempuh Dita hingga tiba di puncak bukit?',
  },
  {
    id: 29,
    category: 'Penalaran Kuantitatif',
    formatLabel: 'Pilihan Ganda · Ekspresi Numerik',
    language: 'id',
    irt: { a: 1.5, b: 1.25, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Perhatikan nilai ekspresi referensi berikut ini: 0,84 × 5/12.',
      ],
    },
    questionText: 'Bilangan yang nilainya LEBIH KECIL daripada 0,84 × 5/12 adalah...',
    options: [
      { key: 'A', text: '0,42 × 10/12' },
      { key: 'B', text: '0,28 × 15/12' },
      { key: 'C', text: '0,84 × 11/24' },
      { key: 'D', text: '0,56 × 9/16' },
      { key: 'E', text: '0,21 × 20/12' },
    ],
    correctAnswer: 'D',
    formal: {
      analisisStimulus:
        'Gunakan penyederhanaan faktor agar perhitungan lebih cepat dan akurat dibanding mengalikan desimal mentah.',
      informasiPenting: [
        'Nilai referensi: 0,84 × 5/12 = (0,84 ÷ 12) × 5 = 0,07 × 5 = 0,350.',
        'Aturan bandingkan: cari opsi yang bernilai < 0,350.',
      ],
      langkahPenalaran: [
        'A: 0,42 × 10/12 = (0,42 × 2) × 5/12 = 0,84 × 5/12 = 0,350 (sama).',
        'B: 0,28 × 15/12 = (0,28 × 3) × 5/12 = 0,84 × 5/12 = 0,350 (sama).',
        'C: 0,84 × 11/24 = 0,035 × 11 = 0,385 (lebih besar).',
        'D: 0,56 × 9/16 = (0,56 ÷ 16) × 9 = 0,035 × 9 = 0,315 (LEBIH KECIL).',
        'E: 0,21 × 20/12 = (0,21 × 4) × 5/12 = 0,84 × 5/12 = 0,350 (sama).',
      ],
      alasanBenar:
        'Opsi D menghasilkan 0,315 yang secara pasti lebih kecil dari nilai referensi 0,350.',
      alasanOpsiSalah: {
        A: 'Nilainya tepat sama dengan 0,350.',
        B: 'Nilainya tepat sama dengan 0,350.',
        C: 'Nilainya 0,385 (lebih besar dari 0,350).',
        D: 'Ini adalah jawaban benar (0,315 < 0,350).',
        E: 'Nilainya tepat sama dengan 0,350.',
      },
      kesimpulan: 'Bilangan yang lebih kecil adalah opsi D.',
    },
    quick: {
      kataKunci: ['faktorisasi', 'referensi = 0,35', 'pola 0,035 × k'],
      trikCepat:
        'Lihat pembilang! A (0,42×10 = 4,2), B (0,28×15 = 4,2), E (0,21×20 = 4,2) — semuanya sama persis dengan referensi 0,84×5 = 4,2 per 12! C jelas > 10/24 (= 5/12). Otomatis tinggal D!',
      teknikEliminasi: [
        'A, B, E hasil kali pembilang 4,2/12 → sama, coret!',
        'C punya 11/24 > 10/24 (= 5/12) → lebih besar, coret!',
      ],
      ringkasan: 'Hanya D (0,315) < 0,350 → pilih D.',
    },
    spokenStimulus:
      'Diberikan ekspresi referensi nol koma delapan empat dikali lima per dua belas.',
    spokenQuestion:
      'Manakah di antara pilihan A sampai E yang nilainya lebih kecil dari nol koma delapan empat dikali lima per dua belas?',
  },
  {
    id: 30,
    category: 'Penalaran Kuantitatif',
    formatLabel: 'Pilihan Ganda · Paragraf',
    language: 'id',
    irt: { a: 1.75, b: 1.75, c: 0.2 },
    stimulus: {
      type: 'paragraph',
      paragraphs: [
        'Sebuah pusat komputasi mencatat jumlah permintaan server yang masuk setiap jam dari jam ke-1 hingga jam ke-7 berturut-turut sebagai berikut: 4, 20, 14, 56, 51, 153, 149.',
      ],
    },
    questionText:
      'Jika pola pertumbuhan tersebut bersifat konsisten, berapakah jumlah permintaan server pada jam ke-8?',
    options: [
      { key: 'A', text: '146' },
      { key: 'B', text: '294' },
      { key: 'C', text: '298' },
      { key: 'D', text: '302' },
      { key: 'E', text: '447' },
    ],
    correctAnswer: 'C',
    formal: {
      analisisStimulus:
        'Deret memperlihatkan lonjakan besar lalu penurunan kecil secara bergantian, ciri khas pola operasi berselang-seling perkalian dan pengurangan.',
      informasiPenting: [
        '4 → 20: × 5.',
        '20 → 14: − 6.',
        '14 → 56: × 4.',
        '56 → 51: − 5.',
        '51 → 153: × 3.',
        '153 → 149: − 4.',
      ],
      langkahPenalaran: [
        'Perhatikan dua urutan pengubah: faktor pengali menurun 1 tiap langkah (5, 4, 3, ...), dan pengurang juga menurun 1 tiap langkah (6, 5, 4, ...).',
        'Operasi dari suku ke-7 (149) menuju suku ke-8 merupakan giliran perkalian dengan faktor berikutnya yaitu (3 − 1) = 2.',
        'Hitung: 149 × 2 = 298.',
      ],
      alasanBenar:
        'Dengan pola berselang-seling ×5, −6, ×4, −5, ×3, −4, ×2, nilai jam ke-8 adalah tepat 298.',
      alasanOpsiSalah: {
        A: 'Salah mengira giliran pengurangan (−3) sehingga menghitung 149 − 3 = 146.',
        B: 'Kesalahan hitung atau keliru mengurang 4 setelah dikali 2.',
        C: 'Ini adalah jawaban benar (149 × 2 = 298).',
        D: 'Kesalahan aritmetika (298 + 4).',
        E: 'Keliru mempertahankan pengali 3 (149 × 3 = 447).',
      },
      kesimpulan: 'Jumlah permintaan server pada jam ke-8 adalah 298 (opsi C).',
    },
    quick: {
      kataKunci: ['×5, −6, ×4, −5, ×3, −4', 'selanjutnya ×2'],
      trikCepat:
        'Catat loncatan antarsuku: [×5] [−6] [×4] [−5] [×3] [−4]. Angka turun satu-satu! Giliran berikutnya pasti [×2]: 149 × 2 = 298.',
      teknikEliminasi: [
        'Setelah pengurangan pasti perkalian → coret A.',
        'Pengali turun dari 3 ke 2 → coret E (×3).',
        '150 × 2 − 2 = 298 → langsung ketemu C!',
      ],
      ringkasan: '149 × 2 = 298 (opsi C).',
    },
    spokenStimulus:
      'Jumlah permintaan server dari jam ke-1 hingga jam ke-7 berturut-turut adalah: 4, 20, 14, 56, 51, 153, 149.',
    spokenQuestion:
      'Jika pola tersebut konsisten, berapakah jumlah permintaan server pada jam ke-8?',
  },
];
