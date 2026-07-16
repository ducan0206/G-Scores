import PageHeader from '../components/PageHeader';
import ScoreLookupForm from '../components/ScoreLookupForm';
import StudentResultCard from '../components/StudentResultCard';
import { EmptyState, ErrorState, LoadingState } from '../components/StateMessage';
import { useStudentLookup } from '../hooks/useStudentLookup';

export default function LookupPage() {
  const { data, loading, error, run } = useStudentLookup();

  return (
    <div>
      <PageHeader title="Score Lookup" subtitle="Enter a registration number to view the full score sheet" />

      <ScoreLookupForm onSubmit={run} loading={loading} />

      {loading && <LoadingState message="Searching for the score sheet…" />}
      {!loading && error && <ErrorState message={error} />}
      {!loading && !error && data && <StudentResultCard student={data} />}
      {!loading && !error && !data && <EmptyState message="Your search result will appear here." />}
    </div>
  );
}
