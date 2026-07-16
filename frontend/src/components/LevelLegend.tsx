import { LEVELS } from '../utils/scoreLevel';
import './LevelLegend.css';

export default function LevelLegend() {
  return (
    <div className="level-legend">
      {LEVELS.map((level) => (
        <div className="level-legend-item" key={level.key}>
          <span className="level-legend-dot" style={{ background: level.color }} />
          <span>
            {level.label} — {level.shortLabel}
          </span>
        </div>
      ))}
    </div>
  );
}
