import PageHeader from '../components/PageHeader';
import LevelLegend from '../components/LevelLegend';
import SubjectDistributionChart from '../components/SubjectDistributionChart';
import { ErrorState, LoadingState } from '../components/StateMessage';
import { useAllSubjectStatistics } from '../hooks/useAllSubjectStatistics';
import { SUBJECT_LABELS } from '../types/student';
import { mergeToDisplayLevels, totalCandidates } from '../utils/scoreLevel';

export default function ReportPage() {
  const { data, loading, error } = useAllSubjectStatistics();

  return (
    <div>
      <PageHeader
        title="Report"
        subtitle="Number of candidates per score level (≥8, 6-8, 4-6, <4), broken down by subject"
      />

      <LevelLegend />

      {loading && <LoadingState message="Loading report data…" />}
      {error && <ErrorState message={error} />}

      {data && (
        <>
          <div className="chart-card" style={{ marginBottom: 18 }}>
            <h3 className="chart-card-title">All Subjects</h3>
            <SubjectDistributionChart data={data} height={360} />
          </div>

          <div className="subject-ledger">
            {data.map((row) => {
              const levels = mergeToDisplayLevels(row);
              return (
                <div className="subject-card" key={row.subject}>
                  <div className="subject-card-head">
                    <span className="subject-card-title" style={{ marginBottom: 0 }}>
                      {SUBJECT_LABELS[row.subject]}
                    </span>
                    <span className="subject-card-meta">{totalCandidates(row)} candidates</span>
                  </div>
                  <div className="level-breakdown">
                    <div className="level-breakdown-item">
                      <span className="dot" style={{ background: 'var(--navy)' }} />
                      Excellent <strong>{levels.excellent}</strong>
                    </div>
                    <div className="level-breakdown-item">
                      <span className="dot" style={{ background: 'var(--green)' }} />
                      Good <strong>{levels.good}</strong>
                    </div>
                    <div className="level-breakdown-item">
                      <span className="dot" style={{ background: 'var(--orange)' }} />
                      Average <strong>{levels.average}</strong>
                    </div>
                    <div className="level-breakdown-item">
                      <span className="dot" style={{ background: 'var(--red)' }} />
                      Below Average <strong>{levels.belowAverage}</strong>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
