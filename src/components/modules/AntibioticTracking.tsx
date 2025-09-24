import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { PieChart } from '../shared/SimpleChart';
import { AlertTriangle, Clock, CheckCircle, Pill } from 'lucide-react';
import { antibioticLogs, antibioticUsageData } from '../../data/mockData';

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

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        {/* Antibiotic Usage Pie Chart */}
        <div className="xl:col-span-1 bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Antibiotic Usage This Month
          </h3>
          <PieChart data={antibioticUsageData} width={350} height={350} />
        </div>

        {/* Alert Summary */}
        <div className="xl:col-span-2 bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Resistance Alerts & Warnings
          </h3>
          <div className="space-y-4">
            {antibioticLogs
              .filter(log => log.resistanceAlert)
              .map((log) => (
                <div 
                  key={log.id}
                  className={`p-4 rounded-lg border-l-4 ${
                    log.alertLevel === 'high' 
                      ? 'bg-red-50 border-red-500' 
                      : log.alertLevel === 'medium'
                      ? 'bg-yellow-50 border-yellow-500'
                      : 'bg-green-50 border-green-500'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start">
                      <AlertTriangle className={`w-5 h-5 mr-3 mt-1 ${
                        log.alertLevel === 'high' 
                          ? 'text-red-600' 
                          : log.alertLevel === 'medium'
                          ? 'text-yellow-600'
                          : 'text-green-600'
                      }`} />
                      <div>
                        <div className="font-medium text-gray-900">
                          Resistance Alert - {log.patientName}
                        </div>
                        <div className="text-sm text-gray-600">
                          {log.antibiotic} {log.dosage} {log.route} - {log.alertLevel} risk
                        </div>
                        <div className="text-sm text-gray-500">
                          Duration: {new Date(log.startDate).toLocaleDateString()} to {new Date(log.endDate).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      log.alertLevel === 'high' 
                        ? 'bg-red-100 text-red-800' 
                        : log.alertLevel === 'medium'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {log.alertLevel.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))
            }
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