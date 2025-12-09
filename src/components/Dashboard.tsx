import { AlertTriangle, TrendingUp, WifiOff, ChevronDown, ArrowRight, Calendar } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { GlassCard } from './GlassCard';

interface DashboardProps {
  selectedProject: string;
  onProjectChange: (project: string) => void;
  onNavigate: (screen: 'sensor-groups' | 'interactive-graphing' | 'client-report') => void;
}

const moistureData = [
  { value: 36.5 },
  { value: 37.2 },
  { value: 36.8 },
  { value: 37.5 },
  { value: 38.1 },
  { value: 37.9 },
  { value: 38.4 },
];

export function Dashboard({ selectedProject, onProjectChange, onNavigate }: DashboardProps) {
  return (
    <div className="h-full bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0569B3] to-[#0891e8] flex items-center justify-center">
                <span className="text-white">AQ</span>
              </div>
              <div>
                <h1 className="text-gray-900">Leak Investigation Workspace</h1>
                <p className="text-sm text-gray-500">ANALYTICS PLATFORM v2.8</p>
              </div>
            </div>
            
            <div className="mt-4">
              <label className="block text-xs text-gray-500 mb-2">ACTIVE PROJECT</label>
              <div className="relative inline-block">
                <select 
                  value={selectedProject}
                  onChange={(e) => onProjectChange(e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#0569B3] focus:border-transparent"
                >
                  <option>Memorial Hospital – West Wing Roof</option>
                  <option>Downtown Center - Main Building</option>
                  <option>Tech Campus - Building A</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0569B3] to-[#0891e8] flex items-center justify-center text-white">
              JD
            </div>
            <div>
              <p className="text-sm text-gray-900">John Davidson</p>
              <p className="text-xs text-gray-500">Field Technician</p>
            </div>
          </div>
        </div>
      </header>

      <div className="p-8">
        {/* Top Section - Alerts and Quick Actions */}
        <div className="grid grid-cols-[1fr_380px] gap-6 mb-8">
          {/* Active Alerts Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <h2 className="text-gray-900">Action Required</h2>
                <div className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center text-white text-xs">
                  3
                </div>
              </div>
              <button 
                onClick={() => onNavigate('sensor-groups')}
                className="text-sm text-[#0569B3] hover:text-[#044d8f] transition-colors"
              >
                View All Alerts
              </button>
            </div>

            <div className="space-y-3">
              {/* Critical Alert */}
              <GlassCard className="p-5 border-l-4 border-red-500">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center">
                      <AlertTriangle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 mb-1">High Moisture Detected – Zone 3A</h3>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-gray-600">Sensor: <span className="text-gray-900">MS-347</span></span>
                        <span className="text-gray-600">Reading: <span className="text-gray-900">84.2%</span></span>
                        <span className="text-gray-600">Duration: <span className="text-gray-900">6h 23m</span></span>
                        <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-red-100 text-red-700">
                          CRITICAL
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="px-4 py-2 bg-[#0569B3] text-white rounded-lg hover:bg-[#044d8f] transition-colors text-sm">
                      Investigate
                    </button>
                    <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                      Dismiss
                    </button>
                  </div>
                </div>
              </GlassCard>

              {/* High Priority Alert */}
              <GlassCard className="p-5 border-l-4 border-orange-500">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 mb-1">Rising Moisture Trend – Zone 1B</h3>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-gray-600">Sensor: <span className="text-gray-900">MS-112</span></span>
                        <span className="text-gray-600">Increase: <span className="text-gray-900">+12% (24h)</span></span>
                        <span className="text-gray-600">Current: <span className="text-gray-900">42.6%</span></span>
                        <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-orange-100 text-orange-700">
                          HIGH
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="px-4 py-2 bg-[#0569B3] text-white rounded-lg hover:bg-[#044d8f] transition-colors text-sm">
                      Investigate
                    </button>
                    <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                      Monitor
                    </button>
                  </div>
                </div>
              </GlassCard>

              {/* Offline Sensor Alert */}
              <GlassCard className="p-5 border-l-4 border-gray-400">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center">
                      <WifiOff className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 mb-1">Sensor Offline – No Data Received</h3>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-gray-600">Sensor: <span className="text-gray-900">MS-089</span></span>
                        <span className="text-gray-600">Location: <span className="text-gray-900">Zone 5C</span></span>
                        <span className="text-gray-600">Last Contact: <span className="text-gray-900">2h 41m ago</span></span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="px-4 py-2 bg-[#0569B3] text-white rounded-lg hover:bg-[#044d8f] transition-colors text-sm">
                      Investigate
                    </button>
                    <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                      Schedule
                    </button>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <h2 className="text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button 
                onClick={() => onNavigate('sensor-groups')}
                className="w-full p-4 bg-white border border-gray-200 rounded-xl hover:border-[#0569B3] hover:shadow-md transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                      </svg>
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-gray-900">Manage Sensor Groups</p>
                      <p className="text-xs text-gray-500">Create and analyze groups</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#0569B3] transition-colors" />
                </div>
              </button>

              <button 
                onClick={() => onNavigate('interactive-graphing')}
                className="w-full p-4 bg-white border border-gray-200 rounded-xl hover:border-[#0569B3] hover:shadow-md transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                      </svg>
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-gray-900">View Interactive Graphs</p>
                      <p className="text-xs text-gray-500">Analyze moisture trends</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#0569B3] transition-colors" />
                </div>
              </button>

              <button 
                onClick={() => onNavigate('client-report')}
                className="w-full p-4 bg-white border border-gray-200 rounded-xl hover:border-[#0569B3] hover:shadow-md transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-gray-900">Generate Report</p>
                      <p className="text-xs text-gray-500">Create client summary</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#0569B3] transition-colors" />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-3 gap-6">
          {/* Moisture Status */}
          <GlassCard className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">MOISTURE STATUS</p>
                <div className="text-3xl text-gray-900 mb-2">38.4%</div>
                <p className="text-sm text-gray-600">Average across all sensors</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-green-600 mb-4">
              <span>↓ 4.2% from last week</span>
            </div>

            <div className="h-20">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={moistureData}>
                  <defs>
                    <linearGradient id="moistureGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    fill="url(#moistureGradient)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          {/* Sensor Health */}
          <GlassCard className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">SENSOR HEALTH</p>
                <div className="text-3xl text-gray-900 mb-2">94%</div>
                <p className="text-sm text-gray-600">47 of 50 sensors online</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
              <span>→ Same as yesterday</span>
            </div>

            <div className="flex items-center justify-center h-20">
              <svg className="w-24 h-24" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                <circle 
                  cx="50" 
                  cy="50" 
                  r="40" 
                  fill="none" 
                  stroke="#0569B3" 
                  strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 40 * 0.94} ${2 * Math.PI * 40}`}
                  strokeLinecap="round"
                  transform="rotate(-90 50 50)"
                />
                <text x="50" y="50" textAnchor="middle" dy="0.3em" className="text-xl" fill="#0569B3">47</text>
                <text x="50" y="65" textAnchor="middle" className="text-xs" fill="#6b7280">Active</text>
              </svg>
              <div className="ml-6 space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full bg-[#0569B3]"></div>
                  <span className="text-gray-600">Online</span>
                  <span className="text-gray-900">47</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-gray-600">Offline</span>
                  <span className="text-gray-900">3</span>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Next Scheduled Visit */}
          <GlassCard className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">NEXT SCHEDULED VISIT</p>
                <div className="text-3xl text-gray-900 mb-2">Dec 12</div>
                <p className="text-sm text-gray-600">Routine inspection scheduled</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-yellow-500 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
              <span>→ 3 days from now</span>
            </div>

            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl p-4 border-l-4 border-orange-400">
              <p className="text-sm text-gray-900 mb-1">Thursday, December 12, 2025 • 9:00 AM</p>
              <p className="text-sm text-gray-600">Quarterly roof inspection & sensor maintenance</p>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
