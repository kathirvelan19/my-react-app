import React from 'react';
import { useApp } from '../../contexts/AppContext';
import StatCard from '../shared/StatCard';
import { Shield, Users, Activity, Settings, Eye } from 'lucide-react';
import { auditLogs, users } from '../../data/mockData';

const AdminDashboard: React.FC = () => {
  const { auditLog } = useApp();

  React.useEffect(() => {
    auditLog('VIEW_ADMIN_DASHBOARD', 'Admin Dashboard', 'Accessed system administration dashboard');
  }, [auditLog]);

  const totalUsers = users.length;
  const todayLogs = auditLogs.length;
  const systemHealth = 98; // Mock percentage
  const securityAlerts = 2; // Mock count

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          System Administration
        </h1>
        <p className="text-gray-600">
          Monitor system health and user activity
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Users"
          value={totalUsers}
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Today's Activity"
          value={todayLogs}
          icon={Activity}
          color="green"
        />
        <StatCard
          title="System Health"
          value={`${systemHealth}%`}
          icon={Shield}
          color="green"
        />
        <StatCard
          title="Security Alerts"
          value={securityAlerts}
          icon={Eye}
          color="red"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* User Management */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            User Management
          </h3>
          <div className="space-y-4">
            {users.map((user) => (
              <div key={user.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">{user.name}</div>
                  <div className="text-sm text-gray-500">@{user.username}</div>
                  <div className="text-sm text-gray-600 capitalize">{user.role}</div>
                  {user.department && (
                    <div className="text-sm text-gray-500">{user.department}</div>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    Edit
                  </button>
                  <button className="text-red-600 hover:text-red-800 text-sm font-medium">
                    Disable
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Audit Logs */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Recent Audit Logs
          </h3>
          <div className="space-y-3">
            {auditLogs.slice(0, 8).map((log) => (
              <div key={log.id} className="border-l-4 border-blue-200 pl-4 py-2">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-medium text-gray-900 text-sm">
                      {log.userName}
                    </div>
                    <div className="text-sm text-gray-600">{log.action}</div>
                    <div className="text-sm text-gray-500">{log.details}</div>
                    <div className="text-xs text-gray-400">
                      {new Date(log.timestamp).toLocaleString()} • {log.ipAddress}
                    </div>
                  </div>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                    {log.action.split('_')[0].toLowerCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-4 text-blue-600 hover:text-blue-800 font-medium text-sm">
            View All Audit Logs →
          </button>
        </div>

        {/* System Settings */}
        <div className="xl:col-span-2 bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Settings className="w-5 h-5 mr-2" />
            System Configuration
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Security Settings</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Two-Factor Authentication</span>
                  <button className="bg-green-500 text-white px-3 py-1 rounded-full text-xs">
                    Enabled
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Session Timeout</span>
                  <span className="text-sm text-gray-500">30 minutes</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Password Policy</span>
                  <span className="text-sm text-gray-500">Strong</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Failed Login Lockout</span>
                  <span className="text-sm text-gray-500">5 attempts</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-900 mb-3">System Health</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Database Status</span>
                  <span className="text-green-600 text-sm font-medium">Healthy</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Server Response</span>
                  <span className="text-green-600 text-sm font-medium">145ms</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Storage Used</span>
                  <span className="text-yellow-600 text-sm font-medium">72%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Backup Status</span>
                  <span className="text-green-600 text-sm font-medium">Up to date</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;