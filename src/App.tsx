import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AppProvider } from './contexts/AppContext';
import LoginPage from './components/auth/LoginPage';
import Sidebar from './components/layout/Sidebar';
import DoctorDashboard from './components/dashboards/DoctorDashboard';
import NurseDashboard from './components/dashboards/NurseDashboard';
import PatientDashboard from './components/dashboards/PatientDashboard';
import AdminDashboard from './components/dashboards/AdminDashboard';
import AntibioticTracking from './components/modules/AntibioticTracking';
import HeatMaps from './components/modules/HeatMaps';
import AIInsights from './components/modules/AIInsights';
import Settings from './components/modules/Settings';
import PatientsList from './components/modules/PatientsList';
import LabResults from './components/modules/LabResults';

const AppContent: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [activeModule, setActiveModule] = useState('dashboard');

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  const renderContent = () => {
    switch (activeModule) {
      case 'dashboard':
        if (user?.role === 'doctor') return <DoctorDashboard />;
        if (user?.role === 'nurse') return <NurseDashboard />;
        if (user?.role === 'patient') return <PatientDashboard />;
        if (user?.role === 'admin') return <AdminDashboard />;
        return <DoctorDashboard />;
      
      case 'patients':
        return <PatientsList />;
      
      case 'labs':
        return <LabResults />;
      
      case 'antibiotics':
        return <AntibioticTracking />;
      
      case 'heatmaps':
        return <HeatMaps />;
      
      case 'insights':
        return <AIInsights />;
      
      case 'portal':
        return <PatientDashboard />;
      
      case 'settings':
        return <Settings />;
      
      default:
        return <DoctorDashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeModule={activeModule} setActiveModule={setActiveModule} />
      <main className="flex-1 overflow-auto">
        {renderContent()}
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}

export default App;