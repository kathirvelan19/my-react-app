import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Shield, Lock, User, AlertCircle } from 'lucide-react';

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (login(username, password)) {
      setError('');
    } else {
      setError('Invalid credentials. Try: password123');
    }
  };

  const quickLogin = (role: string) => {
    const userMap: Record<string, string> = {
      'doctor': 'dr.patel',
      'nurse': 'nurse.sharma', 
      'patient': 'patient.singh',
      'admin': 'admin.kumar'
    };
    
    const username = userMap[role];
    if (username && login(username, 'password123')) {
      setError('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Antimicrobial Stewardship
          </h1>
          <p className="text-gray-600">Healthcare Management System</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your username"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center text-red-600 text-sm">
                <AlertCircle className="w-4 h-4 mr-2" />
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
            >
              Sign In
            </button>
          </form>
        </div>

        {/* Quick Login Options */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
            Quick Demo Access
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { role: 'doctor', label: 'Doctor', color: 'blue' },
              { role: 'nurse', label: 'Nurse', color: 'green' },
              { role: 'patient', label: 'Patient', color: 'purple' },
              { role: 'admin', label: 'Admin', color: 'gray' }
            ].map(({ role, label, color }) => (
              <button
                key={role}
                onClick={() => quickLogin(role)}
                className={`p-3 rounded-lg text-sm font-medium transition-colors duration-200 
                  ${color === 'blue' ? 'bg-blue-50 text-blue-700 hover:bg-blue-100' : ''}
                  ${color === 'green' ? 'bg-green-50 text-green-700 hover:bg-green-100' : ''}
                  ${color === 'purple' ? 'bg-purple-50 text-purple-700 hover:bg-purple-100' : ''}
                  ${color === 'gray' ? 'bg-gray-50 text-gray-700 hover:bg-gray-100' : ''}
                `}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 text-center mt-3">
            All demo accounts use password: password123
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;