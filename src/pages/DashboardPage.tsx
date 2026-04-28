import { AlertTriangle, CalendarClock, CheckCircle2, ClipboardList } from 'lucide-react';
import { metrics } from '../data';
import { useAppStore } from '../store/AppStore';

export function DashboardPage() {
  const { patients, notificationStatus } = useAppStore();
  const criticalCount = patients.filter((patient) => patient.status === 'Critical').length;

  return (
    <section className="page-stack">
      <div className="page-header">
        <div>
          <span className="eyebrow">Today</span>
          <h1>Operational Dashboard</h1>
        </div>
        <div className="status-pill">{notificationStatus}</div>
      </div>

      <div className="metric-grid">
        {metrics.map((metric) => (
          <article className={`metric-card ${metric.tone}`} key={metric.label}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
            <small>{metric.trend}</small>
          </article>
        ))}
      </div>

      <div className="dashboard-grid">
        <article className="worklist">
          <div className="section-title">
            <ClipboardList size={20} />
            <h2>Priority Worklist</h2>
          </div>
          {patients.slice(0, 4).map((patient) => (
            <div className="worklist-row" key={patient.id}>
              <div>
                <strong>{patient.name}</strong>
                <span>{patient.condition}</span>
              </div>
              <span className={`status ${patient.status.replaceAll(' ', '-').toLowerCase()}`}>
                {patient.status}
              </span>
            </div>
          ))}
        </article>

        <article className="insight-panel">
          <div className="section-title">
            <AlertTriangle size={20} />
            <h2>Risk Snapshot</h2>
          </div>
          <div className="risk-number">{criticalCount}</div>
          <p>Critical patients require same-day clinician review. Three monitoring cohorts are trending above baseline.</p>
          <div className="timeline-item">
            <CalendarClock size={18} />
            <span>Next escalation huddle at 3:30 PM</span>
          </div>
          <div className="timeline-item">
            <CheckCircle2 size={18} />
            <span>312 care gaps closed this month</span>
          </div>
        </article>
      </div>
    </section>
  );
}
