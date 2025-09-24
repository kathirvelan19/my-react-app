import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { 
  Shield, 
  Users, 
  Settings as SettingsIcon, 
  Eye,
  Lock,
  Unlock,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';
import { auditLogs } from '../../data/mockData';

const Settings: React.FC = () => {
  const { user } = useAuth();
  const { enabledModules, toggleModule, auditLog, encryptionEnabled, toggleEncryption } = useApp();
  
  const [consentStatus, setConsentStatus] = React.useState(true);

  React.useEffect(() => {
    auditLog('VIEW_SETTINGS', 'Settings Module', 'Accessed system settings');
  }, [auditLog]);

  const allModules = [
    { id: 'dashboard', name: 'Dashboard', description: 'Main overview and statistics' },
    { id: 'patients', name: 'Patient Management', description: 'Patient records and information' },
    { id: 'labs', name: 'Laboratory Results', description: 'Lab tests and reports' },
    { id: 'antibiotics', name: 'Antibiotic Tracking', description: 'Medication monitoring and alerts' },
    { id: 'heatmaps', name: 'Outbreak Heatmaps', description: 'Visual infection mapping' },
    { id: 'insights', name: 'AI Insights', description: 'Machine learning recommendations' },
    { id: 'portal', name: 'Patient Portal', description: 'Patient self-service features' },
  ];

  const handleModuleToggle = (moduleId: string) => {
    toggleModule(moduleId);
    auditLog('TOGGLE_MODULE', `Module ${moduleId}`, `${enabledModules.includes(moduleId) ? 'Disabled' : 'Enabled'} module ${moduleId}`);
  };

  const handleConsentToggle = () => {
    const newStatus = !consentStatus;
    setConsentStatus(newStatus);
    auditLog('CONSENT_MANAGEMENT', 'Patient Consent', `Patient consent ${newStatus ? 'granted' : 'revoked'}`);
  };

  const handleEncryptionToggle = () => {
    toggleEncryption();
    auditLog('ENCRYPTION_TOGGLE', 'Security Settings', `Data encryption ${!encryptionEnabled ? 'enabled' : 'disabled'}`);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          System Settings
        </h1>
        <p className="text-gray-600">
          Configure modules, security, and system preferences
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Module Management */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center mb-4">
            <SettingsIcon className="w-5 h-5 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Module Management</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Enable or disable system modules based on your role and requirements
          </p>
          
          <div className="space-y-3">
            {allModules.map((module) => {
              const isEnabled = enabledModules.includes(module.id);
              return (
                <div key={module.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{module.name}</h4>
                    <p className="text-sm text-gray-600">{module.description}</p>
                  </div>
                  <button
                    onClick={() => handleModuleToggle(module.id)}
                    className="ml-4"
                  >
                    {isEnabled ? (
                      <ToggleRight className="w-8 h-8 text-blue-600" />
                    ) : (
                      <ToggleLeft className="w-8 h-8 text-gray-400" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center mb-4">
            <Shield className="w-5 h-5 text-green-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">HIPAA-Compliant Security</h3>
          </div>
          
          <div className="space-y-4">
            {/* Encryption Toggle */}
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center">
                {encryptionEnabled ? (
                  <Lock className="w-5 h-5 text-green-600 mr-3" />
                ) : (
                  <Unlock className="w-5 h-5 text-red-600 mr-3" />
                )}
                <div>
                  <h4 className="font-medium text-gray-900">Data Encryption</h4>
                  <p className="text-sm text-gray-600">
                    {encryptionEnabled ? 'All data is encrypted' : 'Encryption disabled'}
                  </p>
                </div>
              </div>
              <button
                onClick={handleEncryptionToggle}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  encryptionEnabled 
                    ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                    : 'bg-red-100 text-red-800 hover:bg-red-200'
                }`}
              >
                {encryptionEnabled ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Consent Management */}
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center">
                <Users className="w-5 h-5 text-blue-600 mr-3" />
                <div>
                  <h4 className="font-medium text-gray-900">Patient Consent</h4>
                  <p className="text-sm text-gray-600">
                    Data sharing and treatment consent
                  </p>
                </div>
              </div>
              <button
                onClick={handleConsentToggle}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  consentStatus
                    ? 'bg-green-100 text-green-800 hover:bg-green-200'
                    : 'bg-red-100 text-red-800 hover:bg-red-200'
                }`}
              >
                {consentStatus ? 'Granted' : 'Revoked'}
              </button>
            </div>

            {/* Session Settings */}
            <div className="p-3 border rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Session Security</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Auto-logout timeout:</span>
                  <span className="font-medium">30 minutes</span>
                </div>
                <div className="flex justify-between">
                  <span>Failed login attempts:</span>
                  <span className="font-medium">Max 5</span>
                </div>
                <div className="flex justify-between">
                  <span>Two-factor authentication:</span>
                  <span className="font-medium text-green-600">Enabled</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* User Profile */}
        {user && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center mb-4">
              <Users className="w-5 h-5 text-purple-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">User Profile</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={user.name}
                  readOnly
                  className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Username
                </label>
                <input
                  type="text"
                  value={user.username}
                  readOnly
                  className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Role
                </label>
                <input
                  type="text"
                  value={user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                  readOnly
                  className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50"
                />
              </div>
              
              {user.department && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Department
                  </label>
                  <input
                    type="text"
                    value={user.department}
                    readOnly
                    className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50"
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Audit Log Viewer */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Eye className="w-5 h-5 text-orange-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
            </div>
            <button
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              onClick={() => auditLog('VIEW_FULL_AUDIT', 'Audit Logs', 'Accessed complete audit log')}
            >
              View All →
            </button>
          </div>
          
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {auditLogs.slice(0, 6).map((log) => (
              <div key={log.id} className="p-3 bg-gray-50 rounded border-l-4 border-gray-300">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-medium text-gray-900 text-sm">
                      {log.action.replace(/_/g, ' ').toLowerCase()}
                    </div>
                    <div className="text-sm text-gray-600">{log.details}</div>
                    <div className="text-xs text-gray-500">
                      {new Date(log.timestamp).toLocaleString()}
                    </div>
                  </div>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                    {log.userName.split(' ')[0]}
                  </span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-4 p-3 bg-blue-50 rounded text-sm text-blue-800">
            🔒 All activities are logged and monitored for HIPAA compliance
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;