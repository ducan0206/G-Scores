import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import OverviewPage from './pages/OverviewPage';
import LookupPage from './pages/LookupPage';
import ReportPage from './pages/ReportPage';
import TopGroupPage from './pages/TopGroupPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<OverviewPage />} />
        <Route path="/lookup" element={<LookupPage />} />
        <Route path="/report" element={<ReportPage />} />
        <Route path="/top" element={<TopGroupPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  );
}
