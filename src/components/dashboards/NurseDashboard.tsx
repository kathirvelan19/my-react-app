import React from 'react';
import { useApp } from '../../contexts/AppContext';
import StatCard from '../shared/StatCard';
import { Users, TestTube, Pill, AlertCircle } from 'lucide-react';
import { patients, labResults, antibioticLogs } from '../../data/mockData';

const NurseDashboard: React.FC = () => {
  const { auditLog } = useApp();

  React.useEffect(() => {
    auditLog('VIEW_DASHBOARD', 'Nurse Dashboard', 'Accessed nursing dashboard');
  }, [auditLog]);

  const myPatients = patients.length;
  const urgentLabs = labResults.filter(l => l.urgency === 'urgent' || l.urgency === 'critical').length;
  const activeMeds = antibioticLogs.filter(a => a.status === 'active').length;
  const alertsCount = antibioticLogs.filter(a => a.resistanceAlert).length;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Nursing Dashboard
        </h1>
        <p className="text-gray-600">
          Patient care and medication management
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="My Patients"
          value={myPatients}
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Urgent Lab Results"
          value={urgentLabs}
          icon={TestTube}
          color="red"
        />
        <StatCard
          title="Active Medications"
          value={activeMeds}
          icon={Pill}
          color="green"
        />
        <StatCard
          title="Medication Alerts"
          value={alertsCount}
          icon={AlertCircle}
          color="yellow"
        />
      </div>

      {/* Patient List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Patient Overview */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Patient Overview
          </h3>
          <div className="space-y-4">
            {patients.map((patient) => (
              <div key={patient.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">{patient.name}</div>
                  <div className="text-sm text-gray-500">{patient.ward} - {patient.room}</div>
                  <div className="text-sm text-gray-600">{patient.infection}</div>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    patient.status === 'critical' ? 'bg-red-100 text-red-800' :
                    patient.status === 'active' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {patient.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lab Results */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Recent Lab Results
          </h3>
          <div className="space-y-4">
            {labResults.map((result) => (
              <div key={result.id} className="border-l-4 border-gray-200 pl-4 py-2">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900">{result.patientName}</div>
                    <div className="text-sm text-gray-600">{result.testType}</div>
                    <div className="text-sm text-gray-500">{result.result}</div>
                  </div>
                  <div className="text-right">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      result.status === 'positive' ? 'bg-red-100 text-red-800' :
                      result.status === 'negative' ? 'bg-green-100 text-green-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {result.status}
                    </span>
                    <div className="text-xs text-gray-500 mt-1">
                      {new Date(result.dateReported || result.dateCollected).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Medication Logs */}
      <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Active Medications
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Patient</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Medication</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Dosage</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Route</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Next Dose</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Alert</th>
              </tr>
            </thead>
            <tbody>
              {antibioticLogs.filter(log => log.status === 'active').map((log) => (
                <tr key={log.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">{log.patientName}</td>
                  <td className="py-3 px-4 text-gray-700">{log.antibiotic}</td>
                  <td className="py-3 px-4 text-gray-700">{log.dosage}</td>
                  <td className="py-3 px-4 text-gray-700">{log.route}</td>
                  <td className="py-3 px-4 text-gray-700">8:00 AM</td>
                  <td className="py-3 px-4">
                    {log.resistanceAlert && (
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        log.alertLevel === 'high' ? 'bg-red-100 text-red-800' :
                        log.alertLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        ⚠ {log.alertLevel}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default NurseDashboard;