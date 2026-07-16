/** Mirrors backend `statistics.dto.ts` Subject enum exactly. */
export enum Subject {
  Math = 'math',
  Literature = 'literature',
  ForeignLanguage = 'foreignLanguage',
  Physics = 'physics',
  Chemistry = 'chemistry',
  Biology = 'biology',
  History = 'history',
  Geography = 'geography',
  CivicEducation = 'civicEducation',
}

export const SUBJECT_LABELS: Record<Subject, string> = {
  [Subject.Math]: 'Math',
  [Subject.Literature]: 'Literature',
  [Subject.ForeignLanguage]: 'Foreign Language',
  [Subject.Physics]: 'Physics',
  [Subject.Chemistry]: 'Chemistry',
  [Subject.Biology]: 'Biology',
  [Subject.History]: 'History',
  [Subject.Geography]: 'Geography',
  [Subject.CivicEducation]: 'Civic Education',
};

export const SUBJECT_COLUMNS: Record<Subject, string> = {
  [Subject.Math]: 'toan',
  [Subject.Literature]: 'ngu_van',
  [Subject.ForeignLanguage]: 'ngoai_ngu',
  [Subject.Physics]: 'vat_li',
  [Subject.Chemistry]: 'hoa_hoc',
  [Subject.Biology]: 'sinh_hoc',
  [Subject.History]: 'lich_su',
  [Subject.Geography]: 'dia_li',
  [Subject.CivicEducation]: 'gdcd',
};

export enum Group {
  A = 'A',
  B = 'B',
  C = 'C',
  D = 'D',
}

export const GROUP_SUBJECTS: Record<Group, Subject[]> = {
  [Group.A]: [Subject.Math, Subject.Physics, Subject.Chemistry],
  [Group.B]: [Subject.Math, Subject.Chemistry, Subject.Biology],
  [Group.C]: [Subject.Literature, Subject.History, Subject.Geography],
  [Group.D]: [Subject.Math, Subject.Literature, Subject.ForeignLanguage],
};

export const GROUP_LABELS: Record<Group, string> = {
  [Group.A]: 'Group A',
  [Group.B]: 'Group B',
  [Group.C]: 'Group C',
  [Group.D]: 'Group D',
};

export interface Student extends Record<Subject, number | null> {
  id?: number;
  sbd: string;
  [extra: string]: unknown;
}

export type RawStatisticsRow = Record<'0-2' | '2-4' | '4-6' | '6-8' | '8-10', string | number | bigint>;

export interface SubjectStatistics {
  subject: Subject;
  buckets: {
    '0-2': number;
    '2-4': number;
    '4-6': number;
    '6-8': number;
    '8-10': number;
  };
}

export interface RawTopGroupRow {
  sbd: string;
  total_score: string | number;
  [column: string]: string | number;
}

export interface TopGroupEntry {
  rank: number;
  sbd: string;
  scores: { subject: Subject; score: number }[];
  total: number;
}