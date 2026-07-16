import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import HelpButton from './HelpButton';
import './Layout.css';

export default function Layout() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-main">
        <header className="app-topbar">
          <span className="app-topbar-year">THPT National Exam 2024</span>
        </header>
        <main className="app-content">
          <Outlet />
        </main>
      </div>
      <HelpButton />
    </div>
  );
}
