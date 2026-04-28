export type Page = 'dashboard' | 'analytics' | 'patients';

export type ViewMode = 'grid' | 'list';

export type PatientStatus = 'Stable' | 'Monitoring' | 'Critical' | 'Discharge Ready';

export type StatusFilter = 'All' | PatientStatus;

export type RiskFilter = 'All' | 'High' | 'Medium' | 'Low';

export type SortMode = 'risk-desc' | 'name-asc' | 'last-visit-desc';

export type UserSession = {
  email: string;
  name: string;
  provider: 'firebase' | 'demo';
};

export type Patient = {
  id: string;
  name: string;
  age: number;
  gender: string;
  condition: string;
  status: PatientStatus;
  riskScore: number;
  primaryPhysician: string;
  lastVisit: string;
  nextAction: string;
  carePlan: string;
  program: string;
  payer: string;
  adherence: number;
  openTasks: number;
  actionCompleted: boolean;
  notes: string[];
};

export type Metric = {
  label: string;
  value: string;
  trend: string;
  tone: 'teal' | 'blue' | 'rose' | 'amber';
};
