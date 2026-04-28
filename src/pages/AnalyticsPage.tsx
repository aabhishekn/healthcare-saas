import { chartData } from '../data';
import { useAppStore } from '../store/AppStore';

export function AnalyticsPage() {
  const { patients } = useAppStore();
  const max = Math.max(...chartData.flatMap((item) => [item.admissions, item.resolved]));
  const avgRisk = Math.round(patients.reduce((total, patient) => total + patient.riskScore, 0) / patients.length);
  const avgAdherence = Math.round(
    patients.reduce((total, patient) => total + patient.adherence, 0) / patients.length,
  );
  const completionRate = Math.round(
    (patients.filter((patient) => patient.actionCompleted).length / patients.length) * 100,
  );
  const cohorts = patients.reduce<Record<string, number>>((summary, patient) => {
    summary[patient.program] = (summary[patient.program] ?? 0) + 1;
    return summary;
  }, {});

  return (
    <section className="page-stack">
      <div className="page-header">
        <div>
          <span className="eyebrow">Analytics</span>
          <h1>Care Delivery Trends</h1>
        </div>
      </div>

      <div className="analytics-kpis">
        <article><span>Average risk</span><strong>{avgRisk}</strong><small>Weighted by active cohort</small></article>
        <article><span>Adherence</span><strong>{avgAdherence}%</strong><small>Connected patient programs</small></article>
        <article><span>Action completion</span><strong>{completionRate}%</strong><small>Live session workflow</small></article>
      </div>

      <div className="analytics-grid">
        <article className="chart-panel">
          <div className="section-title">
            <h2>Weekly Volume</h2>
          </div>
          <div className="bar-chart" aria-label="Admissions and resolved cases chart">
            {chartData.map((item) => (
              <div className="bar-group" key={item.label}>
                <div className="bars">
                  <span
                    className="bar admissions"
                    style={{ height: `${(item.admissions / max) * 100}%` }}
                    title={`${item.admissions} admissions`}
                  />
                  <span
                    className="bar resolved"
                    style={{ height: `${(item.resolved / max) * 100}%` }}
                    title={`${item.resolved} resolved`}
                  />
                </div>
                <small>{item.label}</small>
              </div>
            ))}
          </div>
          <div className="legend">
            <span><i className="legend-dot admissions" /> Admissions</span>
            <span><i className="legend-dot resolved" /> Resolved</span>
          </div>
        </article>

        <article className="funnel-panel">
          <h2>Program Health</h2>
          {[
            ['Enrolled', 92],
            ['Device connected', 81],
            ['Weekly review complete', 74],
            ['Care gap closed', 63],
          ].map(([label, value]) => (
            <div className="progress-row" key={label}>
              <div>
                <span>{label}</span>
                <strong>{value}%</strong>
              </div>
              <div className="progress-track">
                <span style={{ width: `${value}%` }} />
              </div>
            </div>
          ))}
        </article>
      </div>

      <article className="cohort-panel">
        <div className="section-title">
          <h2>Cohort Mix</h2>
        </div>
        <div className="cohort-grid">
          {Object.entries(cohorts).map(([program, count]) => (
            <div className="cohort-tile" key={program}>
              <strong>{program}</strong>
              <span>{count} patient{count > 1 ? 's' : ''}</span>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}
