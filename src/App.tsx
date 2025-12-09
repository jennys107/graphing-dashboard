import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { SensorGroupBuilder } from './components/SensorGroupBuilder';
import { InteractiveGraphing } from './components/InteractiveGraphing';
import { ClientReportView } from './components/ClientReportView';

type Screen = 'dashboard' | 'sensor-groups' | 'interactive-graphing' | 'client-report';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('dashboard');
  const [selectedProject, setSelectedProject] = useState('Memorial Hospital – West Wing Roof');

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        activeScreen={activeScreen} 
        onNavigate={setActiveScreen}
      />
      <main className="flex-1 overflow-auto">
        {activeScreen === 'dashboard' && (
          <Dashboard 
            selectedProject={selectedProject}
            onProjectChange={setSelectedProject}
            onNavigate={setActiveScreen}
          />
        )}
        {activeScreen === 'sensor-groups' && (
          <SensorGroupBuilder onNavigate={setActiveScreen} />
        )}
        {activeScreen === 'interactive-graphing' && (
          <InteractiveGraphing onNavigate={setActiveScreen} />
        )}
        {activeScreen === 'client-report' && (
          <ClientReportView />
        )}
      </main>
    </div>
  );
}
