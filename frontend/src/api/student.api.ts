import { apiClient } from './axios';
import {
  Group,
  GROUP_SUBJECTS,
  type RawStatisticsRow,
  type RawTopGroupRow,
  type Student,
  Subject,
  SUBJECT_COLUMNS,
  type SubjectStatistics,
  type TopGroupEntry,
} from '../types/student';

function toNumber(value: string | number | bigint | null | undefined): number {
  if (value === null || value === undefined) return 0;
  return Number(value);
}

/* GET /students/:sbd */
export async function fetchStudentBySbd(sbd: string): Promise<Student> {
  const { data } = await apiClient.get<Student>(`/students/${encodeURIComponent(sbd)}`);
  console.log('Fetched student data:', data); // Debugging log
  return data;
}

/* GET /students/statistics?subject=... */
export async function fetchSubjectStatistics(subject: Subject): Promise<SubjectStatistics> {
  const { data } = await apiClient.get<RawStatisticsRow[]>('/students/statistics', {
    params: { subject },
  });
  const row = data[0];
  return {
    subject,
    buckets: {
      '0-2': toNumber(row?.['0-2']),
      '2-4': toNumber(row?.['2-4']),
      '4-6': toNumber(row?.['4-6']),
      '6-8': toNumber(row?.['6-8']),
      '8-10': toNumber(row?.['8-10']),
    },
  };
}

/* Fetches statistics */
export async function fetchAllSubjectStatistics(): Promise<SubjectStatistics[]> {
  const subjects = Object.values(Subject);
  return Promise.all(subjects.map(fetchSubjectStatistics));
}

/* GET /students/top/:group */
export async function fetchTopByGroup(group: Group): Promise<TopGroupEntry[]> {
  const { data } = await apiClient.get<RawTopGroupRow[]>(`/students/top/${group}`);
  const subjects = GROUP_SUBJECTS[group];

  return data.map((row, index) => ({
    rank: index + 1,
    sbd: row.sbd,
    scores: subjects.map((subject) => ({
      subject,
      score: toNumber(row[SUBJECT_COLUMNS[subject]]),
    })),
    total: toNumber(row.total_score),
  }));
}
