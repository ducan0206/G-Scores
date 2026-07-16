import { type SubjectStatistics } from '../types/student';

export type DisplayLevel = 'excellent' | 'good' | 'average' | 'belowAverage';

export interface LevelMeta {
  key: DisplayLevel;
  label: string;
  shortLabel: string;
  color: string;
}

export const LEVELS: LevelMeta[] = [
  { key: 'excellent', label: '\u2265 8 points', shortLabel: 'Excellent', color: 'var(--navy)' },
  { key: 'good', label: '6 \u2013 8 points', shortLabel: 'Good', color: 'var(--green)' },
  { key: 'average', label: '4 \u2013 6 points', shortLabel: 'Average', color: 'var(--orange)' },
  { key: 'belowAverage', label: '< 4 points', shortLabel: 'Below Average', color: 'var(--red)' },
];

export function mergeToDisplayLevels(stats: SubjectStatistics): Record<DisplayLevel, number> {
  return {
    excellent: stats.buckets['8-10'],
    good: stats.buckets['6-8'],
    average: stats.buckets['4-6'],
    belowAverage: stats.buckets['0-2'] + stats.buckets['2-4'],
  };
}

export function totalCandidates(stats: SubjectStatistics): number {
  const b = stats.buckets;
  return b['0-2'] + b['2-4'] + b['4-6'] + b['6-8'] + b['8-10'];
}

export function classifyScore(score: number): DisplayLevel {
  if (score >= 8) return 'excellent';
  if (score >= 6) return 'good';
  if (score >= 4) return 'average';
  return 'belowAverage';
}
