import React from 'react';
import { useApp } from '../../contexts/AppContext';
import StatCard from '../shared/StatCard';
import { LineChart, BarChart } from '../shared/SimpleChart';
import { 
  Users, 
  AlertTriangle, 
  TestTube, 
  TrendingUp,
  Search 
} from 'lucide-react';
import { 
  patients, 
  labResults, 
  infectionTrendsData, 
  antibioticResistanceData,
  wardData,
  overuseAlerts
} from '../../data/mockData';

const DoctorDashboard: React.FC = () => {
  const { auditLog } = useApp();

  React.useEffect(() => {
    auditLog('VIEW_DASHBOARD', 'Doctor Dashboard', 'Accessed main dashboard');
  }, [auditLog]);

  const activePatients = patients.filter(p => p.status === 'active').length;
  const outbreakWards = wardData.filter(w => w.riskLevel === 'high').length;
  const pendingLabs = labResults.filter(l => l.status === 'pending').length;
  const criticalAlerts = overuseAlerts.filter(a => a.severity === 'critical').length;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Doctor Dashboard
        </h1>
        <p className="text-gray-600">
          Overview of infection control and patient management
        </p>
      </div>

      {/* Quick Search */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex items-center space-x-4">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search patient by ID or name..."
            className="flex-1 border-0 outline-none text-lg"
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Search
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Active Patients"
          value={activePatients}
          icon={Users}
          color="blue"
          trend={{ value: 8, isUp: true }}
        />
        <StatCard
          title="Outbreak Alerts"
          value={outbreakWards}
          icon={AlertTriangle}
          color="red"
          trend={{ value: 2, isUp: false }}
        />
        <StatCard
          title="Pending Lab Results"
          value={pendingLabs}
          icon={TestTube}
          color="yellow"
          trend={{ value: 5, isUp: false }}
        />
        <StatCard
          title="Drug Alerts"
          value={criticalAlerts}
          icon={AlertTriangle}
          color="red"
        />
      </div>

      {/* Critical Alerts Banner */}
      {criticalAlerts > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <div className="flex items-center">
            <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
            <div>
              <h3 className="font-medium text-red-800">
                {criticalAlerts} Critical Antibiotic Alert{criticalAlerts > 1 ? 's' : ''} Require Attention
              </h3>
              <p className="text-sm text-red-700">
                Ineffective drugs or overuse detected. Review antibiotic tracking module for details.
              </p>
            </div>
            <button className="ml-auto bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
              Review Alerts
            </button>
          </div>
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        {/* Infection Trends */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Infection Trends (6 Months)
            </h3>
            <select className="border border-gray-300 rounded-lg px-3 py-1 text-sm">
              <option>All Infections</option>
              <option>MRSA</option>
              <option>UTI</option>
              <option>Pneumonia</option>
            </select>
          </div>
          <LineChart
            data={infectionTrendsData}
            xKey="month"
            yKeys={['MRSA', 'UTI', 'Pneumonia']}
            colors={['#dc2626', '#2563eb', '#16a34a']}
            width={500}
            height={250}
          />
        </div>

        {/* Antibiotic Resistance */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Antibiotic Resistance Patterns
          </h3>
          <BarChart
            data={antibioticResistanceData.map(item => ({
              antibiotic: item.antibiotic,
              resistance: item.resistant
            }))}
            xKey="antibiotic"
            yKey="resistance"
            color="#dc2626"
            width={500}
            height={250}
          />
        </div>
      </div>

      {/* Recent Patients */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Recent Patient Activity
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Patient</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Ward</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Infection</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {patients.slice(0, 5).map((patient) => (
                <tr key={patient.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div>
                      <div className="font-medium text-gray-900">{patient.name}</div>
                      <div className="text-sm text-gray-500">{patient.id}</div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-700">{patient.ward}</td>
                  <td className="py-3 px-4 text-gray-700">{patient.infection}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      patient.status === 'critical' ? 'bg-red-100 text-red-800' :
                      patient.status === 'active' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {patient.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-700">
                    {new Date(patient.lastUpdated).toLocaleDateString()}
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

export default DoctorDashboard;