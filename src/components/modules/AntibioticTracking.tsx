import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { PieChart, LineChart } from '../shared/SimpleChart';
import { AlertTriangle, Clock, CheckCircle, Pill, TrendingUp, Shield } from 'lucide-react';
import { antibioticLogs, antibioticUsageData, overuseAlerts, resistanceTrendData } from '../../data/mockData';

const AntibioticTracking: React.FC = () => {
  const { auditLog } = useApp();

  React.useEffect(() => {
    auditLog('VIEW_ANTIBIOTIC_TRACKING', 'Antibiotic Module', 'Accessed antibiotic tracking dashboard');
  }, [auditLog]);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Antibiotic Tracking & Stewardship
        </h1>
        <p className="text-gray-600">
          Monitor antibiotic usage and resistance patterns
        </p>
      </div>

      {/* Critical Overuse & Ineffectiveness Alerts */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex items-center mb-4">
          <Shield className="w-5 h-5 text-red-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">
            Critical Alerts - Overuse & Ineffectiveness
          </h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {overuseAlerts.map((alert) => (
            <div 
              key={alert.id}
              className={`p-4 rounded-lg border-l-4 ${
                alert.severity === 'critical' 
                  ? 'bg-red-50 border-red-500' 
                  : alert.severity === 'high'
                  ? 'bg-orange-50 border-orange-500'
                  : 'bg-yellow-50 border-yellow-500'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center">
                  {alert.type === 'overuse' ? (
                    <Clock className={`w-5 h-5 mr-2 ${
                      alert.severity === 'critical' ? 'text-red-600' :
                      alert.severity === 'high' ? 'text-orange-600' : 'text-yellow-600'
                    }`} />
                  ) : (
                    <AlertTriangle className={`w-5 h-5 mr-2 ${
                      alert.severity === 'critical' ? 'text-red-600' :
                      alert.severity === 'high' ? 'text-orange-600' : 'text-yellow-600'
                    }`} />
                  )}
                  <span className="font-medium text-gray-900 text-sm">
                    {alert.type === 'overuse' ? 'OVERUSE ALERT' : 'INEFFECTIVE DRUG'}
                  </span>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  alert.severity === 'critical' ? 'bg-red-100 text-red-800' :
                  alert.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {alert.severity.toUpperCase()}
                </span>
              </div>
              
              <div className="mb-3">
                <div className="font-medium text-gray-900">{alert.patientName}</div>
                <div className="text-sm text-gray-600">{alert.antibiotic}</div>
                {alert.type === 'overuse' && (
                  <div className="text-sm text-gray-600">
                    Duration: {alert.duration} days (recommended: {alert.recommendedDuration} days)
                  </div>
                )}
                {alert.type === 'ineffective' && (
                  <div className="text-sm text-gray-600">
                    Resistance Rate: {alert.resistanceRate}%
                  </div>
                )}
              </div>
              
              <div className="text-sm text-gray-700 mb-3">{alert.message}</div>
              
              <div className="bg-white p-2 rounded border text-xs">
                <div className="font-medium text-gray-900 mb-1">💡 Recommendation:</div>
                <div className="text-gray-700">{alert.recommendation}</div>
              </div>
              
              <div className="mt-2 text-xs text-gray-500">
                {new Date(alert.timestamp).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        {/* Antibiotic Usage Pie Chart */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Antibiotic Usage This Month
          </h3>
          <PieChart data={antibioticUsageData} width={350} height={350} />
        </div>

        {/* Resistance Trend Analytics */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <TrendingUp className="w-5 h-5 text-purple-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">
                Resistance Trend Analytics (6 Months)
              </h3>
            </div>
            <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
              <option>All Antibiotics</option>
              <option>Ciprofloxacin</option>
              <option>Vancomycin</option>
              <option>Ceftriaxone</option>
            </select>
          </div>
          <LineChart
            data={resistanceTrendData}
            xKey="month"
            yKeys={['Ciprofloxacin', 'Ceftriaxone', 'Vancomycin']}
            colors={['#dc2626', '#f59e0b', '#7c3aed']}
            width={500}
            height={250}
          />
          <div className="mt-4 p-3 bg-red-50 rounded border border-red-200">
            <div className="flex items-center text-red-800">
              <AlertTriangle className="w-4 h-4 mr-2" />
              <span className="font-medium">Trend Alert</span>
            </div>
            <p className="text-sm text-red-700 mt-1">
              Ciprofloxacin resistance increased 48% over 6 months. Consider alternative first-line treatments.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        {/* Quick Drug Selection Helper */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Quick Drug Selection Helper
          </h3>
          <div className="space-y-3">
            <div className="p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900">UTI Treatment</div>
                  <div className="text-sm text-gray-600">E. coli suspected</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-green-600">Recommended: Nitrofurantoin</div>
                  <div className="text-xs text-gray-500">85% effective, low resistance</div>
                </div>
              </div>
            </div>
            
            <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900">MRSA Infection</div>
                  <div className="text-sm text-gray-600">Blood culture positive</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-yellow-600">Caution: Vancomycin</div>
                  <div className="text-xs text-gray-500">Monitor levels closely</div>
                </div>
              </div>
            </div>
            
            <div className="p-3 bg-red-50 rounded-lg border border-red-200">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900">Pneumonia</div>
                  <div className="text-sm text-gray-600">Community-acquired</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-red-600">Avoid: Ciprofloxacin</div>
                  <div className="text-xs text-gray-500">52% resistance rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Treatment Failure Prevention */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Treatment Failure Prevention
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">Success Rate This Month</div>
                <div className="text-sm text-gray-600">First-line antibiotic treatments</div>
              </div>
              <div className="text-2xl font-bold text-blue-600">87%</div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">Avoided Failures</div>
                <div className="text-sm text-gray-600">Due to resistance analytics</div>
              </div>
              <div className="text-2xl font-bold text-green-600">23</div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">Time Saved</div>
                <div className="text-sm text-gray-600">Faster drug selection</div>
              </div>
              <div className="text-2xl font-bold text-purple-600">4.2h</div>
            </div>
          </div>
        </div>
      </div>

      {/* Antibiotic Log Table */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Antibiotic Prescription Log
          </h3>
          <div className="flex items-center space-x-2">
            <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
              <option>All Patients</option>
              <option>Active Only</option>
              <option>High Risk</option>
            </select>
            <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
              <option>All Antibiotics</option>
              <option>Beta-lactams</option>
              <option>Fluoroquinolones</option>
              <option>Carbapenems</option>
            </select>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Patient</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Antibiotic</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Dosage</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Duration</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Alert</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {antibioticLogs.map((log) => {
                const daysDuration = Math.ceil(
                  (new Date(log.endDate).getTime() - new Date(log.startDate).getTime()) / 
                  (1000 * 60 * 60 * 24)
                );
                
                return (
                  <tr key={log.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div>
                        <div className="font-medium text-gray-900">{log.patientName}</div>
                        <div className="text-sm text-gray-500">{log.patientId}</div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center">
                        <Pill className="w-4 h-4 text-gray-400 mr-2" />
                        {log.antibiotic}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-700">
                      {log.dosage} {log.route}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center text-gray-700">
                        {daysDuration > 14 && (
                          <Clock className="w-4 h-4 text-yellow-500 mr-1" />
                        )}
                        {daysDuration} days
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        log.status === 'active' ? 'bg-blue-100 text-blue-800' :
                        log.status === 'completed' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {log.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {log.resistanceAlert ? (
                        <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center ${
                          log.alertLevel === 'high' ? 'bg-red-100 text-red-800' :
                          log.alertLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          ⚠ {log.alertLevel}
                        </span>
                      ) : (
                        <span className="text-green-600 flex items-center">
                          <CheckCircle className="w-4 h-4" />
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <button 
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                          onClick={() => auditLog('VIEW_PRESCRIPTION', `Antibiotic Log ${log.id}`, `Viewed prescription details for ${log.patientName}`)}
                        >
                          View
                        </button>
                        <button 
                          className="text-orange-600 hover:text-orange-800 text-sm font-medium"
                          onClick={() => auditLog('MODIFY_PRESCRIPTION', `Antibiotic Log ${log.id}`, `Modified prescription for ${log.patientName}`)}
                        >
                          Modify
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AntibioticTracking;