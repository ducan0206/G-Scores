import { Group, GROUP_SUBJECTS, SUBJECT_LABELS, type TopGroupEntry } from '../types/student';
import './TopGroupTable.css';

interface Props {
  group: Group;
  entries: TopGroupEntry[];
}

export default function TopGroupTable({ group, entries }: Props) {
  const subjects = GROUP_SUBJECTS[group];
  const podium = entries.slice(0, 3);
  const rest = entries;

  return (
    <>
      {podium.length > 0 && (
        <div className="podium-row">
          {podium.map((entry) => (
            <div className={`podium-card rank-${entry.rank}`} key={entry.sbd}>
              <div className="podium-top">
                <span className="podium-sbd">{entry.sbd}</span>
                <span className="podium-trophy">🏆</span>
              </div>
              <div className="podium-scores">
                {entry.scores.map((s) => (
                  <div className="podium-score" key={s.subject}>
                    <span>{SUBJECT_LABELS[s.subject]}</span>
                    <strong>{s.score.toFixed(2)}</strong>
                  </div>
                ))}
              </div>
              <div className="podium-total">
                <span>Total</span>
                <strong>{entry.total.toFixed(2)}</strong>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="leaderboard">
        <div className="leaderboard-row head">
          <span>#</span>
          <span>Registration No.</span>
          {subjects.map((s) => (
            <span key={s} className="col-score">
              {SUBJECT_LABELS[s]}
            </span>
          ))}
          <span className="col-score">Total</span>
        </div>
        {rest.map((entry) => (
          <div className="leaderboard-row" key={entry.sbd}>
            <span className={`rank-badge rank-${entry.rank}`}>{entry.rank}</span>
            <span className="leaderboard-sbd">{entry.sbd}</span>
            {entry.scores.map((s) => (
              <span key={s.subject} className="leaderboard-score col-score">
                {s.score.toFixed(2)}
              </span>
            ))}
            <span className="leaderboard-total col-score">{entry.total.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </>
  );
}
