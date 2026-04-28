export type Page = 'dashboard' | 'analytics' | 'patients';

export type ViewMode = 'grid' | 'list';

export type PatientStatus = 'Stable' | 'Monitoring' | 'Critical' | 'Discharge Ready';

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
};

export type Metric = {
  label: string;
  value: string;
  trend: string;
  tone: 'teal' | 'blue' | 'rose' | 'amber';
};
