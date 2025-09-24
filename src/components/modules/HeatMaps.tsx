import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { Map, Users, AlertTriangle } from 'lucide-react';
import { wardData } from '../../data/mockData';

const HeatMaps: React.FC = () => {
  const { auditLog } = useApp();
  const [selectedView, setSelectedView] = useState<'wards' | 'departments'>('wards');

  React.useEffect(() => {
    auditLog('VIEW_HEATMAPS', 'Heatmap Module', 'Accessed outbreak heatmap visualization');
  }, [auditLog]);

  const handleWardClick = (ward: typeof wardData[0]) => {
    auditLog('VIEW_WARD_DETAILS', `Ward ${ward.name}`, `Accessed details for ${ward.name} - ${ward.infectionCount} cases`);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Outbreak Heatmaps
        </h1>
        <p className="text-gray-600">
          Real-time visualization of infection clusters and outbreak risks
        </p>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Map className="w-5 h-5 text-gray-500" />
            <div className="flex space-x-2">
              <button
                onClick={() => setSelectedView('wards')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedView === 'wards'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Ward View
              </button>
              <button
                onClick={() => setSelectedView('departments')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedView === 'departments'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Department View
              </button>
            </div>
          </div>
          
          {/* Legend */}
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
              <span>Safe (0-2 cases)</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-yellow-500 rounded mr-2"></div>
              <span>Medium Risk (3-5 cases)</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
              <span>High Risk (6+ cases)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Hospital Map */}
        <div className="xl:col-span-2 bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Hospital Floor Plan - {selectedView === 'wards' ? 'Ward View' : 'Department View'}
          </h3>
          
          {/* Interactive Map */}
          <div className="relative bg-gray-100 rounded-lg p-8" style={{ height: '500px' }}>
            <svg width="100%" height="100%" viewBox="0 0 400 400" className="absolute inset-0">
              {wardData.map((ward) => {
                const riskColor = ward.riskLevel === 'safe' ? '#10b981' :
                                 ward.riskLevel === 'medium' ? '#f59e0b' : '#ef4444';
                
                return (
                  <g key={ward.id}>
                    {/* Ward Rectangle */}
                    <rect
                      x={ward.coordinates.x}
                      y={ward.coordinates.y}
                      width="80"
                      height="60"
                      fill={riskColor}
                      stroke="#374151"
                      strokeWidth="2"
                      className="cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => handleWardClick(ward)}
                    />
                    
                    {/* Ward Label */}
                    <text
                      x={ward.coordinates.x + 40}
                      y={ward.coordinates.y + 25}
                      textAnchor="middle"
                      className="fill-white font-medium text-sm"
                    >
                      {ward.name}
                    </text>
                    <text
                      x={ward.coordinates.x + 40}
                      y={ward.coordinates.y + 40}
                      textAnchor="middle"
                      className="fill-white text-xs"
                    >
                      Floor {ward.floor}
                    </text>
                    <text
                      x={ward.coordinates.x + 40}
                      y={ward.coordinates.y + 52}
                      textAnchor="middle"
                      className="fill-white text-xs font-bold"
                    >
                      {ward.infectionCount} cases
                    </text>
                    
                    {/* Alert icon for high risk */}
                    {ward.riskLevel === 'high' && (
                      <g>
                        <circle
                          cx={ward.coordinates.x + 70}
                          cy={ward.coordinates.y + 10}
                          r="8"
                          fill="#fef2f2"
                          stroke="#dc2626"
                          strokeWidth="2"
                        />
                        <text
                          x={ward.coordinates.x + 70}
                          y={ward.coordinates.y + 14}
                          textAnchor="middle"
                          className="fill-red-600 text-xs font-bold"
                        >
                          !
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
            
            {/* Tooltips would appear here in a real implementation */}
          </div>
        </div>

        {/* Ward Details */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Ward Details & Status
          </h3>
          
          <div className="space-y-4">
            {wardData.map((ward) => (
              <div
                key={ward.id}
                className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => handleWardClick(ward)}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{ward.name}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    ward.riskLevel === 'safe' ? 'bg-green-100 text-green-800' :
                    ward.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {ward.riskLevel.toUpperCase()}
                  </span>
                </div>
                
                <div className="text-sm text-gray-600 space-y-1">
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2" />
                    Occupancy: {ward.occupied}/{ward.capacity} beds
                  </div>
                  <div className="flex items-center">
                    <AlertTriangle className={`w-4 h-4 mr-2 ${
                      ward.infectionCount > 5 ? 'text-red-500' :
                      ward.infectionCount > 2 ? 'text-yellow-500' : 'text-green-500'
                    }`} />
                    {ward.infectionCount} active infections
                  </div>
                  <div className="text-xs text-gray-500">
                    Floor {ward.floor} • Last updated: 2 hours ago
                  </div>
                </div>
                
                {ward.riskLevel === 'high' && (
                  <div className="mt-2 p-2 bg-red-50 rounded text-xs text-red-800">
                    ⚠ Enhanced isolation protocols recommended
                  </div>
                )}
              </div>
            ))}
          </div>
          
          {/* Quick Stats */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <h4 className="font-medium text-gray-900 mb-3">Summary</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">
                  {wardData.filter(w => w.riskLevel === 'high').length}
                </div>
                <div className="text-xs text-gray-500">High Risk Wards</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {wardData.reduce((sum, w) => sum + w.infectionCount, 0)}
                </div>
                <div className="text-xs text-gray-500">Total Cases</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeatMaps;