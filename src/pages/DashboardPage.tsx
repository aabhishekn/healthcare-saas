import { AlertTriangle, CalendarClock, CheckCircle2, ClipboardList, Siren, Users } from 'lucide-react';
import { useAppStore } from '../store/AppStore';

export function DashboardPage() {
  const { patients, highRiskPatients, openTaskCount, completedActionCount, notificationStatus, dispatch } =
    useAppStore();
  const criticalCount = patients.filter((patient) => patient.status === 'Critical').length;
  const avgAdherence = Math.round(
    patients.reduce((total, patient) => total + patient.adherence, 0) / patients.length,
  );
  const metrics = [
    { label: 'Managed Patients', value: patients.length.toString(), trend: 'Live cohort in this workspace', tone: 'teal' },
    { label: 'Open Care Tasks', value: openTaskCount.toString(), trend: 'Actionable queue items', tone: 'blue' },
    { label: 'High Risk Alerts', value: highRiskPatients.length.toString(), trend: `${criticalCount} critical today`, tone: 'rose' },
    { label: 'Avg. Adherence', value: `${avgAdherence}%`, trend: '+6% after outreach', tone: 'amber' },
  ];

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
          {[...patients]
            .sort((first, second) => second.riskScore - first.riskScore)
            .slice(0, 5)
            .map((patient) => (
            <button
              className="worklist-row clickable"
              key={patient.id}
              onClick={() => {
                dispatch({ type: 'selectPatient', payload: patient.id });
                dispatch({ type: 'navigate', payload: 'patients' });
              }}
              type="button"
            >
              <div>
                <strong>{patient.name}</strong>
                <span>{patient.condition} · {patient.nextAction}</span>
              </div>
              <strong className="risk-chip">{patient.riskScore}</strong>
              <span className={`status ${patient.status.replaceAll(' ', '-').toLowerCase()}`}>
                {patient.status}
              </span>
            </button>
          ))}
        </article>

        <article className="insight-panel">
          <div className="section-title">
            <AlertTriangle size={20} />
            <h2>Risk Snapshot</h2>
          </div>
          <div className="risk-number">{criticalCount}</div>
          <p>Critical patients require same-day clinician review. Three monitoring cohorts are trending above baseline.</p>
          <div className="insight-actions">
            <button
              className="secondary-button"
              onClick={() => dispatch({ type: 'navigate', payload: 'patients' })}
              type="button"
            >
              <Users size={17} />
              Review cohort
            </button>
            <button
              className="secondary-button danger"
              onClick={() => {
                const patient = highRiskPatients[0];
                if (patient) dispatch({ type: 'selectPatient', payload: patient.id });
                dispatch({ type: 'navigate', payload: 'patients' });
              }}
              type="button"
            >
              <Siren size={17} />
              Escalate top risk
            </button>
          </div>
          <div className="timeline-item">
            <CalendarClock size={18} />
            <span>Next escalation huddle at 3:30 PM</span>
          </div>
          <div className="timeline-item">
            <CheckCircle2 size={18} />
            <span>{completedActionCount} patient actions completed in this session</span>
          </div>
        </article>
      </div>
    </section>
  );
}
