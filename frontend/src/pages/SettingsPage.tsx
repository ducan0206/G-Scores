import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import './SettingsPage.css';

const STORAGE_KEY = 'g-scores-settings';

interface Settings {
  examYear: string;
  language: string;
}

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore malformed storage
  }
  return { examYear: '2024', language: 'English' };
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>(loadSettings);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div>
      <PageHeader title="Settings" subtitle="Manage application preferences" />

      <div className="settings-card">
        <div className="settings-field">
          <label htmlFor="examYear">Exam Year</label>
          <select
            id="examYear"
            value={settings.examYear}
            onChange={(e) => setSettings((s) => ({ ...s, examYear: e.target.value }))}
          >
            <option value="2022">2022</option>
            <option value="2023">2023</option>
            <option value="2024">2024</option>
          </select>
        </div>

        <div className="settings-field">
          <label htmlFor="language">Language</label>
          <select
            id="language"
            value={settings.language}
            onChange={(e) => setSettings((s) => ({ ...s, language: e.target.value }))}
          >
            <option value="English">English</option>
            <option value="Vietnamese">Vietnamese</option>
          </select>
        </div>

        <button className="btn-primary" onClick={handleSave}>
          Save Settings
        </button>
        {saved && <span className="settings-saved">Saved</span>}

        <p className="settings-note">
          This page is a UI placeholder — the backend does not yet expose a settings endpoint, so
          preferences are only stored locally in this browser.
        </p>
      </div>
    </div>
  );
}
