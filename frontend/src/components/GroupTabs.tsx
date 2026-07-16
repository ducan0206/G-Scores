import { Group, GROUP_LABELS, GROUP_SUBJECTS, SUBJECT_LABELS } from '../types/student';
import './GroupTabs.css';

interface Props {
  value: Group;
  onChange: (group: Group) => void;
}

export default function GroupTabs({ value, onChange }: Props) {
  return (
    <div className="group-tabs">
      {Object.values(Group).map((group) => (
        <button
          key={group}
          type="button"
          className={`group-tab${group === value ? ' active' : ''}`}
          onClick={() => onChange(group)}
        >
          <span className="group-tab-title">{GROUP_LABELS[group]}</span>
          <span className="group-tab-subjects">
            {GROUP_SUBJECTS[group].map((s) => SUBJECT_LABELS[s]).join(' · ')}
          </span>
        </button>
      ))}
    </div>
  );
}
