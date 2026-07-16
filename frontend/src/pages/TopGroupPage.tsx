import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import GroupTabs from '../components/GroupTabs';
import TopGroupTable from '../components/TopGroupTable';
import { EmptyState, ErrorState, LoadingState } from '../components/StateMessage';
import { useTopGroup } from '../hooks/useTopGroup';
import { Group, GROUP_SUBJECTS, SUBJECT_LABELS } from '../types/student';

export default function TopGroupPage() {
  const [group, setGroup] = useState<Group>(Group.A);
  const { data, loading, error } = useTopGroup(group);

  const subjectList = GROUP_SUBJECTS[group].map((s) => SUBJECT_LABELS[s]).join(', ');

  return (
    <div>
      <PageHeader
        title="Top 10 Leaderboard"
        subtitle={`Ranked by total score of ${subjectList}. Only candidates with a score in all 3 subjects are included.`}
      />

      <GroupTabs value={group} onChange={setGroup} />

      {loading && <LoadingState message="Calculating the leaderboard…" />}
      {!loading && error && <ErrorState message={error} />}
      {!loading && !error && data && data.length === 0 && (
        <EmptyState message="No candidate has scores in all 3 subjects for this group yet." />
      )}
      {!loading && !error && data && data.length > 0 && <TopGroupTable group={group} entries={data} />}
    </div>
  );
}
