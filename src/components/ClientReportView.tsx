import { FileText, Download, Calendar, AlertCircle, CheckCircle, Clock, TrendingDown } from 'lucide-react';
import { GlassCard } from './GlassCard';

export function ClientReportView() {
  const reports = [
    {
      date: 'Dec 8, 2025',
      title: 'Weekly Inspection Report',
      status: 'Action Required',
      priority: 'high',
      issues: 2,
      recommendations: 'Schedule roof inspection for Zone 3A',
    },
    {
      date: 'Dec 1, 2025',
      title: 'Monthly Assessment',
      status: 'Reviewed',
      priority: 'normal',
      issues: 0,
      recommendations: 'Continue monitoring current zones',
    },
    {
      date: 'Nov 24, 2025',
      title: 'Weekly Inspection Report',
      status: 'Completed',
      priority: 'low',
      issues: 1,
      recommendations: 'Sensor MS-089 replaced successfully',
    },
  ];

  return (
    <div className="h-full bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-2">Client Dashboard</h1>
            <p className="text-sm text-gray-500">Memorial Hospital – West Wing Roof</p>
          </div>

          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download Report
            </button>
          </div>
        </div>
      </header>

      <div className="p-8">
        {/* Overall Status */}
        <div className="mb-8">
          <h2 className="text-gray-900 mb-6">Roof Health Overview</h2>
          
          <div className="grid grid-cols-4 gap-6">
            <GlassCard className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="text-3xl text-gray-900 mb-1">Good</div>
              <p className="text-sm text-gray-600">Overall Status</p>
              <div className="mt-4 flex items-center gap-2 text-sm text-green-600">
                <TrendingDown className="w-4 h-4" />
                <span>Improving</span>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
              <div className="text-3xl text-gray-900 mb-1">38.4%</div>
              <p className="text-sm text-gray-600">Avg. Moisture Level</p>
              <div className="mt-4 text-sm text-gray-600">
                Within normal range
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="text-3xl text-gray-900 mb-1">2</div>
              <p className="text-sm text-gray-600">Active Issues</p>
              <div className="mt-4 text-sm text-orange-600">
                Attention needed
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="text-3xl text-gray-900 mb-1">Dec 12</div>
              <p className="text-sm text-gray-600">Next Inspection</p>
              <div className="mt-4 text-sm text-gray-600">
                In 3 days
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Roof Zones Visual */}
        <div className="mb-8">
          <h2 className="text-gray-900 mb-6">Roof Zone Status</h2>
          
          <GlassCard className="p-8">
            <div className="grid grid-cols-3 gap-6">
              {/* Zone 1 */}
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-green-50 to-green-100 rounded-2xl border-4 border-green-400 flex flex-col items-center justify-center p-6">
                  <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center mb-3">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-gray-900 mb-1">Zone 1</h3>
                  <p className="text-sm text-gray-600 text-center mb-3">West Wing - North</p>
                  <div className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-green-500 text-white">
                    Normal
                  </div>
                </div>
              </div>

              {/* Zone 2 */}
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl border-4 border-yellow-400 flex flex-col items-center justify-center p-6">
                  <div className="w-16 h-16 rounded-full bg-yellow-500 flex items-center justify-center mb-3">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-gray-900 mb-1">Zone 2</h3>
                  <p className="text-sm text-gray-600 text-center mb-3">West Wing - Center</p>
                  <div className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-yellow-500 text-white">
                    Monitor
                  </div>
                </div>
              </div>

              {/* Zone 3 */}
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-red-50 to-red-100 rounded-2xl border-4 border-red-400 flex flex-col items-center justify-center p-6">
                  <div className="w-16 h-16 rounded-full bg-red-500 flex items-center justify-center mb-3">
                    <AlertCircle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-gray-900 mb-1">Zone 3</h3>
                  <p className="text-sm text-gray-600 text-center mb-3">West Wing - South</p>
                  <div className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-red-500 text-white">
                    Action Needed
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-6">
              {/* Zone 4 */}
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-green-50 to-green-100 rounded-2xl border-4 border-green-400 flex flex-col items-center justify-center p-6">
                  <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center mb-3">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-gray-900 mb-1">Zone 4</h3>
                  <p className="text-sm text-gray-600 text-center mb-3">East Wing - North</p>
                  <div className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-green-500 text-white">
                    Normal
                  </div>
                </div>
              </div>

              {/* Zone 5 */}
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-green-50 to-green-100 rounded-2xl border-4 border-green-400 flex flex-col items-center justify-center p-6">
                  <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center mb-3">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-gray-900 mb-1">Zone 5</h3>
                  <p className="text-sm text-gray-600 text-center mb-3">East Wing - Center</p>
                  <div className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-green-500 text-white">
                    Normal
                  </div>
                </div>
              </div>

              {/* Zone 6 */}
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl border-4 border-yellow-400 flex flex-col items-center justify-center p-6">
                  <div className="w-16 h-16 rounded-full bg-yellow-500 flex items-center justify-center mb-3">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-gray-900 mb-1">Zone 6</h3>
                  <p className="text-sm text-gray-600 text-center mb-3">East Wing - South</p>
                  <div className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-yellow-500 text-white">
                    Monitor
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Action Items */}
        <div className="mb-8">
          <h2 className="text-gray-900 mb-6">Recommended Actions</h2>
          
          <div className="space-y-4">
            <GlassCard className="p-6 border-l-4 border-red-500">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-gray-900">Schedule Roof Inspection - Zone 3A</h3>
                    <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-red-100 text-red-700">
                      High Priority
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Elevated moisture levels detected in Zone 3A. Professional inspection recommended within 48 hours.
                  </p>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span>Recommend scheduling by Dec 10, 2025</span>
                  </div>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6 border-l-4 border-yellow-500">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-gray-900">Monitor Zone 2 Moisture Trends</h3>
                    <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-yellow-100 text-yellow-700">
                      Medium Priority
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Moisture levels in Zone 2 are gradually increasing. Continue monitoring for the next 2 weeks.
                  </p>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span>Next review: Dec 22, 2025</span>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Recent Reports */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-gray-900">Recent Reports</h2>
            <button className="text-sm text-[#0569B3] hover:text-[#044d8f] transition-colors">
              View All Reports
            </button>
          </div>
          
          <div className="space-y-3">
            {reports.map((report, index) => {
              const priorityColors = {
                high: 'border-red-500 bg-red-50',
                normal: 'border-blue-500 bg-blue-50',
                low: 'border-gray-500 bg-gray-50',
              };

              const statusColors = {
                'Action Required': 'bg-red-100 text-red-700',
                'Reviewed': 'bg-blue-100 text-blue-700',
                'Completed': 'bg-green-100 text-green-700',
              };

              return (
                <GlassCard key={index} className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl ${priorityColors[report.priority as keyof typeof priorityColors]} border-l-4 flex items-center justify-center`}>
                        <FileText className="w-6 h-6 text-gray-700" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-gray-900">{report.title}</h3>
                          <span className={`inline-flex items-center px-2 py-1 rounded text-xs ${statusColors[report.status as keyof typeof statusColors]}`}>
                            {report.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>{report.date}</span>
                          <span>•</span>
                          <span>{report.issues} {report.issues === 1 ? 'issue' : 'issues'} identified</span>
                          <span>•</span>
                          <span>{report.recommendations}</span>
                        </div>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
