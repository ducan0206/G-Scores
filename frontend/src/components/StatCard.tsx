import { type ReactNode } from 'react';
import './StatCard.css';

interface Props {
  label: string;
  value: string | number;
  icon: ReactNode;
  tone: 'navy' | 'green' | 'orange' | 'purple' | 'red';
}

export default function StatCard({ label, value, icon, tone }: Props) {
  return (
    <div className="stat-card">
      <div className={`stat-card-icon tone-${tone}`}>{icon}</div>
      <div>
        <div className="stat-card-label">{label}</div>
        <div className="stat-card-value">{value}</div>
      </div>
    </div>
  );
}
