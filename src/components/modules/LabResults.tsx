import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { TestTube, Clock, CheckCircle, AlertCircle, Search } from 'lucide-react';
import { labResults } from '../../data/mockData';

const LabResults: React.FC = () => {
  const { auditLog } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [urgencyFilter, setUrgencyFilter] = useState<string>('all');

  React.useEffect(() => {
    auditLog('VIEW_LAB_RESULTS', 'Lab Results Module', 'Accessed laboratory results dashboard');
  }, [auditLog]);

  const handleResultClick = (resultId: string, patientName: string) => {
    auditLog('VIEW_LAB_RESULT', `Lab Result ${resultId}`, `Viewed lab result for ${patientName}`);
  };

  const filteredResults = labResults.filter(result => {
    const matchesSearch = result.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         result.testType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         result.result.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || result.status === statusFilter;
    const matchesUrgency = urgencyFilter === 'all' || result.urgency === urgencyFilter;
    
    return matchesSearch && matchesStatus && matchesUrgency;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'positive':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      case 'negative':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      default:
        return <TestTube className="w-5 h-5 text-gray-600" />;
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'urgent':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'routine':
        return 'text-green-600 bg-green-50 border-green-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Laboratory Results
        </h1>
        <p className="text-gray-600">
          Monitor and review laboratory test results and reports
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
          <div className="flex items-center flex-1">
            <Search className="w-5 h-5 text-gray-400 mr-3" />
            <input
              type="text"
              placeholder="Search by patient name, test type, or result..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 border-0 outline-none text-lg"
            />
          </div>
          
          <div className="flex items-center space-x-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="all">All Results</option>
              <option value="positive">Positive</option>
              <option value="negative">Negative</option>
              <option value="pending">Pending</option>
            </select>
            
            <select
              value={urgencyFilter}
              onChange={(e) => setUrgencyFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="all">All Urgency</option>
              <option value="critical">Critical</option>
              <option value="urgent">Urgent</option>
              <option value="routine">Routine</option>
            </select>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center">
            <TestTube className="w-8 h-8 text-blue-600 mr-3" />
            <div>
              <div className="text-2xl font-bold text-gray-900">{labResults.length}</div>
              <div className="text-sm text-gray-600">Total Results</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-red-200">
          <div className="flex items-center">
            <AlertCircle className="w-8 h-8 text-red-600 mr-3" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {labResults.filter(r => r.status === 'positive').length}
              </div>
              <div className="text-sm text-gray-600">Positive Results</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-yellow-200">
          <div className="flex items-center">
            <Clock className="w-8 h-8 text-yellow-600 mr-3" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {labResults.filter(r => r.status === 'pending').length}
              </div>
              <div className="text-sm text-gray-600">Pending Results</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-green-200">
          <div className="flex items-center">
            <CheckCircle className="w-8 h-8 text-green-600 mr-3" />
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {labResults.filter(r => r.status === 'negative').length}
              </div>
              <div className="text-sm text-gray-600">Negative Results</div>
            </div>
          </div>
        </div>
      </div>

      {/* Results Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {filteredResults.map((result) => (
          <div
            key={result.id}
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => handleResultClick(result.id, result.patientName)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start">
                {getStatusIcon(result.status)}
                <div className="ml-3">
                  <h3 className="text-lg font-semibold text-gray-900">{result.testType}</h3>
                  <p className="text-gray-600">{result.patientName}</p>
                  <p className="text-sm text-gray-500">{result.patientId}</p>
                </div>
              </div>
              
              <div className="text-right">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  result.status === 'positive' ? 'bg-red-100 text-red-800' :
                  result.status === 'negative' ? 'bg-green-100 text-green-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {result.status.toUpperCase()}
                </span>
              </div>
            </div>

            <div className={`p-3 rounded-lg border ${getUrgencyColor(result.urgency)} mb-4`}>
              <div className="flex items-center justify-between">
                <span className="font-medium">Result: {result.result}</span>
                <span className="text-xs font-medium uppercase">{result.urgency}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div>
                <span className="font-medium">Collected:</span>
                <div>{new Date(result.dateCollected).toLocaleDateString()}</div>
              </div>
              <div>
                <span className="font-medium">Reported:</span>
                <div>
                  {result.dateReported 
                    ? new Date(result.dateReported).toLocaleDateString()
                    : 'Pending'
                  }
                </div>
              </div>
            </div>

            {result.urgency === 'critical' && (
              <div className="mt-3 p-2 bg-red-50 rounded text-xs text-red-800 border border-red-200">
                🚨 Critical result - Immediate attention required
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Detailed Table View */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Detailed Results Table
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Patient</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Test Type</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Result</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Urgency</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredResults.map((result) => (
                <tr 
                  key={result.id} 
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="py-3 px-4">
                    <div className="font-medium text-gray-900">{result.patientName}</div>
                    <div className="text-sm text-gray-500">{result.patientId}</div>
                  </td>
                  <td className="py-3 px-4 text-gray-700">{result.testType}</td>
                  <td className="py-3 px-4">
                    <span className={`font-medium ${
                      result.result.toLowerCase().includes('positive') ? 'text-red-600' :
                      result.result.toLowerCase().includes('negative') ? 'text-green-600' :
                      'text-gray-700'
                    }`}>
                      {result.result}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center w-fit ${
                      result.status === 'positive' ? 'bg-red-100 text-red-800' :
                      result.status === 'negative' ? 'bg-green-100 text-green-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {getStatusIcon(result.status)}
                      <span className="ml-1">{result.status}</span>
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      result.urgency === 'critical' ? 'bg-red-100 text-red-800' :
                      result.urgency === 'urgent' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {result.urgency}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-700 text-sm">
                    {new Date(result.dateCollected).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    <button 
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleResultClick(result.id, result.patientName);
                      }}
                    >
                      View Details
                    </button>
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

export default LabResults;