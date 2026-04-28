import { Grid2X2, List, UserRoundCheck } from 'lucide-react';
import { useAppStore } from '../store/AppStore';
import type { Patient } from '../types';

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
      <div className="patient-meta">
        <span>Risk {patient.riskScore}</span>
        <span>{patient.primaryPhysician}</span>
      </div>
    </button>
  );
}

export function PatientsPage() {
  const { filteredPatients, selectedPatient, viewMode, dispatch } = useAppStore();

  return (
    <section className="page-stack">
      <div className="page-header">
        <div>
          <span className="eyebrow">Patient Management</span>
          <h1>Patient Details</h1>
        </div>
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
            <div><dt>Physician</dt><dd>{selectedPatient.primaryPhysician}</dd></div>
            <div><dt>Last visit</dt><dd>{selectedPatient.lastVisit}</dd></div>
            <div><dt>Next action</dt><dd>{selectedPatient.nextAction}</dd></div>
          </dl>
          <div className="care-plan">
            <strong>Care plan</strong>
            <p>{selectedPatient.carePlan}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
