import { ChangeEvent, FormEvent, useState } from 'react';
import { CheckCircle2, Download, Filter, Grid2X2, List, MessageSquarePlus, UserRoundCheck } from 'lucide-react';
import { useAppStore } from '../store/AppStore';
import type { Patient, PatientStatus, RiskFilter, SortMode } from '../types';

function PatientCard({ patient, onSelect, selected }: { patient: Patient; onSelect: () => void; selected: boolean }) {
  return (
    <button className={selected ? 'patient-card selected' : 'patient-card'} onClick={onSelect} type="button">
      <div className="patient-card-head">
        <div>
          <strong>{patient.name}</strong>
          <span>{patient.id}</span>
        </div>
        <span className={`status ${patient.status.replaceAll(' ', '-').toLowerCase()}`}>
          {patient.status}
        </span>
      </div>
      <p>{patient.condition}</p>
      <div className="adherence-row">
        <span>Adherence</span>
        <strong>{patient.adherence}%</strong>
        <div className="mini-progress"><span style={{ width: `${patient.adherence}%` }} /></div>
      </div>
      <div className="patient-meta">
        <span>Risk {patient.riskScore}</span>
        <span>{patient.openTasks} task{patient.openTasks === 1 ? '' : 's'}</span>
      </div>
    </button>
  );
}

export function PatientsPage() {
  const {
    filteredPatients,
    patients,
    riskFilter,
    search,
    selectedPatient,
    sortMode,
    statusFilter,
    viewMode,
    dispatch,
  } = useAppStore();
  const [note, setNote] = useState('');

  function handleExport() {
    const headers = ['id', 'name', 'condition', 'status', 'riskScore', 'adherence', 'openTasks', 'nextAction'];
    const rows = filteredPatients.map((patient) =>
      headers
        .map((header) => JSON.stringify(patient[header as keyof Patient] ?? ''))
        .join(','),
    );
    const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'clinicaops-patients.csv';
    link.click();
    URL.revokeObjectURL(url);
  }

  function handleNoteSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmedNote = note.trim();
    if (!trimmedNote) return;
    dispatch({ type: 'addNote', payload: { patientId: selectedPatient.id, note: trimmedNote } });
    setNote('');
  }

  function handleStatusChange(event: ChangeEvent<HTMLSelectElement>) {
    dispatch({ type: 'statusFilter', payload: event.target.value as 'All' | PatientStatus });
  }

  return (
    <section className="page-stack">
      <div className="page-header">
        <div>
          <span className="eyebrow">Patient Management</span>
          <h1>Patient Details</h1>
        </div>
        <div className="header-actions">
          <button className="secondary-button" onClick={handleExport} type="button">
            <Download size={17} />
            Export CSV
          </button>
          <div className="segmented-control" aria-label="Patient view mode">
            <button
              className={viewMode === 'grid' ? 'active' : ''}
              onClick={() => dispatch({ type: 'viewMode', payload: 'grid' })}
              title="Grid view"
              type="button"
            >
              <Grid2X2 size={18} />
            </button>
            <button
              className={viewMode === 'list' ? 'active' : ''}
              onClick={() => dispatch({ type: 'viewMode', payload: 'list' })}
              title="List view"
              type="button"
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="filter-bar">
        <Filter size={18} />
        <select aria-label="Filter by status" onChange={handleStatusChange} value={statusFilter}>
          <option>All</option>
          <option>Stable</option>
          <option>Monitoring</option>
          <option>Critical</option>
          <option>Discharge Ready</option>
        </select>
        <select
          aria-label="Filter by risk"
          onChange={(event) => dispatch({ type: 'riskFilter', payload: event.target.value as RiskFilter })}
          value={riskFilter}
        >
          <option>All</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <select
          aria-label="Sort patients"
          onChange={(event) => dispatch({ type: 'sortMode', payload: event.target.value as SortMode })}
          value={sortMode}
        >
          <option value="risk-desc">Highest risk</option>
          <option value="name-asc">Name A-Z</option>
          <option value="last-visit-desc">Recent visit</option>
        </select>
        <span>{filteredPatients.length} of {patients.length} patients</span>
        {search && <button className="text-button" onClick={() => dispatch({ type: 'search', payload: '' })} type="button">Clear search</button>}
      </div>

      <div className="patient-layout">
        <div className={viewMode === 'grid' ? 'patient-grid' : 'patient-list'}>
          {filteredPatients.map((patient) => (
            <PatientCard
              key={patient.id}
              onSelect={() => dispatch({ type: 'selectPatient', payload: patient.id })}
              patient={patient}
              selected={patient.id === selectedPatient.id}
            />
          ))}
        </div>

        <aside className="detail-panel">
          <div className="detail-avatar">
            <UserRoundCheck size={34} />
          </div>
          <h2>{selectedPatient.name}</h2>
          <span className={`status ${selectedPatient.status.replaceAll(' ', '-').toLowerCase()}`}>
            {selectedPatient.status}
          </span>
          <dl>
            <div><dt>Patient ID</dt><dd>{selectedPatient.id}</dd></div>
            <div><dt>Age / Gender</dt><dd>{selectedPatient.age} / {selectedPatient.gender}</dd></div>
            <div><dt>Condition</dt><dd>{selectedPatient.condition}</dd></div>
            <div><dt>Risk score</dt><dd>{selectedPatient.riskScore}</dd></div>
            <div><dt>Adherence</dt><dd>{selectedPatient.adherence}%</dd></div>
            <div><dt>Program</dt><dd>{selectedPatient.program}</dd></div>
            <div><dt>Payer</dt><dd>{selectedPatient.payer}</dd></div>
            <div><dt>Open tasks</dt><dd>{selectedPatient.openTasks}</dd></div>
            <div><dt>Physician</dt><dd>{selectedPatient.primaryPhysician}</dd></div>
            <div><dt>Last visit</dt><dd>{selectedPatient.lastVisit}</dd></div>
            <div><dt>Next action</dt><dd>{selectedPatient.nextAction}</dd></div>
          </dl>
          <button
            className="primary-button detail-action"
            disabled={selectedPatient.actionCompleted}
            onClick={() => dispatch({ type: 'completeAction', payload: selectedPatient.id })}
            type="button"
          >
            <CheckCircle2 size={17} />
            {selectedPatient.actionCompleted ? 'Action completed' : 'Mark action complete'}
          </button>
          <div className="care-plan">
            <strong>Care plan</strong>
            <p>{selectedPatient.carePlan}</p>
          </div>
          <form className="note-form" onSubmit={handleNoteSubmit}>
            <label>
              Add clinical note
              <span className="input-row">
                <MessageSquarePlus size={18} />
                <input
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Document outreach, escalation, or care update"
                  value={note}
                />
              </span>
            </label>
          </form>
          <div className="notes-list">
            {selectedPatient.notes.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
