import { User, Patient, AntibioticLog, LabResult, WardData, AIInsight, AuditLog } from '../types';

export const users: User[] = [
  {
    id: '1',
    username: 'dr.patel',
    name: 'Dr. Arjun Patel',
    role: 'doctor',
    department: 'Infectious Diseases',
    specialization: 'Clinical Microbiology'
  },
  {
    id: '2',
    username: 'nurse.sharma',
    name: 'Priya Sharma',
    role: 'nurse',
    department: 'General Medicine',
  },
  {
    id: '3',
    username: 'patient.singh',
    name: 'Rajesh Singh',
    role: 'patient',
  },
  {
    id: '4',
    username: 'admin.kumar',
    name: 'Admin Kumar',
    role: 'admin',
  }
];

export const patients: Patient[] = [
  {
    id: 'P001',
    name: 'Ananya Singh',
    age: 45,
    gender: 'Female',
    ward: 'ICU Ward A',
    room: 'A101',
    infection: 'MRSA',
    status: 'active',
    admissionDate: '2025-01-10',
    lastUpdated: '2025-01-15T10:30:00Z'
  },
  {
    id: 'P002',
    name: 'Vikram Choudhary',
    age: 32,
    gender: 'Male',
    ward: 'General Ward B',
    room: 'B205',
    infection: 'UTI (E.coli)',
    status: 'recovered',
    admissionDate: '2025-01-08',
    lastUpdated: '2025-01-14T15:45:00Z'
  },
  {
    id: 'P003',
    name: 'Meera Gupta',
    age: 67,
    gender: 'Female',
    ward: 'Critical Care C',
    room: 'C301',
    infection: 'Pneumonia',
    status: 'critical',
    admissionDate: '2025-01-12',
    lastUpdated: '2025-01-15T08:20:00Z'
  },
  {
    id: 'P004',
    name: 'Sanjay Verma',
    age: 28,
    gender: 'Male',
    ward: 'General Ward B',
    room: 'B102',
    infection: 'COVID-19',
    status: 'active',
    admissionDate: '2025-01-09',
    lastUpdated: '2025-01-15T12:00:00Z'
  },
  {
    id: 'P005',
    name: 'Kavita Nair',
    age: 55,
    gender: 'Female',
    ward: 'ICU Ward A',
    room: 'A205',
    infection: 'Sepsis',
    status: 'critical',
    admissionDate: '2025-01-13',
    lastUpdated: '2025-01-15T09:15:00Z'
  }
];

export const antibioticLogs: AntibioticLog[] = [
  {
    id: 'AB001',
    patientId: 'P001',
    patientName: 'Ananya Singh',
    antibiotic: 'Vancomycin',
    dosage: '1g',
    route: 'IV',
    startDate: '2025-01-10',
    endDate: '2025-01-24',
    prescribedBy: 'Dr. Arjun Patel',
    status: 'active',
    resistanceAlert: true,
    alertLevel: 'high'
  },
  {
    id: 'AB002',
    patientId: 'P002',
    patientName: 'Vikram Choudhary',
    antibiotic: 'Ciprofloxacin',
    dosage: '500mg',
    route: 'Oral',
    startDate: '2025-01-08',
    endDate: '2025-01-15',
    prescribedBy: 'Dr. Arjun Patel',
    status: 'completed',
    resistanceAlert: false,
    alertLevel: 'low'
  },
  {
    id: 'AB003',
    patientId: 'P003',
    patientName: 'Meera Gupta',
    antibiotic: 'Ceftriaxone',
    dosage: '2g',
    route: 'IV',
    startDate: '2025-01-12',
    endDate: '2025-01-19',
    prescribedBy: 'Dr. Arjun Patel',
    status: 'active',
    resistanceAlert: false,
    alertLevel: 'medium'
  },
  {
    id: 'AB004',
    patientId: 'P004',
    patientName: 'Sanjay Verma',
    antibiotic: 'Remdesivir',
    dosage: '100mg',
    route: 'IV',
    startDate: '2025-01-09',
    endDate: '2025-01-14',
    prescribedBy: 'Dr. Arjun Patel',
    status: 'completed',
    resistanceAlert: false,
    alertLevel: 'low'
  },
  {
    id: 'AB005',
    patientId: 'P005',
    patientName: 'Kavita Nair',
    antibiotic: 'Meropenem',
    dosage: '1g',
    route: 'IV',
    startDate: '2025-01-13',
    endDate: '2025-01-20',
    prescribedBy: 'Dr. Arjun Patel',
    status: 'active',
    resistanceAlert: true,
    alertLevel: 'high'
  }
];

export const labResults: LabResult[] = [
  {
    id: 'LAB001',
    patientId: 'P001',
    patientName: 'Ananya Singh',
    testType: 'Blood Culture',
    result: 'MRSA Positive',
    status: 'positive',
    dateCollected: '2025-01-14',
    dateReported: '2025-01-15',
    urgency: 'critical'
  },
  {
    id: 'LAB002',
    patientId: 'P002',
    patientName: 'Vikram Choudhary',
    testType: 'Urine Culture',
    result: 'E.coli Negative',
    status: 'negative',
    dateCollected: '2025-01-13',
    dateReported: '2025-01-14',
    urgency: 'routine'
  },
  {
    id: 'LAB003',
    patientId: 'P003',
    patientName: 'Meera Gupta',
    testType: 'Sputum Culture',
    result: 'Pneumonia Positive',
    status: 'positive',
    dateCollected: '2025-01-12',
    dateReported: '2025-01-13',
    urgency: 'urgent'
  },
  {
    id: 'LAB004',
    patientId: 'P004',
    patientName: 'Sanjay Verma',
    testType: 'RT-PCR',
    result: 'COVID-19 Negative',
    status: 'negative',
    dateCollected: '2025-01-14',
    dateReported: '2025-01-15',
    urgency: 'urgent'
  },
  {
    id: 'LAB005',
    patientId: 'P005',
    patientName: 'Kavita Nair',
    testType: 'Blood Culture',
    result: 'Processing',
    status: 'pending',
    dateCollected: '2025-01-14',
    dateReported: '',
    urgency: 'critical'
  }
];

export const wardData: WardData[] = [
  {
    id: 'W001',
    name: 'ICU Ward A',
    floor: 3,
    capacity: 20,
    occupied: 18,
    infectionCount: 5,
    riskLevel: 'high',
    coordinates: { x: 100, y: 50 }
  },
  {
    id: 'W002',
    name: 'General Ward B',
    floor: 2,
    capacity: 40,
    occupied: 32,
    infectionCount: 2,
    riskLevel: 'medium',
    coordinates: { x: 250, y: 100 }
  },
  {
    id: 'W003',
    name: 'Critical Care C',
    floor: 4,
    capacity: 15,
    occupied: 12,
    infectionCount: 3,
    riskLevel: 'high',
    coordinates: { x: 150, y: 150 }
  },
  {
    id: 'W004',
    name: 'Emergency Ward',
    floor: 1,
    capacity: 25,
    occupied: 20,
    infectionCount: 1,
    riskLevel: 'safe',
    coordinates: { x: 300, y: 200 }
  }
];

export const aiInsights: AIInsight[] = [
  {
    id: 'AI001',
    type: 'sepsis_risk',
    patientId: 'P005',
    patientName: 'Kavita Nair',
    title: 'High Sepsis Risk Detected',
    description: 'Patient shows elevated biomarkers indicating potential sepsis progression',
    severity: 'critical',
    confidence: 92,
    recommendation: 'Immediate blood culture and consider broadening antibiotic coverage',
    timestamp: '2025-01-15T09:30:00Z'
  },
  {
    id: 'AI002',
    type: 'outbreak_prediction',
    title: 'MRSA Outbreak Risk - ICU Ward A',
    description: 'Clustering of MRSA cases detected in ICU Ward A with potential for spread',
    severity: 'high',
    confidence: 87,
    recommendation: 'Enhanced isolation protocols and contact tracing recommended',
    timestamp: '2025-01-15T08:45:00Z'
  },
  {
    id: 'AI003',
    type: 'treatment_recommendation',
    patientId: 'P001',
    patientName: 'Ananya Singh',
    title: 'Antibiotic Optimization Suggested',
    description: 'Alternative treatment pathway may reduce resistance risk',
    severity: 'medium',
    confidence: 78,
    recommendation: 'Consider switching to Linezolid based on sensitivity patterns',
    timestamp: '2025-01-15T10:15:00Z'
  }
];

export const auditLogs: AuditLog[] = [
  {
    id: 'AUD001',
    userId: '1',
    userName: 'Dr. Arjun Patel',
    action: 'VIEW_PATIENT_RECORD',
    resource: 'Patient P001',
    timestamp: '2025-01-15T10:45:00Z',
    ipAddress: '192.168.1.101',
    details: 'Accessed patient record for Ananya Singh'
  },
  {
    id: 'AUD002',
    userId: '2',
    userName: 'Priya Sharma',
    action: 'UPDATE_VITALS',
    resource: 'Patient P003',
    timestamp: '2025-01-15T09:30:00Z',
    ipAddress: '192.168.1.102',
    details: 'Updated vital signs for Meera Gupta'
  },
  {
    id: 'AUD003',
    userId: '1',
    userName: 'Dr. Arjun Patel',
    action: 'PRESCRIBE_ANTIBIOTIC',
    resource: 'Patient P005',
    timestamp: '2025-01-15T08:20:00Z',
    ipAddress: '192.168.1.101',
    details: 'Prescribed Meropenem for Kavita Nair'
  },
  {
    id: 'AUD004',
    userId: '4',
    userName: 'Admin Kumar',
    action: 'VIEW_AUDIT_LOGS',
    resource: 'System Audit',
    timestamp: '2025-01-15T07:15:00Z',
    ipAddress: '192.168.1.100',
    details: 'Accessed system audit logs'
  }
];

export const infectionTrendsData = [
  { month: 'Aug 2024', MRSA: 8, UTI: 15, Pneumonia: 12, COVID: 25, Sepsis: 6 },
  { month: 'Sep 2024', MRSA: 12, UTI: 18, Pneumonia: 14, COVID: 20, Sepsis: 8 },
  { month: 'Oct 2024', MRSA: 15, UTI: 22, Pneumonia: 16, COVID: 18, Sepsis: 10 },
  { month: 'Nov 2024', MRSA: 18, UTI: 20, Pneumonia: 18, COVID: 15, Sepsis: 12 },
  { month: 'Dec 2024', MRSA: 22, UTI: 25, Pneumonia: 20, COVID: 12, Sepsis: 15 },
  { month: 'Jan 2025', MRSA: 25, UTI: 28, Pneumonia: 22, COVID: 10, Sepsis: 18 }
];

export const antibioticResistanceData = [
  { antibiotic: 'Vancomycin', effective: 85, resistant: 15 },
  { antibiotic: 'Ciprofloxacin', effective: 60, resistant: 40 },
  { antibiotic: 'Ceftriaxone', effective: 70, resistant: 30 },
  { antibiotic: 'Meropenem', effective: 90, resistant: 10 },
  { antibiotic: 'Linezolid', effective: 95, resistant: 5 }
];

export const antibioticUsageData = [
  { name: 'Beta-lactams', value: 35, color: '#1E88E5' },
  { name: 'Fluoroquinolones', value: 20, color: '#4CAF50' },
  { name: 'Glycopeptides', value: 15, color: '#FF9800' },
  { name: 'Carbapenems', value: 20, color: '#9C27B0' },
  { name: 'Others', value: 10, color: '#607D8B' }
];

export const sepsisRiskPrediction = [
  { day: 'Day 1', risk: 15 },
  { day: 'Day 2', risk: 18 },
  { day: 'Day 3', risk: 22 },
  { day: 'Day 4', risk: 28 },
  { day: 'Day 5', risk: 35 },
  { day: 'Day 6', risk: 42 },
  { day: 'Day 7', risk: 38 }
];

export const resistanceTrendData = [
  { month: 'Aug 2024', Vancomycin: 8, Ciprofloxacin: 35, Ceftriaxone: 22, Meropenem: 5, Linezolid: 3 },
  { month: 'Sep 2024', Vancomycin: 10, Ciprofloxacin: 38, Ceftriaxone: 25, Meropenem: 6, Linezolid: 3 },
  { month: 'Oct 2024', Vancomycin: 12, Ciprofloxacin: 42, Ceftriaxone: 28, Meropenem: 8, Linezolid: 4 },
  { month: 'Nov 2024', Vancomycin: 15, Ciprofloxacin: 45, Ceftriaxone: 30, Meropenem: 10, Linezolid: 5 },
  { month: 'Dec 2024', Vancomycin: 18, Ciprofloxacin: 48, Ceftriaxone: 33, Meropenem: 12, Linezolid: 6 },
  { month: 'Jan 2025', Vancomycin: 20, Ciprofloxacin: 52, Ceftriaxone: 35, Meropenem: 15, Linezolid: 7 }
];

export const overuseAlerts = [
  {
    id: 'OA001',
    type: 'overuse',
    antibiotic: 'Ciprofloxacin',
    patientId: 'P002',
    patientName: 'Vikram Choudhary',
    duration: 21,
    recommendedDuration: 7,
    severity: 'high',
    message: 'Ciprofloxacin prescribed for 21 days - exceeds recommended 7-day duration for UTI',
    recommendation: 'Consider de-escalation or switch to targeted therapy',
    timestamp: '2025-01-15T09:00:00Z'
  },
  {
    id: 'OA002',
    type: 'ineffective',
    antibiotic: 'Ceftriaxone',
    patientId: 'P003',
    patientName: 'Meera Gupta',
    resistanceRate: 78,
    severity: 'critical',
    message: 'Ceftriaxone shows 78% resistance rate for current infection type',
    recommendation: 'Switch to Meropenem or Vancomycin based on culture results',
    timestamp: '2025-01-15T08:30:00Z'
  },
  {
    id: 'OA003',
    type: 'overuse',
    antibiotic: 'Vancomycin',
    patientId: 'P001',
    patientName: 'Ananya Singh',
    duration: 18,
    recommendedDuration: 14,
    severity: 'medium',
    message: 'Vancomycin duration exceeds standard 14-day protocol',
    recommendation: 'Review culture results and consider discontinuation',
    timestamp: '2025-01-15T07:45:00Z'
  }
];

export const patientReminders = [
  {
    id: 'R001',
    patientId: 'P001',
    patientName: 'Ananya Singh',
    type: 'medication',
    title: 'Vancomycin Dose Due',
    message: 'Your next Vancomycin dose is due at 2:00 PM today',
    dueTime: '2025-01-15T14:00:00Z',
    status: 'pending',
    priority: 'high'
  },
  {
    id: 'R002',
    patientId: 'P002',
    patientName: 'Vikram Choudhary',
    type: 'lab_visit',
    title: 'Follow-up Lab Test',
    message: 'Urine culture follow-up scheduled for tomorrow at 9:00 AM',
    dueTime: '2025-01-16T09:00:00Z',
    status: 'pending',
    priority: 'medium'
  },
  {
    id: 'R003',
    patientId: 'P003',
    patientName: 'Meera Gupta',
    type: 'checkup',
    title: 'Doctor Consultation',
    message: 'Follow-up appointment with Dr. Patel scheduled for Jan 17th',
    dueTime: '2025-01-17T10:30:00Z',
    status: 'pending',
    priority: 'high'
  },
  {
    id: 'R004',
    patientId: 'P004',
    patientName: 'Sanjay Verma',
    type: 'medication',
    title: 'Medication Adherence Check',
    message: 'Please confirm you took your morning medication',
    dueTime: '2025-01-15T12:00:00Z',
    status: 'completed',
    priority: 'medium'
  }
];

export const adherenceData = [
  { patient: 'Ananya Singh', adherence: 95, missedDoses: 2, totalDoses: 40 },
  { patient: 'Vikram Choudhary', adherence: 88, missedDoses: 3, totalDoses: 25 },
  { patient: 'Meera Gupta', adherence: 92, missedDoses: 2, totalDoses: 25 },
  { patient: 'Sanjay Verma', adherence: 100, missedDoses: 0, totalDoses: 20 },
  { patient: 'Kavita Nair', adherence: 85, missedDoses: 4, totalDoses: 27 }
];

export const patientMessages = [
  {
    id: '1',
    from: 'doctor',
    message: 'Hello Rajesh, your latest blood work looks good. The infection is responding well to treatment.',
    timestamp: '2025-01-15T10:30:00Z'
  },
  {
    id: '2',
    from: 'patient',
    message: 'Thank you doctor. I have been feeling better. When can I expect to go home?',
    timestamp: '2025-01-15T11:45:00Z'
  },
  {
    id: '3',
    from: 'doctor',
    message: 'Based on your recovery progress, we should be able to discharge you by Thursday if your next test results remain positive.',
    timestamp: '2025-01-15T12:15:00Z'
  }
];