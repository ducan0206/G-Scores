import { useAsyncAction } from './useAsyncAction';
import { fetchStudentBySbd } from '../api/student.api';

export function useStudentLookup() {
  return useAsyncAction(fetchStudentBySbd);
}
