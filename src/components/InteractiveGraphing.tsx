import { useState } from 'react';
import { 
  ChevronLeft, 
  ZoomIn, 
  ZoomOut,
  Save,
  Camera,
  Download,
  Maximize2,
  Eye,
  ChevronDown
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { GlassCard } from './GlassCard';

interface InteractiveGraphingProps {
  onNavigate: (screen: 'dashboard' | 'sensor-groups') => void;
}

const generateData = () => {
  const data = [];
  const startDate = new Date('2024-12-01');
  
  for (let i = 0; i < 30; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      'HS-001': 35 + Math.random() * 5 + i * 0.3,
      'HS-002': 32 + Math.random() * 4 + i * 0.25,
      'HS-003': 38 + Math.random() * 6 + i * 0.35,
      'HS-004': 30 + Math.random() * 5 + i * 0.28,
      'HS-105': 42 + Math.random() * 4 + i * 0.2,
      'HS-106': 45 + Math.random() * 5 + i * 0.22,
    });
  }
  
  return data;
};

export function InteractiveGraphing({ onNavigate }: InteractiveGraphingProps) {
  const [timeRange, setTimeRange] = useState('last30');
  const [dataOption, setDataOption] = useState('moisture');
  const [showRainfall, setShowRainfall] = useState(false);
  const [showAverage, setShowAverage] = useState(true);
  const [data] = useState(generateData());

  const visibleSensors = [
    { id: 'HS-001', color: '#3b82f6', group: 'primary' },
    { id: 'HS-002', color: '#ec4899', group: 'primary' },
    { id: 'HS-003', color: '#10b981', group: 'primary' },
    { id: 'HS-004', color: '#f59e0b', group: 'primary' },
    { id: 'HS-105', color: '#8b5cf6', group: 'compare' },
    { id: 'HS-106', color: '#ef4444', group: 'compare' },
  ];

  return (
    <div className="h-full bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="text-sm">Dashboard</span>
            </button>
            <div className="w-px h-6 bg-gray-300"></div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-gray-900">Interactive Graphing</h1>
                <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-green-100 text-green-700">
                  ● LIVE UPDATES
                </span>
              </div>
              <p className="text-sm text-gray-500">Real-time moisture correlation analysis</p>
            </div>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100%-112px)]">
        {/* Left Panel - Controls */}
        <div className="w-[320px] p-6 space-y-6 overflow-y-auto">
          {/* Group Selection */}
          <GlassCard className="p-5">
            <h3 className="text-gray-900 mb-4">GROUP SELECTION</h3>
            
            <div className="mb-4">
              <label className="block text-sm text-gray-600 mb-2">Primary Group</label>
              <div className="relative">
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0569B3] focus:border-transparent appearance-none">
                  <option>West Wing Perimeter (8 sen...</option>
                  <option>High Risk Zone (5 sensors)</option>
                  <option>North Section (6 sensors)</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm text-gray-600 mb-2">Compare With (Optional)</label>
              <div className="relative">
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0569B3] focus:border-transparent appearance-none">
                  <option>High Risk Zone (5 sensors)</option>
                  <option>None</option>
                  <option>West Wing Perimeter</option>
                  <option>North Section</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">Recent Groups</label>
              <div className="space-y-2">
                <button className="w-full text-left px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm transition-colors">
                  West Wing Perimeter
                </button>
                <button className="w-full text-left px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm transition-colors">
                  High Risk Zone
                </button>
                <button className="w-full text-left px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm transition-colors">
                  North Section
                </button>
              </div>
            </div>
          </GlassCard>

          {/* Time Range */}
          <GlassCard className="p-5">
            <h3 className="text-gray-900 mb-4">TIME RANGE</h3>
            
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setTimeRange('last7')}
                className={`px-3 py-2 rounded-lg text-sm transition-all ${
                  timeRange === 'last7'
                    ? 'bg-[#0569B3] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Last 7 days
              </button>
              <button
                onClick={() => setTimeRange('last30')}
                className={`px-3 py-2 rounded-lg text-sm transition-all ${
                  timeRange === 'last30'
                    ? 'bg-[#0569B3] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Last 30 days
              </button>
              <button
                onClick={() => setTimeRange('last90')}
                className={`px-3 py-2 rounded-lg text-sm transition-all ${
                  timeRange === 'last90'
                    ? 'bg-[#0569B3] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Last 90 days
              </button>
              <button
                onClick={() => setTimeRange('custom')}
                className={`px-3 py-2 rounded-lg text-sm transition-all ${
                  timeRange === 'custom'
                    ? 'bg-[#0569B3] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Custom
              </button>
            </div>
          </GlassCard>

          {/* Data Options */}
          <GlassCard className="p-5">
            <h3 className="text-gray-900 mb-4">DATA OPTIONS</h3>
            
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setDataOption('moisture')}
                className={`flex-1 px-3 py-2 rounded-lg text-sm transition-all ${
                  dataOption === 'moisture'
                    ? 'bg-[#0569B3] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Moisture
              </button>
              <button
                onClick={() => setDataOption('temperature')}
                className={`flex-1 px-3 py-2 rounded-lg text-sm transition-all ${
                  dataOption === 'temperature'
                    ? 'bg-[#0569B3] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Temperature
              </button>
              <button
                onClick={() => setDataOption('both')}
                className={`flex-1 px-3 py-2 rounded-lg text-sm transition-all ${
                  dataOption === 'both'
                    ? 'bg-[#0569B3] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Both
              </button>
            </div>
          </GlassCard>
        </div>

        {/* Center - Graph */}
        <div className="flex-1 p-6 pl-0">
          <GlassCard className="h-full flex flex-col">
            {/* Graph Header */}
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-gray-900">Moisture Levels – Last 30 Days</h2>
                  <p className="text-sm text-gray-500">Time (last 30 days)</p>
                </div>
                
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
                    <ZoomIn className="w-4 h-4 text-gray-700" />
                  </button>
                  <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
                    <ZoomOut className="w-4 h-4 text-gray-700" />
                  </button>
                  <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
                    <Save className="w-4 h-4 text-gray-700" />
                  </button>
                  <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
                    <Camera className="w-4 h-4 text-gray-700" />
                  </button>
                  <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
                    <Maximize2 className="w-4 h-4 text-gray-700" />
                  </button>
                </div>
              </div>
            </div>

            {/* Graph */}
            <div className="flex-1 p-6">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#6b7280"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke="#6b7280"
                    style={{ fontSize: '12px' }}
                    label={{ value: 'Moisture (%)', angle: -90, position: 'insideLeft', style: { fontSize: '12px', fill: '#6b7280' } }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }}
                  />
                  <Legend 
                    wrapperStyle={{ fontSize: '12px' }}
                  />
                  {visibleSensors.map(sensor => (
                    <Line
                      key={sensor.id}
                      type="monotone"
                      dataKey={sensor.id}
                      stroke={sensor.color}
                      strokeWidth={sensor.group === 'primary' ? 2 : 1.5}
                      strokeDasharray={sensor.group === 'compare' ? '5 5' : '0'}
                      dot={false}
                      activeDot={{ r: 4 }}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="px-6 py-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 mb-2">WEST WING PERIMETER (PRIMARY)</p>
                  <div className="flex items-center gap-4">
                    {visibleSensors.filter(s => s.group === 'primary').map(sensor => (
                      <div key={sensor.id} className="flex items-center gap-2">
                        <div 
                          className="w-3 h-0.5" 
                          style={{ backgroundColor: sensor.color }}
                        ></div>
                        <span className="text-xs text-gray-700">{sensor.id}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-2">HIGH RISK ZONE (COMPARE)</p>
                  <div className="flex items-center gap-4">
                    {visibleSensors.filter(s => s.group === 'compare').map(sensor => (
                      <div key={sensor.id} className="flex items-center gap-2">
                        <div 
                          className="w-3 h-0.5 border-t-2 border-dashed" 
                          style={{ borderColor: sensor.color }}
                        ></div>
                        <span className="text-xs text-gray-700">{sensor.id}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right Panel - Actions */}
        <div className="w-[280px] p-6 pl-0 space-y-6">
          {/* Create Report */}
          <GlassCard className="p-5">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mb-4 mx-auto">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-center text-gray-900 mb-2">Create Report</h3>
            <p className="text-center text-sm text-gray-500 mb-4">Generate report from current view</p>
            <button className="w-full px-4 py-2 bg-[#0569B3] text-white rounded-lg hover:bg-[#044d8f] transition-colors text-sm">
              Generate Report
            </button>
          </GlassCard>

          {/* Overlays */}
          <GlassCard className="p-5">
            <h3 className="text-gray-900 mb-4">OVERLAYS</h3>
            
            <label className="flex items-center justify-between mb-3 cursor-pointer">
              <span className="text-sm text-gray-700">Show rainfall</span>
              <div className="relative">
                <input
                  type="checkbox"
                  checked={showRainfall}
                  onChange={(e) => setShowRainfall(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#0569B3] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0569B3]"></div>
              </div>
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-gray-700">Group average</span>
              <div className="relative">
                <input
                  type="checkbox"
                  checked={showAverage}
                  onChange={(e) => setShowAverage(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#0569B3] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0569B3]"></div>
              </div>
            </label>
          </GlassCard>

          {/* Visible Sensors */}
          <GlassCard className="p-5">
            <h3 className="text-gray-900 mb-4">VISIBLE SENSORS</h3>
            
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {visibleSensors.map(sensor => (
                <label key={sensor.id} className="flex items-center justify-between cursor-pointer group">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: sensor.color }}
                    ></div>
                    <span className="text-sm text-gray-700">{sensor.id}</span>
                  </div>
                  <Eye className="w-4 h-4 text-[#0569B3]" />
                </label>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
