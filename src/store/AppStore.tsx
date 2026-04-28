import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react';
import { patients } from '../data';
import type {
  Page,
  Patient,
  RiskFilter,
  SortMode,
  StatusFilter,
  UserSession,
  ViewMode,
} from '../types';

/* eslint-disable react-refresh/only-export-components */

type AppState = {
  user: UserSession | null;
  authReady: boolean;
  page: Page;
  patients: Patient[];
  viewMode: ViewMode;
  search: string;
  statusFilter: StatusFilter;
  riskFilter: RiskFilter;
  sortMode: SortMode;
  selectedPatientId: string;
  notificationStatus: string;
};

type Action =
  | { type: 'login'; payload: UserSession }
  | { type: 'authReady'; payload: boolean }
  | { type: 'logout' }
  | { type: 'navigate'; payload: Page }
  | { type: 'viewMode'; payload: ViewMode }
  | { type: 'search'; payload: string }
  | { type: 'statusFilter'; payload: StatusFilter }
  | { type: 'riskFilter'; payload: RiskFilter }
  | { type: 'sortMode'; payload: SortMode }
  | { type: 'selectPatient'; payload: string }
  | { type: 'completeAction'; payload: string }
  | { type: 'addNote'; payload: { patientId: string; note: string } }
  | { type: 'notificationStatus'; payload: string };

const initialState: AppState = {
  user: null,
  authReady: false,
  page: 'dashboard',
  patients,
  viewMode: 'grid',
  search: '',
  statusFilter: 'All',
  riskFilter: 'All',
  sortMode: 'risk-desc',
  selectedPatientId: patients[0].id,
  notificationStatus: 'Notifications not enabled',
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'login':
      return { ...state, user: action.payload, authReady: true };
    case 'authReady':
      return { ...state, authReady: action.payload };
    case 'logout':
      return { ...initialState, authReady: true };
    case 'navigate':
      return { ...state, page: action.payload };
    case 'viewMode':
      return { ...state, viewMode: action.payload };
    case 'search':
      return { ...state, search: action.payload };
    case 'statusFilter':
      return { ...state, statusFilter: action.payload };
    case 'riskFilter':
      return { ...state, riskFilter: action.payload };
    case 'sortMode':
      return { ...state, sortMode: action.payload };
    case 'selectPatient':
      return { ...state, selectedPatientId: action.payload };
    case 'completeAction':
      return {
        ...state,
        patients: state.patients.map((patient) =>
          patient.id === action.payload
            ? {
                ...patient,
                actionCompleted: true,
                openTasks: Math.max(0, patient.openTasks - 1),
                notes: [`Completed action: ${patient.nextAction}`, ...patient.notes],
              }
            : patient,
        ),
      };
    case 'addNote':
      return {
        ...state,
        patients: state.patients.map((patient) =>
          patient.id === action.payload.patientId
            ? { ...patient, notes: [action.payload.note, ...patient.notes] }
            : patient,
        ),
      };
    case 'notificationStatus':
      return { ...state, notificationStatus: action.payload };
    default:
      return state;
  }
}

type AppStoreValue = AppState & {
  filteredPatients: Patient[];
  selectedPatient: Patient;
  highRiskPatients: Patient[];
  openTaskCount: number;
  completedActionCount: number;
  dispatch: React.Dispatch<Action>;
};

const AppStoreContext = createContext<AppStoreValue | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const value = useMemo<AppStoreValue>(() => {
    const normalizedSearch = state.search.trim().toLowerCase();
    const riskMatches = (patient: Patient) => {
      if (state.riskFilter === 'High') return patient.riskScore >= 75;
      if (state.riskFilter === 'Medium') return patient.riskScore >= 45 && patient.riskScore < 75;
      if (state.riskFilter === 'Low') return patient.riskScore < 45;
      return true;
    };

    const filteredPatients = state.patients
      .filter((patient) =>
        [patient.name, patient.id, patient.condition, patient.primaryPhysician, patient.program, patient.payer]
          .join(' ')
          .toLowerCase()
          .includes(normalizedSearch),
      )
      .filter((patient) => state.statusFilter === 'All' || patient.status === state.statusFilter)
      .filter(riskMatches)
      .sort((first, second) => {
        if (state.sortMode === 'name-asc') return first.name.localeCompare(second.name);
        if (state.sortMode === 'last-visit-desc') {
          return new Date(second.lastVisit).getTime() - new Date(first.lastVisit).getTime();
        }
        return second.riskScore - first.riskScore;
      });
    const selectedPatient =
      state.patients.find((patient) => patient.id === state.selectedPatientId) ?? state.patients[0];
    const highRiskPatients = [...state.patients]
      .filter((patient) => patient.riskScore >= 75 || patient.status === 'Critical')
      .sort((first, second) => second.riskScore - first.riskScore);
    const openTaskCount = state.patients.reduce((total, patient) => total + patient.openTasks, 0);
    const completedActionCount = state.patients.filter((patient) => patient.actionCompleted).length;

    return {
      ...state,
      filteredPatients,
      selectedPatient,
      highRiskPatients,
      openTaskCount,
      completedActionCount,
      dispatch,
    };
  }, [state]);

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export function useAppStore() {
  const context = useContext(AppStoreContext);
  if (!context) {
    throw new Error('useAppStore must be used within AppStoreProvider');
  }
  return context;
}
