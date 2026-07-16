import { useMemo } from 'react';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import SubjectDistributionChart from '../components/SubjectDistributionChart';
import { LoadingState, ErrorState } from '../components/StateMessage';
import { useAllSubjectStatistics } from '../hooks/useAllSubjectStatistics';
import { Subject } from '../types/student';
import { mergeToDisplayLevels, totalCandidates } from '../utils/scoreLevel';

export default function OverviewPage() {
  const { data, loading, error } = useAllSubjectStatistics();

  const mathStats = useMemo(() => data?.find((d) => d.subject === Subject.Math) ?? null, [data]);
  const mathLevels = mathStats ? mergeToDisplayLevels(mathStats) : null;

  return (
    <div>
      <PageHeader title="Overview" subtitle="Summary of the THPT 2024 exam results" />

      {loading && <LoadingState message="Loading dashboard…" />}
      {error && <ErrorState message={error} />}

      {data && mathStats && mathLevels && (
        <>
          <div className="stat-grid">
            <StatCard
              tone="navy"
              label="Total Candidates (Math)"
              value={totalCandidates(mathStats).toLocaleString()}
              icon={<PeopleIcon />}
            />
            <StatCard tone="purple" label="Subjects Tracked" value={Object.values(Subject).length} icon={<CapIcon />} />
            <StatCard
              tone="orange"
              label="Excellent (Math ≥ 8)"
              value={mathLevels.excellent.toLocaleString()}
              icon={<StarIcon />}
            />
            <StatCard
              tone="red"
              label="Below Average (Math < 4)"
              value={mathLevels.belowAverage.toLocaleString()}
              icon={<AlertIcon />}
            />
          </div>

          <div className="chart-card">
            <h3 className="chart-card-title">Score Distribution by Subject</h3>
            <SubjectDistributionChart data={data} />
          </div>
        </>
      )}
    </div>
  );
}

function PeopleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="9" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 4.5a3.2 3.2 0 010 6.4M21 20c0-2.8-2-5.1-4.6-5.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CapIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M12 3L2 8l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M6 10.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.8-4.6 6.6-.9 2.9-6z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M12 9v4M12 17h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M10.3 3.9L2.6 17.5A1.8 1.8 0 004.2 20h15.6a1.8 1.8 0 001.6-2.5L13.7 3.9a1.8 1.8 0 00-3.4 0z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
