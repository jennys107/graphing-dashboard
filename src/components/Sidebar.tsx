import { useState } from 'react';
import { 
  LayoutDashboard, 
  Map, 
  BarChart3, 
  FileText, 
  History, 
  AlertCircle,
  ChevronDown,
  Activity
} from 'lucide-react';

type Screen = 'dashboard' | 'sensor-groups' | 'interactive-graphing' | 'client-report';

interface SidebarProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export function Sidebar({ activeScreen, onNavigate }: SidebarProps) {
  const [sensorsExpanded, setSensorsExpanded] = useState(true);

  return (
    <aside className="w-[200px] bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0569B3] to-[#0891e8] flex items-center justify-center">
            <span className="text-white">AQ</span>
          </div>
          <span className="text-gray-900">Aquaguard</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="mb-6">
          <p className="text-xs text-gray-500 mb-3 px-2">QUICK ACTIONS</p>
          
          <button
            onClick={() => onNavigate('dashboard')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition-all ${
              activeScreen === 'dashboard'
                ? 'bg-gradient-to-r from-[#0569B3]/10 to-transparent text-[#0569B3]'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
              activeScreen === 'dashboard'
                ? 'bg-gradient-to-br from-purple-400 to-pink-500'
                : 'bg-gradient-to-br from-purple-300 to-pink-400'
            }`}>
              <LayoutDashboard className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm">Dashboard</span>
          </button>

          <button
            onClick={() => onNavigate('dashboard')}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 text-gray-700 hover:bg-gray-50 transition-all"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-pink-400 to-red-500 flex items-center justify-center">
              <Map className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm">Roof Map</span>
          </button>

          <div className="mb-1">
            <button
              onClick={() => setSensorsExpanded(!sensorsExpanded)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                activeScreen === 'sensor-groups' || activeScreen === 'interactive-graphing'
                  ? 'bg-gradient-to-r from-[#0569B3]/10 to-transparent text-[#0569B3]'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                activeScreen === 'sensor-groups' || activeScreen === 'interactive-graphing'
                  ? 'bg-gradient-to-br from-blue-400 to-purple-500'
                  : 'bg-gradient-to-br from-blue-300 to-purple-400'
              }`}>
                <Activity className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm flex-1 text-left">Sensors</span>
              <ChevronDown 
                className={`w-4 h-4 transition-transform ${sensorsExpanded ? 'rotate-180' : ''}`} 
              />
            </button>
            
            {sensorsExpanded && (
              <div className="ml-12 mt-1 space-y-1">
                <button
                  onClick={() => onNavigate('sensor-groups')}
                  className={`w-full text-left px-3 py-1.5 rounded text-sm transition-all ${
                    activeScreen === 'sensor-groups'
                      ? 'text-[#0569B3]'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Sensor Groups
                </button>
                <button
                  onClick={() => onNavigate('interactive-graphing')}
                  className={`w-full text-left px-3 py-1.5 rounded text-sm transition-all ${
                    activeScreen === 'interactive-graphing'
                      ? 'text-[#0569B3]'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Interactive Graphing
                </button>
              </div>
            )}
          </div>

          <button
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 text-gray-700 hover:bg-gray-50 transition-all"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
              <BarChart3 className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm">Analysis</span>
          </button>

          <button
            onClick={() => onNavigate('client-report')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition-all ${
              activeScreen === 'client-report'
                ? 'bg-gradient-to-r from-[#0569B3]/10 to-transparent text-[#0569B3]'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
              activeScreen === 'client-report'
                ? 'bg-gradient-to-br from-green-400 to-emerald-500'
                : 'bg-gradient-to-br from-green-300 to-emerald-400'
            }`}>
              <FileText className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm">Reports</span>
          </button>

          <button
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 text-gray-700 hover:bg-gray-50 transition-all"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center">
              <History className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm">History</span>
          </button>

          <button
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-50 transition-all"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
              <AlertCircle className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm">Alerts</span>
          </button>
        </div>
      </nav>
    </aside>
  );
}
