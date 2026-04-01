/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Vote, 
  Users, 
  BarChart3, 
  ShieldCheck, 
  UserCog, 
  Bell, 
  LogOut, 
  Menu, 
  ChevronRight,
  Search,
  Plus,
  Download,
  User,
  Lock,
  Globe,
  Mail,
  Database,
  History,
  AlertCircle,
  Clock,
  Settings,
  CheckCircle2,
  X
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { MOCK_ELECTIONS, MOCK_LOGS, MOCK_VOTERS } from './constants';
import { format } from 'date-fns';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

// --- Components ---

const SidebarItem = ({ 
  icon: Icon, 
  label, 
  active, 
  onClick 
}: { 
  icon: any, 
  label: string, 
  active: boolean, 
  onClick: () => void 
}) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
      active 
        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" 
        : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
    )}
  >
    <Icon size={20} className={cn(active ? "text-white" : "group-hover:text-indigo-600")} />
    <span className="font-medium text-sm">{label}</span>
    {active && <ChevronRight size={16} className="ml-auto opacity-70" />}
  </button>
);

const StatCard = ({ label, value, subtext, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-slate-500 text-sm font-medium mb-1">{label}</p>
        <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
        {subtext && (
          <div className="flex items-center gap-1 mt-2">
            <div className={cn("w-2 h-2 rounded-full", color)} />
            <p className="text-xs text-slate-400">{subtext}</p>
          </div>
        )}
      </div>
      <div className={cn("p-3 rounded-lg", color.replace('bg-', 'bg-opacity-10 text-'))}>
        <Icon size={24} />
      </div>
    </div>
  </div>
);

// --- Views ---

const DashboardView = () => {
  const votingActivityData = [
    { name: 'Oct', votes: 400 },
    { name: 'Nov', votes: 300 },
    { name: 'Dec', votes: 200 },
    { name: 'Jan', votes: 278 },
    { name: 'Feb', votes: 189 },
    { name: 'Mar', votes: 239 },
  ];

  const electionStatusData = [
    { name: 'Draft', value: 1, color: '#94a3b8' },
    { name: 'Active', value: 2, color: '#4f46e5' },
    { name: 'Closed', value: 3, color: '#10b981' },
    { name: 'Archived', value: 1, color: '#ef4444' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">Dashboard Overview</h1>
        <div className="text-sm text-slate-500 font-medium">
          {format(new Date(), 'M/d/yyyy, h:mm:ss a')}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Total Voters" 
          value="1,248" 
          subtext="Registered" 
          icon={Users} 
          color="bg-indigo-500" 
        />
        <StatCard 
          label="Votes Cast" 
          value="856" 
          subtext="68% Turnout" 
          icon={Vote} 
          color="bg-emerald-500" 
        />
        <StatCard 
          label="Active Elections" 
          value="2" 
          subtext="Currently Running" 
          icon={LayoutDashboard} 
          color="bg-blue-500" 
        />
        <StatCard 
          label="Voter Turnout" 
          value="68%" 
          subtext="+5% from last" 
          icon={BarChart3} 
          color="bg-purple-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">Voting Activity (Last 6 Months)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={votingActivityData}>
                <defs>
                  <linearGradient id="colorVotes" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="votes" stroke="#4f46e5" fillOpacity={1} fill="url(#colorVotes)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">Election Status Distribution</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={electionStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {electionStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-4">
            {electionStatusData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-slate-500">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ResultsView = () => {
  const [selectedElection, setSelectedElection] = useState('');
  
  const resultsData = [
    { name: 'Candidate A', votes: 450, percentage: 52 },
    { name: 'Candidate B', votes: 320, percentage: 37 },
    { name: 'Candidate C', votes: 86, percentage: 11 },
  ];

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(resultsData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Results");
    XLSX.writeFile(wb, "Election_Results.xlsx");
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.text("Election Results Report", 14, 15);
    (doc as any).autoTable({
      head: [['Candidate', 'Votes', 'Percentage']],
      body: resultsData.map(r => [r.name, r.votes, `${r.percentage}%`]),
      startY: 25,
    });
    doc.save("Election_Results.pdf");
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Results & Reports</h1>
          <p className="text-slate-500 text-sm">Live voter tallying and election results</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={exportToExcel}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            <Download size={16} /> Export Excel
          </button>
          <button 
            onClick={exportToPDF}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 rounded-lg text-sm font-medium text-white hover:bg-indigo-700 shadow-sm"
          >
            <Download size={16} /> Export PDF
          </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
        <div className="max-w-md mb-8">
          <label className="block text-sm font-medium text-slate-700 mb-2">Select Election</label>
          <select 
            value={selectedElection}
            onChange={(e) => setSelectedElection(e.target.value)}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          >
            <option value="">Choose an election...</option>
            {MOCK_ELECTIONS.map(e => (
              <option key={e.id} value={e.id}>{e.title}</option>
            ))}
          </select>
        </div>

        {!selectedElection ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <BarChart3 size={48} className="mb-4 opacity-20" />
            <p>Select an election above to view its results</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-slate-800">Vote Distribution</h3>
              <div className="space-y-4">
                {resultsData.map((candidate) => (
                  <div key={candidate.name} className="space-y-2">
                    <div className="flex justify-between text-sm font-medium">
                      <span className="text-slate-700">{candidate.name}</span>
                      <span className="text-slate-500">{candidate.votes} votes ({candidate.percentage}%)</span>
                    </div>
                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${candidate.percentage}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-indigo-600 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={resultsData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip cursor={{fill: '#f8fafc'}} />
                  <Bar dataKey="votes" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const SecurityLogsView = () => {
  const [activeSubTab, setActiveSubTab] = useState<'system' | 'voting'>('system');

  const votingLogs = [
    { id: 1, voter: 'John Doe', election: 'Student Council 2024', timestamp: '2024-03-15 10:30 AM', method: 'Web App' },
    { id: 2, voter: 'Jane Smith', election: 'Student Council 2024', timestamp: '2024-03-15 10:35 AM', method: 'Mobile App' },
    { id: 3, voter: 'Robert Johnson', election: 'Faculty Rep 2024', timestamp: '2024-03-15 11:02 AM', method: 'Web App' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Security & Audit Logs</h1>
          <p className="text-slate-500 text-sm">Monitor system activity and security events</p>
        </div>
        <div className="flex bg-white p-1 rounded-lg border border-slate-200">
          <button 
            onClick={() => setActiveSubTab('system')}
            className={cn(
              "px-4 py-1.5 text-sm font-medium rounded-md transition-all",
              activeSubTab === 'system' ? "bg-indigo-600 text-white shadow-sm" : "text-slate-500 hover:text-slate-700"
            )}
          >
            System Logs
          </button>
          <button 
            onClick={() => setActiveSubTab('voting')}
            className={cn(
              "px-4 py-1.5 text-sm font-medium rounded-md transition-all",
              activeSubTab === 'voting' ? "bg-indigo-600 text-white shadow-sm" : "text-slate-500 hover:text-slate-700"
            )}
          >
            Voting Logs
          </button>
        </div>
      </div>

      {activeSubTab === 'system' ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex items-center gap-4">
              <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-xs text-emerald-600 font-semibold uppercase tracking-wider">System Secure</p>
                <p className="text-lg font-bold text-emerald-900">100%</p>
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-center gap-4">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                <User size={20} />
              </div>
              <div>
                <p className="text-xs text-blue-600 font-semibold uppercase tracking-wider">Logins Today</p>
                <p className="text-lg font-bold text-blue-900">12</p>
              </div>
            </div>
            <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex items-center gap-4">
              <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
                <AlertCircle size={20} />
              </div>
              <div>
                <p className="text-xs text-amber-600 font-semibold uppercase tracking-wider">Warnings</p>
                <p className="text-lg font-bold text-amber-900">0</p>
              </div>
            </div>
            <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl flex items-center gap-4">
              <div className="p-2 bg-rose-100 text-rose-600 rounded-lg">
                <AlertCircle size={20} />
              </div>
              <div>
                <p className="text-xs text-rose-600 font-semibold uppercase tracking-wider">Critical</p>
                <p className="text-lg font-bold text-rose-900">0</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-bottom border-slate-100">
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Timestamp</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">User</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Action</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Details</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">IP Address</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_LOGS.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-slate-600">{log.timestamp}</td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-900">{log.user}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-medium">
                        {log.action}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{log.details}</td>
                    <td className="px-6 py-4 text-sm font-mono text-slate-400">{log.ipAddress}</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2 py-1 rounded text-xs font-medium",
                        log.severity === 'info' ? "bg-blue-50 text-blue-600" :
                        log.severity === 'warning' ? "bg-amber-50 text-amber-600" :
                        "bg-rose-50 text-rose-600"
                      )}>
                        {log.severity.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-bottom border-slate-100">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Voter</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Election</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Timestamp</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Method</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {votingLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-slate-800">{log.voter}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{log.election}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{log.timestamp}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-medium">
                      {log.method}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const SettingsView = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">System Settings</h1>
          <p className="text-slate-500 text-sm">Configure system behavior and preferences</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
              <Globe size={20} className="text-indigo-600" /> General Settings
            </h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">System Name</label>
                  <input type="text" defaultValue="VoteAdmin System" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Default Language</label>
                  <select className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500">
                    <option>English (US)</option>
                    <option>Spanish</option>
                    <option>French</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">System Theme</label>
                <div className="flex gap-4">
                  <button className="flex-1 p-4 rounded-lg border-2 border-indigo-600 bg-white text-indigo-600 font-medium">Light Mode</button>
                  <button className="flex-1 p-4 rounded-lg border border-slate-200 bg-slate-900 text-white font-medium">Dark Mode</button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
              <Mail size={20} className="text-indigo-600" /> Email & Notifications
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium text-slate-800">Voter Registration Email</p>
                  <p className="text-sm text-slate-500">Send confirmation email after registration</p>
                </div>
                <div className="w-12 h-6 bg-indigo-600 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium text-slate-800">Voting Receipt</p>
                  <p className="text-sm text-slate-500">Send digital receipt after successful vote</p>
                </div>
                <div className="w-12 h-6 bg-indigo-600 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
              <Database size={20} className="text-indigo-600" /> Backup & Restore
            </h3>
            <div className="space-y-4">
              <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors">
                <Download size={18} /> Create Backup
              </button>
              <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white border border-slate-200 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors">
                <History size={18} /> Restore from File
              </button>
              <p className="text-xs text-slate-400 text-center">Last backup: 2 hours ago</p>
            </div>
          </div>

          <div className="bg-rose-50 p-6 rounded-xl border border-rose-100 shadow-sm">
            <h3 className="text-lg font-semibold text-rose-800 mb-4 flex items-center gap-2">
              <AlertCircle size={20} /> Danger Zone
            </h3>
            <p className="text-sm text-rose-600 mb-6">Irreversible actions that affect the entire system.</p>
            <button className="w-full px-4 py-2 bg-rose-600 text-white rounded-lg font-medium hover:bg-rose-700 transition-colors">
              Reset System Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProfileView = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-indigo-600 to-purple-600" />
        <div className="px-8 pb-8">
          <div className="relative -mt-12 mb-6">
            <div className="w-24 h-24 rounded-2xl bg-white p-1 shadow-lg">
              <div className="w-full h-full rounded-xl bg-slate-100 flex items-center justify-center text-indigo-600">
                <User size={48} />
              </div>
            </div>
          </div>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Admin User</h1>
              <p className="text-slate-500">System Administrator</p>
            </div>
            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors">
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
            <UserCog size={20} className="text-indigo-600" /> Personal Information
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Full Name</label>
              <p className="text-slate-700 font-medium">Admin User</p>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Email Address</label>
              <p className="text-slate-700 font-medium">admin@voteadmin.com</p>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Role</label>
              <span className="px-2 py-1 bg-indigo-50 text-indigo-600 rounded text-xs font-bold">SUPER ADMIN</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
            <Lock size={20} className="text-indigo-600" /> Security
          </h3>
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors group">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg text-slate-600 group-hover:text-indigo-600">
                  <Lock size={18} />
                </div>
                <span className="font-medium text-slate-700">Change Password</span>
              </div>
              <ChevronRight size={18} className="text-slate-400" />
            </button>
            <button className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors group">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg text-slate-600 group-hover:text-indigo-600">
                  <ShieldCheck size={18} />
                </div>
                <span className="font-medium text-slate-700">Two-Factor Auth</span>
              </div>
              <div className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded text-xs font-bold">ENABLED</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ElectionsView = () => {
  const [filter, setFilter] = useState('All');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Election Management</h1>
          <p className="text-slate-500 text-sm">Create, schedule, and manage elections</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 shadow-sm">
          <Plus size={18} /> New Election
        </button>
      </div>

      <div className="flex gap-2 p-1 bg-slate-100 w-fit rounded-lg">
        {['All', 'Draft', 'Active', 'Closed', 'Archived'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-4 py-1.5 rounded-md text-sm font-medium transition-all",
              filter === f ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-bottom border-slate-100">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Election</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Dates</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Voting Method</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_ELECTIONS.filter(e => filter === 'All' || e.status === filter).map((election) => (
              <tr key={election.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="text-sm font-bold text-slate-800">{election.title}</p>
                  <p className="text-xs text-slate-400">ID: {election.id}</p>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-slate-600">{election.startDate} to</p>
                  <p className="text-sm text-slate-600">{election.endDate}</p>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-medium">
                    {election.votingMethod}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-2 py-1 rounded text-xs font-medium",
                    election.status === 'Active' ? "bg-indigo-50 text-indigo-600" :
                    election.status === 'Closed' ? "bg-emerald-50 text-emerald-600" :
                    "bg-slate-50 text-slate-500"
                  )}>
                    {election.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                      <Search size={16} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                      <Settings size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const BallotBuilderView = () => {
  const [selectedElection, setSelectedElection] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Ballot Builder</h1>
          <p className="text-slate-500 text-sm">Design ballots, add positions and candidates</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
        <div className="max-w-md mb-8">
          <label className="block text-sm font-medium text-slate-700 mb-2">Select Election</label>
          <select 
            value={selectedElection}
            onChange={(e) => setSelectedElection(e.target.value)}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          >
            <option value="">Choose an election...</option>
            {MOCK_ELECTIONS.map(e => (
              <option key={e.id} value={e.id}>{e.title}</option>
            ))}
          </select>
        </div>

        {!selectedElection ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4">
              <CheckCircle2 size={32} className="opacity-20" />
            </div>
            <h3 className="text-lg font-semibold text-slate-600">Select an Election</h3>
            <p>Choose an election from the dropdown above to start building the ballot</p>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex justify-between items-center p-4 bg-indigo-50 rounded-xl border border-indigo-100">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg text-indigo-600">
                  <Plus size={20} />
                </div>
                <div>
                  <p className="font-bold text-indigo-900">Add New Position</p>
                  <p className="text-xs text-indigo-600">e.g. President, Secretary, etc.</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-white text-indigo-600 rounded-lg font-bold text-sm shadow-sm hover:bg-indigo-50 transition-all">
                Add Position
              </button>
            </div>

            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-12 flex flex-col items-center justify-center text-slate-400">
              <p>No positions added yet. Click the button above to add your first position.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const VoterManagementView = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredVoters = MOCK_VOTERS.filter(v => 
    v.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    v.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Voter Management</h1>
          <p className="text-slate-500 text-sm">Manage registered voters and their status</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
            <Download size={16} /> Report CSV
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 shadow-sm">
            <Plus size={18} /> Add Voter
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
          <p className="text-slate-500 text-xs font-semibold uppercase mb-1">Total Voters</p>
          <p className="text-xl font-bold text-slate-800">1,248</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
          <p className="text-slate-500 text-xs font-semibold uppercase mb-1">Verified</p>
          <p className="text-xl font-bold text-emerald-600">1,102</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
          <p className="text-slate-500 text-xs font-semibold uppercase mb-1">Unverified</p>
          <p className="text-xl font-bold text-amber-600">146</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
          <p className="text-slate-500 text-xs font-semibold uppercase mb-1">Has Voted</p>
          <p className="text-xl font-bold text-indigo-600">856</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-wrap gap-4 justify-between items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search voters by name or ID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>
          <div className="flex gap-2">
            <select className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 outline-none">
              <option>All Status</option>
              <option>Verified</option>
              <option>Unverified</option>
            </select>
            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold shadow-sm hover:bg-indigo-700">
              Bulk Action
            </button>
          </div>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-bottom border-slate-100">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Voter ID</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Voted</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredVoters.map((voter) => (
              <tr key={voter.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 text-sm font-mono text-slate-400">{voter.id}</td>
                <td className="px-6 py-4">
                  <p className="text-sm font-bold text-slate-800">{voter.name}</p>
                  <p className="text-xs text-slate-400">{voter.email}</p>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{voter.contact}</td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-2 py-1 rounded text-xs font-medium",
                    voter.status === 'Verified' ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                  )}>
                    {voter.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {voter.voted ? (
                    <div className="flex items-center gap-1 text-emerald-600">
                      <CheckCircle2 size={16} />
                      <span className="text-xs font-bold">YES</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-slate-300">
                      <Clock size={16} />
                      <span className="text-xs font-bold">NO</span>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                      <UserCog size={16} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all">
                      <X size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const UserManagementView = () => {
  const admins = [
    { id: 1, name: 'Admin User', email: 'admin@voteadmin.com', role: 'Super Admin', status: 'Active' },
    { id: 2, name: 'Election Officer', email: 'officer@voteadmin.com', role: 'Editor', status: 'Active' },
    { id: 3, name: 'Auditor', email: 'auditor@voteadmin.com', role: 'Viewer', status: 'Inactive' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">User Management</h1>
          <p className="text-slate-500 text-sm">Manage administrative accounts and roles</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 shadow-sm">
          <Plus size={18} /> Add Admin
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-bottom border-slate-100">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Admin</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Role</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {admins.map((admin) => (
              <tr key={admin.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="text-sm font-bold text-slate-800">{admin.name}</p>
                  <p className="text-xs text-slate-400">{admin.email}</p>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-indigo-50 text-indigo-600 rounded text-xs font-bold">
                    {admin.role.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-2 py-1 rounded text-xs font-medium",
                    admin.status === 'Active' ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-400"
                  )}>
                    {admin.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                      <Settings size={16} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all">
                      <X size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const NotificationsView = () => {
  const notifications = [
    { id: 1, title: 'New Voter Registered', message: 'A new voter has registered for the Student Council Election.', time: '2 mins ago', type: 'info' },
    { id: 2, title: 'Election Starting Soon', message: 'The Faculty Representative Election starts in 1 hour.', time: '1 hour ago', type: 'warning' },
    { id: 3, title: 'System Backup Completed', message: 'The daily system backup was successful.', time: '5 hours ago', type: 'success' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Notifications</h1>
          <p className="text-slate-500 text-sm">System alerts and activity updates</p>
        </div>
        <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700">Mark all as read</button>
      </div>

      <div className="space-y-4">
        {notifications.map((n) => (
          <div key={n.id} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex gap-4 items-start">
            <div className={cn(
              "p-2 rounded-lg shrink-0",
              n.type === 'info' ? "bg-blue-50 text-blue-600" :
              n.type === 'warning' ? "bg-amber-50 text-amber-600" :
              "bg-emerald-50 text-emerald-600"
            )}>
              {n.type === 'info' ? <Bell size={20} /> : n.type === 'warning' ? <AlertCircle size={20} /> : <CheckCircle2 size={20} />}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-slate-800">{n.title}</h3>
                <span className="text-xs text-slate-400">{n.time}</span>
              </div>
              <p className="text-sm text-slate-600 mt-1">{n.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginForm.username === 'admin' && loginForm.password === 'admin123') {
      setIsLoggedIn(true);
    } else {
      alert('Invalid credentials. Use admin / admin123');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden"
        >
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-indigo-600">
              <ShieldCheck size={32} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Admin Dashboard</h2>
            <p className="text-slate-500 mt-1">Voting Management System</p>
          </div>
          
          <form onSubmit={handleLogin} className="p-8 pt-0 space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  value={loginForm.username}
                  onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                  placeholder="Enter username"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="password" 
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                  placeholder="Enter password"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-[0.98]"
            >
              Sign In
            </button>
            
            <p className="text-center text-xs text-slate-400">Default: admin | admin123</p>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className={cn(
        "bg-slate-900 text-white transition-all duration-300 flex flex-col",
        isSidebarOpen ? "w-64" : "w-20"
      )}>
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shrink-0">
            <Vote size={24} />
          </div>
          {isSidebarOpen && (
            <div className="overflow-hidden whitespace-nowrap">
              <h1 className="font-bold text-lg leading-tight">VoteAdmin</h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest">Management System</p>
            </div>
          )}
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <SidebarItem 
            icon={LayoutDashboard} 
            label={isSidebarOpen ? "Dashboard" : ""} 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')} 
          />
          <SidebarItem 
            icon={Vote} 
            label={isSidebarOpen ? "Elections" : ""} 
            active={activeTab === 'elections'} 
            onClick={() => setActiveTab('elections')} 
          />
          <SidebarItem 
            icon={Plus} 
            label={isSidebarOpen ? "Ballot Builder" : ""} 
            active={activeTab === 'ballot'} 
            onClick={() => setActiveTab('ballot')} 
          />
          <SidebarItem 
            icon={Users} 
            label={isSidebarOpen ? "Voter Management" : ""} 
            active={activeTab === 'voters'} 
            onClick={() => setActiveTab('voters')} 
          />
          <SidebarItem 
            icon={BarChart3} 
            label={isSidebarOpen ? "Results & Reports" : ""} 
            active={activeTab === 'results'} 
            onClick={() => setActiveTab('results')} 
          />
          <SidebarItem 
            icon={ShieldCheck} 
            label={isSidebarOpen ? "Security Logs" : ""} 
            active={activeTab === 'security'} 
            onClick={() => setActiveTab('security')} 
          />
          <SidebarItem 
            icon={UserCog} 
            label={isSidebarOpen ? "User Management" : ""} 
            active={activeTab === 'users'} 
            onClick={() => setActiveTab('users')} 
          />
          <SidebarItem 
            icon={Bell} 
            label={isSidebarOpen ? "Notifications" : ""} 
            active={activeTab === 'notifications'} 
            onClick={() => setActiveTab('notifications')} 
          />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={() => setIsLoggedIn(false)}
            className="w-full flex items-center gap-3 px-4 py-3 text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all"
          >
            <LogOut size={20} />
            {isSidebarOpen && <span className="font-medium text-sm">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
            >
              <Menu size={20} />
            </button>
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 w-64 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
            </button>
            <div className="h-8 w-px bg-slate-200" />
            <button 
              onClick={() => setActiveTab('profile')}
              className="flex items-center gap-3 hover:bg-slate-50 p-1 pr-3 rounded-lg transition-all"
            >
              <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center font-bold text-xs">
                AD
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-sm font-bold text-slate-800 leading-none">admin</p>
                <p className="text-[10px] text-slate-400 font-medium uppercase mt-1">Super Admin</p>
              </div>
            </button>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'dashboard' && <DashboardView />}
              {activeTab === 'elections' && <ElectionsView />}
              {activeTab === 'ballot' && <BallotBuilderView />}
              {activeTab === 'voters' && <VoterManagementView />}
              {activeTab === 'results' && <ResultsView />}
              {activeTab === 'security' && <SecurityLogsView />}
              {activeTab === 'users' && <UserManagementView />}
              {activeTab === 'notifications' && <NotificationsView />}
              {activeTab === 'settings' && <SettingsView />}
              {activeTab === 'profile' && <ProfileView />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
