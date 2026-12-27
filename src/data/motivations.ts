import type { MotivationPair } from '../types/quiz';

/**
 * 32 unique witty SNBT 2027 motivational pairs:
 * index 0  -> Cover slide
 * index 1..30 -> Question slides No. 1..30
 * index 31 -> Results slide
 */
export const SLIDE_MOTIVATIONS: Record<string, MotivationPair> = {
  cover: {
    header: 'Otak boleh panas, tapi logika wajib sedingin es teh jumbo saat ujian.',
    footer: 'SNBT 2027 bukan ujian menghafal masa lalu, melainkan seni membaca jebakan soal sebelum dia menertawakanmu.',
  },
  q1: {
    header: 'Nomor 1: Pemanasan dulu, jangan sampai logika masih mode pesawat.',
    footer: 'Kalau soal sebab-akibat saja sudah bikin overthinking, ingat: mantan juga cuma akibat, bukan premis wajib.',
  },
  q2: {
    header: 'Kata "mungkin benar" bukan berarti "pokoknya aku merasa benar".',
    footer: 'Belajarlah seperti premis konsisten: meski mati lampu, jadwal latihan tetap jalan.',
  },
  q3: {
    header: 'Awas jebakan klasik: gagalnya syarat pertama belum tentu gagal segalanya.',
    footer: 'Jangan buru-buru menyimpulkan gagal hanya karena belum mulai. Evaluasi premismu dulu!',
  },
  q4: {
    header: 'Lima pernyataan di tabel ini sedang menguji siapa yang benar-benar membaca.',
    footer: 'Memperlemah argumen itu seperti mengkritik teman yang bilang "otw" padahal baru bangun.',
  },
  q5: {
    header: 'Saatnya memanggil De Morgan agar negasi disjungsi tidak berubah jadi drama.',
    footer: 'Tertukar "atau" dengan "dan" di soal logika rasanya sama perihnya dengan salah kirim pesan ke dosen.',
  },
  q6: {
    header: 'Dua periode dibandingkan: cari variabel pembeda yang sebenarnya, bukan yang kebetulan.',
    footer: 'Performa naik bukan karena hoki, tapi karena strategi. Sama seperti skor Try Out-mu nanti.',
  },
  q7: {
    header: 'Cari yang PASTI SALAH, bukan yang menurut instingmu kurang enak didengar.',
    footer: 'Overclaim di opsi jawaban itu lebih berbahaya daripada begadang tanpa kopi.',
  },
  q8: {
    header: 'Hubungkan keterampilan ke profesi dengan logis, jangan melompat pakai trampolin.',
    footer: 'Setiap latihan kecil hari ini sedang menyusun harmoni otakmu untuk SNBT 2027.',
  },
  q9: {
    header: 'Empat syarat jadi satu kesatuan: satu saja jebol, klaimnya langsung gugur.',
    footer: 'Standar logika tidak mengenal kompromi "tiga dari empat sudah lumayan kok".',
  },
  q10: {
    header: 'Curigailah statistik yang terlihat terlalu mulus untuk menjadi kenyataan.',
    footer: 'Bias seleksi itu ahli menyamar sebagai prestasi gemilang. Bongkar triknya!',
  },
  q11: {
    header: 'Rumus sakti negasi implikasi: P terjadi, eh Q malah pura-pura tidak ada.',
    footer: 'Janji palsu dalam kehidupan nyata maupun logika punya bentuk yang sama persis: P dan bukan Q.',
  },
  q12: {
    header: 'Memperkuat klaim berarti menutup celah alasan alternatif lainnya.',
    footer: 'Data survei yang tepat sasaran lebih kuat daripada seribu alasan "katanya sih".',
  },
  q13: {
    header: 'Rantai implikasi panjang? Tarik ujung ke ujung, lalu cek kontraposisinya.',
    footer: 'Logika yang dibalik tanpa dinegasikan itu bukan kreatif, tapi tersesat.',
  },
  q14: {
    header: 'Jangan terburu-buru menghitung sebelum yakin informasinya benar-benar cukup.',
    footer: 'Dalam kecukupan data, tahu bahwa informasi "kurang" sama mulianya dengan tahu jawabannya.',
  },
  q15: {
    header: 'Selamat datang di laboratorium bahasa rahasia! Jangan panik, polanya rapi.',
    footer: 'Kalau kamu bisa memecahkan kode chat gebetan, tiga kalimat bahasa buatan ini pasti kecil.',
  },
  q16: {
    header: 'Semua vs sebagian: satu kata penentu bisa membalik nasib seluruh opsi.',
    footer: 'Diagram Venn di kepala jauh lebih akurat daripada firasat saat waktu menipis.',
  },
  q17: {
    header: 'Cari DUA simpulan yang paling didukung teks, bukan dua yang terdengar paling bijak.',
    footer: 'Opsi yang terdengar mulia tapi tidak ada di bacaan adalah jebakan favorit pembuat soal.',
  },
  q18: {
    header: 'Dua pengajar berpendapat, satu data hadir: cek siapa yang sebenarnya tersentuh.',
    footer: 'Jangan asal membela pendapat A atau B sebelum memeriksa apakah datanya memang nyambung.',
  },
  q19: {
    header: 'Jangan sampai arah panah sebab-akibat terbalik di tengah paragraf!',
    footer: 'Efek samping dari akibat bukan penyebab awal. Baca urutannya pelan-pelan.',
  },
  q20: {
    header: 'Kalimat tersusun acak? Terjemahkan dulu ke pola "Jika... maka..." agar bersih.',
    footer: 'Setengah kemenangan di Penalaran Umum didapat dari merapikan kalimat sebelum memilih opsi.',
  },
  q21: {
    header: 'Awas! Laba nominal terbesar belum tentu persentase keuntungan terbesar.',
    footer: 'Cek pembaginya! Modal besar yang untung sedikit sering menipu mata yang buru-buru.',
  },
  q22: {
    header: 'Di grafik sebar, kendaraan tercepat punya kemiringan garis paling curam dari titik nol.',
    footer: 'Jarak tinggi dengan waktu panjang bisa kalah oleh jarak sedang yang ngebut.',
  },
  q23: {
    header: 'Saran kebijakan yang tajam lahir dari membaca tren seluruh baris, bukan satu angka.',
    footer: 'Angka terkecil tidak selalu turun, dan penurunan terbesar tidak selalu punya nominal terkecil.',
  },
  q24: {
    header: 'Tiga garis saling silang: jumlahkan dengan teliti sebelum mengunci pilihan.',
    footer: 'Satu salah baca sumbu Y cukup untuk membuat pilihanmu pindah ke hari sebelah.',
  },
  q25: {
    header: 'Pertumbuhan berlipat ganda itu cepat sekali menyalip angka yang terlihat besar.',
    footer: 'Seperti semangat belajar menjelang SNBT: konsisten dikali dua setiap minggu!',
  },
  q26: {
    header: 'Paket terbesar tidak selalu paling hemat per unit. Hitung harga satuannya!',
    footer: 'Strategi belanja cerdas dan strategi ujian punya prinsip yang sama: optimasi sumber daya.',
  },
  q27: {
    header: 'Rasio dua tahap butuh jembatan variabel yang disamakan terlebih dulu.',
    footer: 'Menyamakan perbandingan itu lebih damai daripada menyamakan isi kepala saat kerja kelompok.',
  },
  q28: {
    header: 'Pecahan bertahap itu lebih nikmat dikerjakan mundur dari sisa terakhir.',
    footer: 'Mundur satu langkah di perhitungan kadang jadi cara tercepat maju ke jawaban benar.',
  },
  q29: {
    header: 'Jangan kalikan semuanya! Sederhanakan dan faktorisasi biar otak hemat baterai.',
    footer: 'Bekerja cerdas mengalahkan menghitung membabi buta di menit-menit krusial.',
  },
  q30: {
    header: 'Garis finis nomor 30! Kupas pola deret selang-seling ini sampai tuntas.',
    footer: 'Menyelesaikan 30 soal HOTS adalah bukti bahwa konsistensimu lebih kuat dari rasa malas.',
  },
  results: {
    header: 'Skor sudah terkunci. Saatnya evaluasi dingin tanpa menyalahkan keadaan cuaca.',
    footer: 'Skor IRT hari ini adalah titik berangkat, bukan batas akhir. Gas terus menuju PTN impian SNBT 2027!',
  },
};

export function getMotivationForSlide(key: string): MotivationPair {
  return (
    SLIDE_MOTIVATIONS[key] ?? {
      header: 'Tetap tenang, baca premis, dan biarkan logika bekerja.',
      footer: 'Satu soal tajam yang dipahami lebih berharga dari sepuluh soal yang ditebak.',
    }
  );
}
