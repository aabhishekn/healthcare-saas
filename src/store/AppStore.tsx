import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react';
import { patients } from '../data';
import type { Page, Patient, UserSession, ViewMode } from '../types';

/* eslint-disable react-refresh/only-export-components */

type AppState = {
  user: UserSession | null;
  page: Page;
  patients: Patient[];
  viewMode: ViewMode;
  search: string;
  selectedPatientId: string;
  notificationStatus: string;
};

type Action =
  | { type: 'login'; payload: UserSession }
  | { type: 'logout' }
  | { type: 'navigate'; payload: Page }
  | { type: 'viewMode'; payload: ViewMode }
  | { type: 'search'; payload: string }
  | { type: 'selectPatient'; payload: string }
  | { type: 'notificationStatus'; payload: string };

const initialState: AppState = {
  user: null,
  page: 'dashboard',
  patients,
  viewMode: 'grid',
  search: '',
  selectedPatientId: patients[0].id,
  notificationStatus: 'Notifications not enabled',
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'login':
      return { ...state, user: action.payload };
    case 'logout':
      return { ...initialState };
    case 'navigate':
      return { ...state, page: action.payload };
    case 'viewMode':
      return { ...state, viewMode: action.payload };
    case 'search':
      return { ...state, search: action.payload };
    case 'selectPatient':
      return { ...state, selectedPatientId: action.payload };
    case 'notificationStatus':
      return { ...state, notificationStatus: action.payload };
    default:
      return state;
  }
}

type AppStoreValue = AppState & {
  filteredPatients: Patient[];
  selectedPatient: Patient;
  dispatch: React.Dispatch<Action>;
};

const AppStoreContext = createContext<AppStoreValue | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const value = useMemo<AppStoreValue>(() => {
    const normalizedSearch = state.search.trim().toLowerCase();
    const filteredPatients = state.patients.filter((patient) =>
      [patient.name, patient.id, patient.condition, patient.primaryPhysician]
        .join(' ')
        .toLowerCase()
        .includes(normalizedSearch),
    );
    const selectedPatient =
      state.patients.find((patient) => patient.id === state.selectedPatientId) ?? state.patients[0];

    return { ...state, filteredPatients, selectedPatient, dispatch };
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
