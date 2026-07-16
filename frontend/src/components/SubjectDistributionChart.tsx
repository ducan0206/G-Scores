import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { type SubjectStatistics, SUBJECT_LABELS } from '../types/student';
import { LEVELS, mergeToDisplayLevels } from '../utils/scoreLevel';

interface Props {
  data: SubjectStatistics[];
  height?: number;
}

export default function SubjectDistributionChart({ data, height = 320 }: Props) {
  const chartData = data.map((row) => {
    const levels = mergeToDisplayLevels(row);
    return {
      subject: SUBJECT_LABELS[row.subject],
      excellent: levels.excellent,
      good: levels.good,
      average: levels.average,
      belowAverage: levels.belowAverage,
    };
  });

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
          <XAxis
            dataKey="subject"
            tick={{ fontSize: 12, fill: 'var(--ink-soft)' }}
            axisLine={{ stroke: 'var(--border)' }}
            tickLine={false}
            interval={0}
            angle={-20}
            textAnchor="end"
            height={56}
          />
          <YAxis tick={{ fontSize: 12, fill: 'var(--ink-soft)' }} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip cursor={{ fill: 'rgba(27,42,99,0.05)' }} />
          <Legend
            formatter={(value) => LEVELS.find((l) => l.key === value)?.shortLabel ?? value}
            wrapperStyle={{ fontSize: 12 }}
          />
          <Bar dataKey="excellent" stackId="levels" fill="var(--navy)" name="excellent" radius={[0, 0, 0, 0]} />
          <Bar dataKey="good" stackId="levels" fill="var(--green)" name="good" />
          <Bar dataKey="average" stackId="levels" fill="var(--orange)" name="average" />
          <Bar dataKey="belowAverage" stackId="levels" fill="var(--red)" name="belowAverage" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
