import { type Student, Subject, SUBJECT_LABELS } from '../types/student';
import { classifyScore, LEVELS } from '../utils/scoreLevel';
import './StudentResultCard.css';

interface Props {
  student: Student;
}

export default function StudentResultCard({ student }: Props) {
  const rows = Object.values(Subject).map((subject) => ({
    subject,
    score: student[subject] ?? null,
  }));

  const taken = rows.filter((r) => r.score !== null);

  const foreignLanguageCode = (student.ma_ngoai_ngu as string | undefined) ?? (student.foreignLanguageCode as string | undefined) ?? null;

  return (
    <div className="result-card">
      <div className="result-header">
        <div>
          <div className="result-sbd-label">Registration Number</div>
          <div className="result-sbd-value">{student.sbd}</div>
        </div>
        <div className="result-summary">
          <span className="result-summary-value">{taken.length}</span>
          <span className="result-summary-label">/ {rows.length} subjects taken</span>
        </div>
      </div>

      <div className="result-grid">
        {rows.map(({ subject, score }) => {
          const isScoreValid = typeof score === 'number' && !Number.isNaN(score);
          const level = isScoreValid ? classifyScore(score as number) : null;
          const levelMeta = level ? LEVELS.find((l) => l.key === level) : null;
          return (
            <div className="result-row" key={subject}>
              <span className="result-subject">{SUBJECT_LABELS[subject]}</span>
              {isScoreValid ? (
                <span className="result-score">
                  {(score as number).toFixed(2)}
                  {levelMeta && (
                    <span className="result-badge" style={{ background: levelMeta.color }}>
                      {levelMeta.shortLabel}
                    </span>
                  )}
                </span>
              ) : (
                <span className="result-score is-empty">Not taken</span>
              )}
            </div>
          );
        })}
      </div>

      {foreignLanguageCode && (
        <div className="result-footnote">Foreign language code: {foreignLanguageCode}</div>
      )}
    </div>
  );
}