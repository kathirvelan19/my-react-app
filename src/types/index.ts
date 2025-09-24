export interface User {
  id: string;
  username: string;
  name: string;
  role: 'doctor' | 'nurse' | 'patient' | 'admin';
  department?: string;
  specialization?: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  ward: string;
  room: string;
  infection: string;
  status: 'active' | 'recovered' | 'critical';
  admissionDate: string;
  lastUpdated: string;
}

export interface AntibioticLog {
  id: string;
  patientId: string;
  patientName: string;
  antibiotic: string;
  dosage: string;
  route: string;
  startDate: string;
  endDate: string;
  prescribedBy: string;
  status: 'active' | 'completed' | 'discontinued';
  resistanceAlert: boolean;
  alertLevel: 'low' | 'medium' | 'high';
}

export interface LabResult {
  id: string;
  patientId: string;
  patientName: string;
  testType: string;
  result: string;
  status: 'positive' | 'negative' | 'pending';
  dateCollected: string;
  dateReported: string;
  urgency: 'routine' | 'urgent' | 'critical';
}

export interface WardData {
  id: string;
  name: string;
  floor: number;
  capacity: number;
  occupied: number;
  infectionCount: number;
  riskLevel: 'safe' | 'medium' | 'high';
  coordinates: { x: number; y: number };
}

export interface AIInsight {
  id: string;
  type: 'sepsis_risk' | 'outbreak_prediction' | 'treatment_recommendation';
  patientId?: string;
  patientName?: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  confidence: number;
  recommendation?: string;
  timestamp: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  resource: string;
  timestamp: string;
  ipAddress: string;
  details: string;
}

export interface Module {
  id: string;
  name: string;
  icon: string;
  path: string;
  roles: string[];
  enabled: boolean;
}