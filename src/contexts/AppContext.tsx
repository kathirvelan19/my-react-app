import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Module } from '../types';

interface AppContextType {
  enabledModules: string[];
  toggleModule: (moduleId: string) => void;
  auditLog: (action: string, resource: string, details: string) => void;
  encryptionEnabled: boolean;
  toggleEncryption: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [enabledModules, setEnabledModules] = useState<string[]>([
    'dashboard',
    'patients',
    'antibiotics',
    'heatmaps',
    'insights',
    'portal',
    'settings'
  ]);
  
  const [encryptionEnabled, setEncryptionEnabled] = useState(true);

  const toggleModule = (moduleId: string) => {
    setEnabledModules(prev => 
      prev.includes(moduleId) 
        ? prev.filter(id => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  const auditLog = (action: string, resource: string, details: string) => {
    // In a real application, this would send to a logging service
    console.log(`AUDIT: ${new Date().toISOString()} - ${action} on ${resource}: ${details}`);
  };

  const toggleEncryption = () => {
    setEncryptionEnabled(prev => !prev);
  };

  return (
    <AppContext.Provider value={{ 
      enabledModules, 
      toggleModule, 
      auditLog, 
      encryptionEnabled, 
      toggleEncryption 
    }}>
      {children}
    </AppContext.Provider>
  );
};