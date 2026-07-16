import { type FormEvent, useState } from 'react';
import './ScoreLookupForm.css';

interface Props {
  onSubmit: (sbd: string) => void;
  loading: boolean;
}

const SBD_PATTERN = /^\d{6,12}$/;
const SAMPLE_SBD = '01001001';

export default function ScoreLookupForm({ onSubmit, loading }: Props) {
  const [value, setValue] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const sbd = value.trim();
    if (!SBD_PATTERN.test(sbd)) {
      setValidationError('Registration number must be 6-12 digits.');
      return;
    }
    setValidationError(null);
    onSubmit(sbd);
  }

  function useSample() {
    setValue(SAMPLE_SBD);
    setValidationError(null);
    onSubmit(SAMPLE_SBD);
  }

  return (
    <div className="lookup-card">
      <form className="lookup-form" onSubmit={handleSubmit}>
        <div className="lookup-field">
          <label htmlFor="sbd">Registration Number</label>
          <input
            id="sbd"
            inputMode="numeric"
            placeholder={`e.g. ${SAMPLE_SBD}`}
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          {validationError && <div className="lookup-error">{validationError}</div>}
        </div>
        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? 'Searching…' : 'Search'}
        </button>
      </form>
      <div className="lookup-hint">
        Don't have a number handy?{' '}
        <button type="button" onClick={useSample}>
          Try {SAMPLE_SBD}
        </button>
      </div>
    </div>
  );
}
