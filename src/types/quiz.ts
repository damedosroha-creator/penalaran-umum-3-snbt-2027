export type AppMode = 'cover' | 'latihan' | 'tryout' | 'results';

export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type CompetencyCategory =
  | 'Penalaran Deduktif'
  | 'Penalaran Induktif'
  | 'Penalaran Kuantitatif'
  | 'Analisis Data & Visual';

export type StimulusType =
  | 'paragraph'
  | 'table-bs'
  | 'numbered-list'
  | 'artificial-language'
  | 'grouped-bar'
  | 'scatter-plot'
  | 'data-table'
  | 'multi-line';

export interface IrtParams {
  /** Discrimination parameter (a) */
  a: number;
  /** Difficulty parameter (b) */
  b: number;
  /** Pseudo-guessing parameter (c) */
  c: number;
}

export interface TableBSStimulus {
  type: 'table-bs';
  leadParagraph: string;
  tableTitle: string;
  colBLabel: string;
  colSLabel: string;
  rows: { id: number; statement: string }[];
}

export interface NumberedListStimulus {
  type: 'numbered-list';
  leadParagraph: string;
  listTitle?: string;
  items: { num: number; text: string }[];
}

export interface ArtificialLanguageStimulus {
  type: 'artificial-language';
  leadText: string;
  examples: { phrase: string; translation: string }[];
  targetPhrase: string;
}

export interface GroupedBarStimulus {
  type: 'grouped-bar';
  leadText: string;
  chartTitle: string;
  xLabel: string;
  yLabel: string;
  unitLabel: string;
  seriesAName: string;
  seriesBName: string;
  yMax: number;
  yStep: number;
  categories: {
    label: string;
    seriesA: number;
    seriesB: number;
  }[];
}

export interface ScatterPlotStimulus {
  type: 'scatter-plot';
  leadText: string;
  chartTitle: string;
  xLabel: string;
  yLabel: string;
  xMax: number;
  yMax: number;
  points: {
    label: string;
    x: number;
    y: number;
    note?: string;
  }[];
}

export interface DataTableStimulus {
  type: 'data-table';
  leadText: string;
  tableTitle: string;
  rowHeader: string;
  columns: string[];
  unitNote?: string;
  rows: {
    name: string;
    values: number[];
  }[];
}

export interface MultiLineStimulus {
  type: 'multi-line';
  leadText: string;
  chartTitle: string;
  xLabel: string;
  yLabel: string;
  yMax: number;
  yStep: number;
  xLabels: string[];
  series: {
    name: string;
    color: string;
    marker: 'circle' | 'diamond' | 'square';
    dash?: string;
    values: number[];
  }[];
}

export interface ParagraphStimulus {
  type: 'paragraph';
  paragraphs: string[];
}

export type QuestionStimulus =
  | ParagraphStimulus
  | TableBSStimulus
  | NumberedListStimulus
  | ArtificialLanguageStimulus
  | GroupedBarStimulus
  | ScatterPlotStimulus
  | DataTableStimulus
  | MultiLineStimulus;

export interface QuestionOption {
  key: OptionKey;
  text: string;
}

export interface FormalExplanation {
  analisisStimulus: string;
  informasiPenting: string[];
  langkahPenalaran: string[];
  alasanBenar: string;
  alasanOpsiSalah: Record<Exclude<OptionKey, never>, string>;
  kesimpulan: string;
}

export interface QuickExplanation {
  kataKunci: string[];
  trikCepat: string;
  teknikEliminasi: string[];
  ringkasan: string;
}

export interface QuizQuestion {
  id: number;
  category: CompetencyCategory;
  formatLabel: string;
  language: 'id' | 'en';
  irt: IrtParams;
  stimulus: QuestionStimulus;
  questionText: string;
  options: QuestionOption[];
  correctAnswer: OptionKey;
  formal: FormalExplanation;
  quick: QuickExplanation;
  spokenStimulus: string;
  spokenQuestion: string;
}

export interface QuizProgressState {
  version: number;
  mode: AppMode;
  currentIndex: number;
  answers: Record<number, OptionKey>;
  flagged: number[];
  tableScratchpad: Record<number, Record<number, 'B' | 'S'>>;
  tryOutSubmitted: boolean;
  tryOutRemainingSeconds: number;
  tryOutStartedAt: number | null;
  lastSavedAt: number;
}

export interface MotivationPair {
  header: string;
  footer: string;
}
