import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { 
  LayoutDashboard, 
  Users, 
  Pill, 
  MapPin, 
  Brain, 
  UserCircle, 
  Settings,
  LogOut,
  TestTube
} from 'lucide-react';

interface SidebarProps {
  activeModule: string;
  setActiveModule: (module: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeModule, setActiveModule }) => {
  const { user, logout } = useAuth();
  const { enabledModules } = useApp();

  const modules = [
    { 
      id: 'dashboard', 
      name: 'Dashboard', 
      icon: LayoutDashboard, 
      roles: ['doctor', 'nurse', 'admin'] 
    },
    { 
      id: 'patients', 
      name: 'Patients', 
      icon: Users, 
      roles: ['doctor', 'nurse'] 
    },
    { 
      id: 'labs', 
      name: 'Lab Results', 
      icon: TestTube, 
      roles: ['doctor', 'nurse'] 
    },
    { 
      id: 'antibiotics', 
      name: 'Antibiotics', 
      icon: Pill, 
      roles: ['doctor', 'nurse'] 
    },
    { 
      id: 'heatmaps', 
      name: 'Heatmaps', 
      icon: MapPin, 
      roles: ['doctor', 'admin'] 
    },
    { 
      id: 'insights', 
      name: 'AI Insights', 
      icon: Brain, 
      roles: ['doctor', 'admin'] 
    },
    { 
      id: 'portal', 
      name: 'Patient Portal', 
      icon: UserCircle, 
      roles: ['patient'] 
    },
    { 
      id: 'settings', 
      name: 'Settings', 
      icon: Settings, 
      roles: ['doctor', 'nurse', 'patient', 'admin'] 
    }
  ];

  const availableModules = modules.filter(module => 
    module.roles.includes(user?.role || '') && 
    enabledModules.includes(module.id)
  );

  return (
    <div className="bg-white shadow-lg h-screen w-64 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-900">AMS Dashboard</h2>
        <div className="mt-3">
          <p className="text-sm font-medium text-gray-900">{user?.name}</p>
          <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
          {user?.department && (
            <p className="text-xs text-gray-500">{user.department}</p>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {availableModules.map((module) => {
            const Icon = module.icon;
            const isActive = activeModule === module.id;
            
            return (
              <button
                key={module.id}
                onClick={() => setActiveModule(module.id)}
                className={`w-full flex items-center px-4 py-3 rounded-lg text-left transition-colors duration-200 ${
                  isActive 
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-blue-600' : 'text-gray-500'}`} />
                <span className="font-medium">{module.name}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={logout}
          className="w-full flex items-center px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200"
        >
          <LogOut className="w-5 h-5 mr-3 text-gray-500" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;