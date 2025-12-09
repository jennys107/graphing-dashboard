import { useState } from 'react';
import { 
  Square, 
  Lasso, 
  MousePointer2, 
  Hand, 
  ZoomIn, 
  Maximize, 
  Save,
  ArrowRight,
  ChevronLeft,
  X,
  Edit2
} from 'lucide-react';
import { GlassCard } from './GlassCard';

interface Sensor {
  id: string;
  x: number;
  y: number;
  status: 'normal' | 'watch' | 'alert';
  selected: boolean;
}

interface SensorGroupBuilderProps {
  onNavigate: (screen: 'interactive-graphing') => void;
}

export function SensorGroupBuilder({ onNavigate }: SensorGroupBuilderProps) {
  const [tool, setTool] = useState<'rectangle' | 'lasso' | 'click' | 'pan'>('rectangle');
  const [sensors, setSensors] = useState<Sensor[]>([
    { id: 'HS-803', x: 15, y: 15, status: 'watch', selected: true },
    { id: 'HS-806', x: 25, y: 20, status: 'normal', selected: true },
    { id: 'HS-809', x: 40, y: 12, status: 'normal', selected: true },
    { id: 'HS-811', x: 60, y: 25, status: 'alert', selected: true },
    { id: 'HS-815', x: 20, y: 40, status: 'normal', selected: false },
    { id: 'HS-821', x: 35, y: 50, status: 'normal', selected: false },
    { id: 'HS-828', x: 55, y: 60, status: 'watch', selected: false },
    { id: 'HS-834', x: 70, y: 45, status: 'normal', selected: false },
    { id: 'HS-840', x: 80, y: 55, status: 'normal', selected: false },
    { id: 'HS-847', x: 45, y: 75, status: 'normal', selected: false },
    { id: 'HS-853', x: 25, y: 70, status: 'normal', selected: false },
    { id: 'HS-861', x: 65, y: 80, status: 'normal', selected: false },
  ]);

  const [groupName, setGroupName] = useState('');

  const savedGroups = [
    { name: 'West Wing Perimeter', sensorCount: 8, color: 'purple' },
    { name: 'High Risk Zone', sensorCount: 5, color: 'pink' },
    { name: 'North Section', sensorCount: 6, color: 'green' },
  ];

  const toggleSensor = (id: string) => {
    setSensors(sensors.map(s => 
      s.id === id ? { ...s, selected: !s.selected } : s
    ));
  };

  const clearSelection = () => {
    setSensors(sensors.map(s => ({ ...s, selected: false })));
  };

  const selectedSensors = sensors.filter(s => s.selected);

  return (
    <div className="h-full bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
              <ChevronLeft className="w-4 h-4" />
              <span className="text-sm">Dashboard</span>
            </button>
            <div className="w-px h-6 bg-gray-300"></div>
            <div>
              <h1 className="text-gray-900">Sensor Groups</h1>
              <p className="text-sm text-gray-500">Create and manage sensor groups for analysis</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm flex items-center gap-2">
              <Save className="w-4 h-4" />
              Save View
            </button>
            <button 
              onClick={() => selectedSensors.length > 0 && onNavigate('interactive-graphing')}
              className={`px-5 py-2 rounded-lg transition-colors text-sm flex items-center gap-2 ${
                selectedSensors.length > 0
                  ? 'bg-[#0569B3] text-white hover:bg-[#044d8f]'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
              disabled={selectedSensors.length === 0}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Analyze Selected
            </button>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100%-112px)]">
        {/* Main Map Area */}
        <div className="flex-1 p-6">
          <GlassCard className="h-full flex flex-col">
            {/* Toolbar */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setTool('rectangle')}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                      tool === 'rectangle'
                        ? 'bg-[#0569B3] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Square className="w-4 h-4" />
                    <span className="text-sm">Rectangle</span>
                  </button>
                  <button
                    onClick={() => setTool('lasso')}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                      tool === 'lasso'
                        ? 'bg-[#0569B3] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Lasso className="w-4 h-4" />
                    <span className="text-sm">Lasso</span>
                  </button>
                  <button
                    onClick={() => setTool('click')}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                      tool === 'click'
                        ? 'bg-[#0569B3] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <MousePointer2 className="w-4 h-4" />
                    <span className="text-sm">Click</span>
                  </button>
                  <button
                    onClick={() => setTool('pan')}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                      tool === 'pan'
                        ? 'bg-[#0569B3] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Hand className="w-4 h-4" />
                    <span className="text-sm">Pan</span>
                  </button>

                  <div className="w-px h-6 bg-gray-300 mx-2"></div>

                  <button className="p-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all">
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all">
                    <Maximize className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <span className="text-gray-600">Normal</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <span className="text-gray-600">Watch</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <span className="text-gray-600">Alert</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Canvas */}
            <div className="flex-1 p-6 bg-gray-50/50">
              <div className="relative w-full h-full bg-white rounded-lg border-2 border-dashed border-gray-300">
                {/* Grid pattern */}
                <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgb(229, 231, 235)" strokeWidth="1"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>

                {/* Sensors */}
                {sensors.map((sensor) => {
                  const statusColors = {
                    normal: 'bg-green-500',
                    watch: 'bg-yellow-500',
                    alert: 'bg-red-500',
                  };

                  return (
                    <button
                      key={sensor.id}
                      onClick={() => toggleSensor(sensor.id)}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                      style={{ left: `${sensor.x}%`, top: `${sensor.y}%` }}
                    >
                      <div className={`w-4 h-4 rounded-full ${statusColors[sensor.status]} transition-all group-hover:scale-125 ${
                        sensor.selected ? 'ring-4 ring-[#0569B3] ring-opacity-50' : ''
                      }`}>
                        {sensor.selected && (
                          <div className="absolute inset-0 rounded-full bg-[#0569B3] opacity-30 animate-ping"></div>
                        )}
                      </div>
                      <div className="absolute top-5 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        <div className="bg-gray-900 text-white text-xs px-2 py-1 rounded">
                          {sensor.id}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right Panel */}
        <div className="w-[380px] p-6 pl-0">
          <div className="space-y-6">
            {/* Selected Sensors */}
            <GlassCard className="p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-900">Selected Sensors</h3>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-[#0569B3]">{selectedSensors.length}/18</span>
                  <button 
                    onClick={clearSelection}
                    className="text-sm text-gray-500 hover:text-gray-700"
                  >
                    Clear All
                  </button>
                </div>
              </div>

              <div className="space-y-2 max-h-48 overflow-y-auto">
                {selectedSensors.map((sensor) => {
                  const statusColors = {
                    normal: 'bg-green-500',
                    watch: 'bg-yellow-500',
                    alert: 'bg-red-500',
                  };

                  return (
                    <div 
                      key={sensor.id}
                      className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${statusColors[sensor.status]}`}></div>
                        <span className="text-sm text-gray-900">{sensor.id}</span>
                      </div>
                      <button 
                        onClick={() => toggleSensor(sensor.id)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}

                {selectedSensors.length === 0 && (
                  <p className="text-sm text-gray-500 text-center py-4">
                    No sensors selected
                  </p>
                )}
              </div>
            </GlassCard>

            {/* Group Actions */}
            <GlassCard className="p-5">
              <h3 className="text-gray-900 mb-4">Group Actions</h3>
              
              <div className="mb-4">
                <label className="block text-sm text-gray-600 mb-2">Create New Group</label>
                <input
                  type="text"
                  placeholder="e.g. Zone 3A Critical Sensors"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0569B3] focus:border-transparent"
                />
              </div>

              <button 
                className={`w-full px-4 py-2 rounded-lg transition-colors text-sm flex items-center justify-center gap-2 ${
                  selectedSensors.length > 0
                    ? 'bg-[#0569B3] text-white hover:bg-[#044d8f]'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
                disabled={selectedSensors.length === 0}
              >
                <Save className="w-4 h-4" />
                Save as New Group
              </button>

              <div className="my-4 flex items-center gap-2">
                <div className="flex-1 h-px bg-gray-300"></div>
                <span className="text-xs text-gray-500">OR</span>
                <div className="flex-1 h-px bg-gray-300"></div>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2">Add to Existing Group</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0569B3] focus:border-transparent mb-3">
                  <option>Select a group...</option>
                  <option>West Wing Perimeter</option>
                  <option>High Risk Zone</option>
                  <option>North Section</option>
                </select>
                <button 
                  className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm flex items-center justify-center gap-2"
                  disabled={selectedSensors.length === 0}
                >
                  <span>+</span>
                  Add to Group
                </button>
              </div>
            </GlassCard>

            {/* Quick Actions */}
            <GlassCard className="p-5">
              <h3 className="text-gray-900 mb-4">Quick Actions</h3>
              <button className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm flex items-center justify-center gap-2 border-dashed">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
                Preview Data
              </button>
            </GlassCard>

            {/* Saved Groups */}
            <GlassCard className="p-5">
              <h3 className="text-gray-900 mb-4">Saved Groups</h3>
              
              <div className="space-y-3">
                {savedGroups.map((group, index) => {
                  const colorClasses = {
                    purple: 'from-purple-400 to-purple-600',
                    pink: 'from-pink-400 to-pink-600',
                    green: 'from-green-400 to-green-600',
                  };

                  return (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${colorClasses[group.color as keyof typeof colorClasses]}`}></div>
                        <span className="text-sm text-gray-900 flex-1">{group.name}</span>
                        <span className="text-xs text-gray-500">{group.sensorCount} sensors</span>
                      </div>
                      <div className="flex gap-2">
                        <button className="flex-1 px-3 py-1.5 bg-white border border-gray-300 rounded text-xs hover:bg-gray-50 transition-colors flex items-center justify-center gap-1">
                          <Edit2 className="w-3 h-3" />
                          Edit
                        </button>
                        <button 
                          onClick={() => onNavigate('interactive-graphing')}
                          className="flex-1 px-3 py-1.5 bg-[#0569B3] text-white rounded text-xs hover:bg-[#044d8f] transition-colors flex items-center justify-center gap-1"
                        >
                          Analyze
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}
