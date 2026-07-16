import { useState } from 'react';
import './HelpButton.css';

export default function HelpButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="help-fab-wrap">
      {open && (
        <div className="help-popover">
          <h4>Need a hand?</h4>
          <p>
            Look up a candidate by registration number, browse the score-level report, or check the
            Top 10 leaderboard for each admission group.
          </p>
        </div>
      )}
      <button className="help-fab" onClick={() => setOpen((v) => !v)} aria-label="Help">
        ?
      </button>
    </div>
  );
}
