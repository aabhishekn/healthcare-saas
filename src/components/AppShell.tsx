import {
  Activity,
  BarChart3,
  Bell,
  LayoutDashboard,
  LogOut,
  Search,
  ShieldCheck,
  UsersRound,
} from 'lucide-react';
import { DashboardPage } from '../pages/DashboardPage';
import { AnalyticsPage } from '../pages/AnalyticsPage';
import { PatientsPage } from '../pages/PatientsPage';
import { logoutFirebase } from '../services/firebase';
import { showCareAlert } from '../services/notifications';
import { useAppStore } from '../store/AppStore';
import type { Page } from '../types';

const navItems: Array<{ page: Page; label: string; icon: typeof LayoutDashboard }> = [
  { page: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { page: 'analytics', label: 'Analytics', icon: BarChart3 },
  { page: 'patients', label: 'Patients', icon: UsersRound },
];

export function AppShell() {
  const { page, user, search, notificationStatus, dispatch } = useAppStore();

  async function handleLogout() {
    await logoutFirebase();
    dispatch({ type: 'logout' });
  }

  async function handleNotification() {
    const result = await showCareAlert();
    const status =
      result === 'sent'
        ? 'Care alert notification sent'
        : result === 'denied'
          ? 'Notification permission denied'
          : 'Notifications are not supported';
    dispatch({ type: 'notificationStatus', payload: status });
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <Activity size={22} />
          </div>
          <div>
            <strong>ClinicaOps</strong>
            <span>Care command center</span>
          </div>
        </div>

        <nav className="nav-list" aria-label="Primary navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                className={page === item.page ? 'nav-item active' : 'nav-item'}
                key={item.page}
                onClick={() => dispatch({ type: 'navigate', payload: item.page })}
                type="button"
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-panel">
          <ShieldCheck size={20} />
          <strong>HIPAA-ready workflow</strong>
          <span>Role-aware UI patterns, session handling, and audit-friendly actions.</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="search-box">
            <Search size={18} />
            <input
              aria-label="Search patients"
              onChange={(event) => dispatch({ type: 'search', payload: event.target.value })}
              placeholder="Search patient, ID, physician, condition"
              value={search}
            />
          </div>

          <div className="topbar-actions">
            <button className="icon-button" onClick={handleNotification} title={notificationStatus} type="button">
              <Bell size={18} />
            </button>
            <div className="profile">
              <span>{user?.name}</span>
              <small>{user?.provider === 'firebase' ? 'Firebase session' : 'Demo session'}</small>
            </div>
            <button className="icon-button" onClick={handleLogout} title="Sign out" type="button">
              <LogOut size={18} />
            </button>
          </div>
        </header>

        {page === 'dashboard' && <DashboardPage />}
        {page === 'analytics' && <AnalyticsPage />}
        {page === 'patients' && <PatientsPage />}
      </main>
    </div>
  );
}
