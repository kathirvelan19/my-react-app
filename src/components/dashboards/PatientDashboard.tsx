import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { 
  FileText, 
  MessageCircle, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Send,
  Bell,
  Calendar,
  Pill as PillIcon
} from 'lucide-react';
import { patientMessages, patientReminders } from '../../data/mockData';

const PatientDashboard: React.FC = () => {
  const { auditLog } = useApp();
  const [newMessage, setNewMessage] = useState('');
  const [reminderFilter, setReminderFilter] = useState<string>('all');

  React.useEffect(() => {
    auditLog('VIEW_PATIENT_PORTAL', 'Patient Dashboard', 'Accessed patient portal');
  }, [auditLog]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      auditLog('SEND_MESSAGE', 'Doctor Communication', `Sent message: ${newMessage.substring(0, 50)}...`);
      setNewMessage('');
    }
  };

  const handleReminderAction = (reminderId: string, action: string) => {
    auditLog('REMINDER_ACTION', `Reminder ${reminderId}`, `Patient ${action} reminder`);
  };

  const filteredReminders = patientReminders.filter(reminder => {
    if (reminderFilter === 'all') return true;
    if (reminderFilter === 'pending') return reminder.status === 'pending';
    if (reminderFilter === 'completed') return reminder.status === 'completed';
    return reminder.type === reminderFilter;
  });

  const infectionHistory = [
    {
      id: '1',
      infection: 'COVID-19',
      date: 'December 2024',
      treatment: 'Remdesivir',
      status: 'Fully Recovered',
      duration: '10 days'
    },
    {
      id: '2',
      infection: 'UTI (E.coli)',
      date: 'September 2024',
      treatment: 'Ciprofloxacin',
      status: 'Fully Recovered',
      duration: '7 days'
    }
  ];

  const labResults = [
    {
      id: '1',
      test: 'Blood Culture',
      result: 'Negative',
      date: '2025-01-14',
      status: 'Normal'
    },
    {
      id: '2',
      test: 'Urine Analysis',
      result: 'No infection detected',
      date: '2025-01-10',
      status: 'Normal'
    }
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          My Health Portal
        </h1>
        <p className="text-gray-600">
          Welcome back, Rajesh Singh
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Patient Reminders & Adherence */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Bell className="w-5 h-5 text-orange-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">My Reminders & Follow-ups</h3>
            </div>
            <div className="flex items-center space-x-2">
              <select
                value={reminderFilter}
                onChange={(e) => setReminderFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="all">All Reminders</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
                <option value="medication">Medications</option>
                <option value="lab_visit">Lab Visits</option>
                <option value="checkup">Check-ups</option>
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredReminders.map((reminder) => (
              <div
                key={reminder.id}
                className={`p-4 rounded-lg border-l-4 ${
                  reminder.priority === 'high' 
                    ? 'bg-red-50 border-red-500' 
                    : reminder.priority === 'medium'
                    ? 'bg-yellow-50 border-yellow-500'
                    : 'bg-blue-50 border-blue-500'
                } ${reminder.status === 'completed' ? 'opacity-60' : ''}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center">
                    {reminder.type === 'medication' ? (
                      <PillIcon className="w-5 h-5 text-blue-600 mr-2" />
                    ) : reminder.type === 'lab_visit' ? (
                      <FileText className="w-5 h-5 text-green-600 mr-2" />
                    ) : (
                      <Calendar className="w-5 h-5 text-purple-600 mr-2" />
                    )}
                    <div>
                      <h4 className="font-medium text-gray-900">{reminder.title}</h4>
                      <p className="text-sm text-gray-600">{reminder.message}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      reminder.status === 'completed' 
                        ? 'bg-green-100 text-green-800' 
                        : reminder.priority === 'high'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {reminder.status === 'completed' ? 'COMPLETED' : reminder.priority.toUpperCase()}
                    </span>
                  </div>
                </div>
                
                <div className="text-xs text-gray-500 mb-3">
                  Due: {new Date(reminder.dueTime).toLocaleString()}
                </div>
                
                {reminder.status === 'pending' && (
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleReminderAction(reminder.id, 'completed')}
                      className="bg-green-600 text-white px-3 py-1 rounded text-xs hover:bg-green-700 transition-colors"
                    >
                      Mark Complete
                    </button>
                    <button
                      onClick={() => handleReminderAction(reminder.id, 'snoozed')}
                      className="bg-gray-600 text-white px-3 py-1 rounded text-xs hover:bg-gray-700 transition-colors"
                    >
                      Snooze 1hr
                    </button>
                  </div>
                )}
                
                {reminder.status === 'completed' && (
                  <div className="flex items-center text-green-600 text-sm">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    <span>Completed</span>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          {/* Adherence Summary */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <h4 className="font-medium text-gray-900 mb-3">My Medication Adherence</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">95%</div>
                <div className="text-sm text-gray-600">Overall Adherence</div>
              </div>
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">2</div>
                <div className="text-sm text-gray-600">Missed Doses (Last 30 days)</div>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">38</div>
                <div className="text-sm text-gray-600">Total Doses Taken</div>
              </div>
            </div>
          </div>
        </div>

        {/* Infection History */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center mb-4">
            <FileText className="w-5 h-5 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">My Infection History</h3>
          </div>
          <div className="space-y-4">
            {infectionHistory.map((record) => (
              <div key={record.id} className="border-l-4 border-blue-200 pl-4 py-3 bg-blue-50 rounded-r-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">{record.infection}</h4>
                    <p className="text-sm text-gray-600">{record.date}</p>
                    <p className="text-sm text-gray-600">Treatment: {record.treatment}</p>
                    <p className="text-sm text-gray-600">Duration: {record.duration}</p>
                  </div>
                  <div className="flex items-center text-green-600">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    <span className="text-sm font-medium">{record.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lab Results */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center mb-4">
            <FileText className="w-5 h-5 text-green-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Recent Lab Results</h3>
          </div>
          <div className="space-y-4">
            {labResults.map((result) => (
              <div key={result.id} className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">{result.test}</h4>
                    <p className="text-sm text-gray-600">{result.result}</p>
                    <p className="text-xs text-gray-500">{new Date(result.date).toLocaleDateString()}</p>
                  </div>
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                    {result.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Secure Messaging */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center mb-4">
            <MessageCircle className="w-5 h-5 text-purple-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Secure Chat with Dr. Patel</h3>
          </div>
          
          {/* Messages */}
          <div className="h-64 overflow-y-auto border border-gray-200 rounded-lg p-4 mb-4 space-y-3">
            {patientMessages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.from === 'patient' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    message.from === 'patient'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <p className="text-sm">{message.message}</p>
                  <p className={`text-xs mt-1 ${
                    message.from === 'patient' ? 'text-blue-100' : 'text-gray-500'
                  }`}>
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message to Dr. Patel..."
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
              className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          
          <div className="mt-2 text-xs text-gray-500">
            🔒 This conversation is encrypted and HIPAA compliant
          </div>
        </div>

        {/* Current Status */}
        <div className="lg:col-span-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
          <div className="flex items-center mb-4">
            <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
            <h3 className="text-lg font-semibold text-gray-900">Current Health Status</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">Healthy</div>
              <div className="text-sm text-gray-600">Overall Status</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">0</div>
              <div className="text-sm text-gray-600">Active Infections</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">0</div>
              <div className="text-sm text-gray-600">Current Medications</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;