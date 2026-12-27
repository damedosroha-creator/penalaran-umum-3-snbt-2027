import type { CompetencyCategory, OptionKey, QuizQuestion } from '../types/quiz';

export interface CompetencyBreakdown {
  category: CompetencyCategory;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  accuracyPct: number;
}

export interface IrtScoreReport {
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  rawPct: number;
  /** Estimated latent ability theta in [-3.5, 3.5] */
  theta: number;
  /** Simulated IRT score strictly clamped to [200, 800] */
  irtScore: number;
  /** Performance tier label */
  levelLabel: string;
  /** Detailed analytical summary for the student */
  analysisSummary: string;
  /** Actionable recommendation based on weakest competency */
  recommendation: string;
  breakdown: CompetencyBreakdown[];
  isSimulatedDisclaimer: string;
}

/**
 * 3PL Item Response Theory probability of a correct response.
 * P(theta) = c + (1 - c) / (1 + exp(-a * (theta - b)))
 */
export function irt3PLProbability(
  theta: number,
  a: number,
  b: number,
  c: number
): number {
  const z = -a * (theta - b);
  const clampedZ = Math.max(-35, Math.min(35, z));
  return c + (1 - c) / (1 + Math.exp(clampedZ));
}

/**
 * Log-posterior under MAP estimation with a standard normal prior N(0, 1).
 * Unanswered items are scored as incorrect (0) in the test likelihood.
 */
function logPosterior(
  theta: number,
  questions: QuizQuestion[],
  answers: Record<number, OptionKey>
): number {
  let lp = -0.5 * theta * theta; // Standard normal prior log density (constant dropped)
  for (const q of questions) {
    const pRaw = irt3PLProbability(theta, q.irt.a, q.irt.b, q.irt.c);
    const p = Math.min(1 - 1e-9, Math.max(1e-9, pRaw));
    const isCorrect = answers[q.id] === q.correctAnswer;
    lp += isCorrect ? Math.log(p) : Math.log(1 - p);
  }
  return lp;
}

/**
 * Estimates latent ability theta using a fine grid search followed by
 * golden-section refinement around the global maximum.
 */
export function estimateThetaMAP(
  questions: QuizQuestion[],
  answers: Record<number, OptionKey>
): number {
  if (questions.length === 0) return 0;

  const minTheta = -3.5;
  const maxTheta = 3.5;
  const steps = 140;
  const stepSize = (maxTheta - minTheta) / steps;

  let bestTheta = 0;
  let bestVal = -Infinity;

  for (let i = 0; i <= steps; i++) {
    const t = minTheta + i * stepSize;
    const val = logPosterior(t, questions, answers);
    if (val > bestVal) {
      bestVal = val;
      bestTheta = t;
    }
  }

  // Golden-section refinement within [bestTheta - stepSize, bestTheta + stepSize]
  const phi = (Math.sqrt(5) - 1) / 2;
  let left = Math.max(minTheta, bestTheta - stepSize);
  let right = Math.min(maxTheta, bestTheta + stepSize);
  let c = right - phi * (right - left);
  let d = left + phi * (right - left);
  let fc = logPosterior(c, questions, answers);
  let fd = logPosterior(d, questions, answers);

  for (let iter = 0; iter < 30; iter++) {
    if (fc < fd) {
      left = c;
      c = d;
      fc = fd;
      d = left + phi * (right - left);
      fd = logPosterior(d, questions, answers);
    } else {
      right = d;
      d = c;
      fd = fc;
      c = right - phi * (right - left);
      fc = logPosterior(c, questions, answers);
    }
  }

  const refined = (left + right) / 2;
  return Number(Math.max(minTheta, Math.min(maxTheta, refined)).toFixed(3));
}

/**
 * Maps latent ability theta to the 200-800 SNBT-like scale using an affine
 * logistic anchor centered around 500 and strictly clamped to [200, 800].
 */
export function thetaToIrtScore(theta: number): number {
  const scaled = Math.round(500 + 110 * theta);
  return Math.max(200, Math.min(800, scaled));
}

export function calculateIrtReport(
  questions: QuizQuestion[],
  answers: Record<number, OptionKey>
): IrtScoreReport {
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const categoryOrder: CompetencyCategory[] = [
    'Penalaran Deduktif',
    'Penalaran Induktif',
    'Penalaran Kuantitatif',
    'Analisis Data & Visual',
  ];

  const catStats = new Map<CompetencyCategory, CompetencyBreakdown>();
  for (const cat of categoryOrder) {
    catStats.set(cat, {
      category: cat,
      total: 0,
      correct: 0,
      wrong: 0,
      unanswered: 0,
      accuracyPct: 0,
    });
  }

  for (const q of questions) {
    const picked = answers[q.id];
    const stat = catStats.get(q.category)!;
    stat.total += 1;

    if (!picked) {
      unansweredCount += 1;
      stat.unanswered += 1;
    } else if (picked === q.correctAnswer) {
      correctCount += 1;
      stat.correct += 1;
    } else {
      wrongCount += 1;
      stat.wrong += 1;
    }
  }

  const breakdown = categoryOrder
    .map((cat) => {
      const s = catStats.get(cat)!;
      return {
        ...s,
        accuracyPct: s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0,
      };
    })
    .filter((b) => b.total > 0);

  const theta = estimateThetaMAP(questions, answers);
  const irtScore = thetaToIrtScore(theta);
  const rawPct =
    questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  let levelLabel = 'Perlu Penguatan Fondasi';
  let analysisSummary =
    'Pola jawaban menunjukkan masih ada kendala pada identifikasi premis utama dan pembacaan data terstruktur. Fokuskan latihan pada pembedahan struktur kalimat dan eliminasi opsi bertahap.';

  if (irtScore >= 720) {
    levelLabel = 'Istimewa · Siap PTN Top';
    analysisSummary =
      'Kemampuan penalaran analitis dan pemecahan masalah tingkat tinggi sangat tajam. Anda konsisten mampu menaklukkan butir berdaya pembeda dan tingkat kesulitan tinggi.';
  } else if (irtScore >= 640) {
    levelLabel = 'Sangat Baik · Kompetitif';
    analysisSummary =
      'Penguasaan logika deduktif, evaluasi argumen, dan analisis data berada di jalur kuat. Sedikit peningkatan akurasi pada soal jebakan ekstrem akan mengunci skor elite.';
  } else if (irtScore >= 550) {
    levelLabel = 'Baik · Terarah';
    analysisSummary =
      'Fondasi Penalaran Umum sudah solid pada butir menengah. Tingkatkan ketelitian terhadap kontraposisi, hukum De Morgan, dan jebakan rasio vs nominal pada grafik.';
  } else if (irtScore >= 460) {
    levelLabel = 'Cukup · Berpotensi Naik Cepat';
    analysisSummary =
      'Beberapa konsep inti sudah dikuasai, tetapi kesalahan pada distraktor yang tampak masuk akal masih menekan estimasi kemampuan IRT.';
  }

  const weakest = [...breakdown].sort((a, b) => a.accuracyPct - b.accuracyPct)[0];
  const recommendation = weakest
    ? `Prioritas latihan berikutnya: ${weakest.category} (${weakest.correct}/${weakest.total} benar, ${weakest.accuracyPct}%). Tinjau ulang Pembahasan Formal dan Cara Cepat pada soal yang belum tepat di kategori tersebut.`
    : 'Lanjutkan latihan konsisten untuk mempertahankan ketajaman logika.';

  return {
    totalQuestions: questions.length,
    correctCount,
    wrongCount,
    unansweredCount,
    rawPct,
    theta,
    irtScore,
    levelLabel,
    analysisSummary,
    recommendation,
    breakdown,
    isSimulatedDisclaimer:
      'Catatan metodologi: Skor IRT 200–800 ini merupakan estimasi simulasi berbasis model 3PL (MAP dengan prior normal baku) menggunakan parameter butir (a, b, c) simulasi, bukan skor resmi SNBT dari panitia seleksi.',
  };
}
