import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { Search, Filter, Users, AlertCircle, Bell, TrendingDown } from 'lucide-react';
import { patients, adherenceData } from '../../data/mockData';

const PatientsList: React.FC = () => {
  const { auditLog } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showAdherence, setShowAdherence] = useState(false);

  React.useEffect(() => {
    auditLog('VIEW_PATIENTS_LIST', 'Patients Module', 'Accessed patient management list');
  }, [auditLog]);

  const handlePatientClick = (patientId: string, patientName: string) => {
    auditLog('VIEW_PATIENT_RECORD', `Patient ${patientId}`, `Accessed patient record for ${patientName}`);
  };

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.infection.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || patient.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Patient Management
        </h1>
        <p className="text-gray-600">
          Comprehensive patient records and infection tracking
        </p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
          <div className="flex items-center flex-1">
            <Search className="w-5 h-5 text-gray-400 mr-3" />
            <input
              type="text"
              placeholder="Search patients by name, ID, or infection type..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 border-0 outline-none text-lg"
            />
          </div>
          
          <div className="flex items-center space-x-3">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="all">All Patients</option>
              <option value="active">Active Cases</option>
              <option value="critical">Critical</option>
              <option value="recovered">Recovered</option>
            </select>
            <button
              onClick={() => setShowAdherence(!showAdherence)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                showAdherence 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Adherence View
            </button>
          </div>
        </div>
      </div>

      {/* Patient Adherence Dashboard */}
      {showAdherence && (
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center mb-4">
            <Bell className="w-5 h-5 text-orange-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">
              Patient Medication Adherence Monitoring
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {adherenceData.map((patient, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border-l-4 ${
                  patient.adherence >= 95 ? 'bg-green-50 border-green-500' :
                  patient.adherence >= 85 ? 'bg-yellow-50 border-yellow-500' :
                  'bg-red-50 border-red-500'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{patient.patient}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    patient.adherence >= 95 ? 'bg-green-100 text-green-800' :
                    patient.adherence >= 85 ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {patient.adherence}%
                  </span>
                </div>
                
                <div className="text-sm text-gray-600 space-y-1">
                  <div>Missed: {patient.missedDoses}/{patient.totalDoses} doses</div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        patient.adherence >= 95 ? 'bg-green-500' :
                        patient.adherence >= 85 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${patient.adherence}%` }}
                    ></div>
                  </div>
                </div>
                
                {patient.adherence < 85 && (
                  <div className="mt-2 flex items-center text-red-600 text-xs">
                    <TrendingDown className="w-3 h-3 mr-1" />
                    <span>Requires intervention</span>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {adherenceData.filter(p => p.adherence >= 95).length}
              </div>
              <div className="text-sm text-gray-600">Excellent Adherence (≥95%)</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">
                {adherenceData.filter(p => p.adherence >= 85 && p.adherence < 95).length}
              </div>
              <div className="text-sm text-gray-600">Good Adherence (85-94%)</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">
                {adherenceData.filter(p => p.adherence < 85).length}
              </div>
              <div className="text-sm text-gray-600">Poor Adherence (<85%)</div>
            </div>
          </div>
        </div>
      )}

      {/* Patient Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-6">
        {filteredPatients.map((patient) => (
          <div
            key={patient.id}
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => handlePatientClick(patient.id, patient.name)}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{patient.name}</h3>
                <p className="text-sm text-gray-600">{patient.id}</p>
                <p className="text-sm text-gray-500">
                  {patient.age} years old • {patient.gender}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                patient.status === 'critical' ? 'bg-red-100 text-red-800' :
                patient.status === 'active' ? 'bg-yellow-100 text-yellow-800' :
                'bg-green-100 text-green-800'
              }`}>
                {patient.status.toUpperCase()}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center">
                <Users className="w-4 h-4 text-gray-400 mr-2" />
                <span className="text-sm text-gray-700">{patient.ward} - {patient.room}</span>
              </div>
              
              <div className="flex items-center">
                <AlertCircle className={`w-4 h-4 mr-2 ${
                  patient.status === 'critical' ? 'text-red-500' :
                  patient.status === 'active' ? 'text-yellow-500' : 'text-green-500'
                }`} />
                <span className="text-sm text-gray-700">{patient.infection}</span>
              </div>
            </div>

            <div className="border-t pt-3">
              <div className="flex justify-between text-sm text-gray-500">
                <span>Admitted: {new Date(patient.admissionDate).toLocaleDateString()}</span>
                <span>Updated: {new Date(patient.lastUpdated).toLocaleDateString()}</span>
              </div>
            </div>

            {patient.status === 'critical' && (
              <div className="mt-3 p-2 bg-red-50 rounded text-xs text-red-800">
                🚨 Requires immediate attention
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Patient Table View */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Detailed Patient List
          </h3>
          <div className="text-sm text-gray-600">
            Showing {filteredPatients.length} of {patients.length} patients
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Patient</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Location</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Infection</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Admission</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr 
                  key={patient.id} 
                  className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                  onClick={() => handlePatientClick(patient.id, patient.name)}
                >
                  <td className="py-3 px-4">
                    <div>
                      <div className="font-medium text-gray-900">{patient.name}</div>
                      <div className="text-sm text-gray-500">
                        {patient.id} • {patient.age}y {patient.gender}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-700">
                    <div>{patient.ward}</div>
                    <div className="text-sm text-gray-500">{patient.room}</div>
                  </td>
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
                    {new Date(patient.admissionDate).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                        View
                      </button>
                      <button className="text-green-600 hover:text-green-800 text-sm font-medium">
                        Update
                      </button>
                    </div>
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

export default PatientsList;