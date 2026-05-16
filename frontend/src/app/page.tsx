"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Activity, 
  Brain, 
  Search, 
  Bell, 
  Settings, 
  ChevronRight, 
  ShieldCheck, 
  Zap,
  Layers,
  Thermometer,
  Heart,
  Clipboard,
  AlertTriangle,
  History,
  GitBranch,
  Eye,
  Download,
  Share2,
  Maximize2,
  Filter,
  Plus,
  ArrowUpRight,
  MoreHorizontal
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

const MOCK_TRAJECTORY_DATA = [
  { month: 'Oct', value: 10 },
  { month: 'Nov', value: 15 },
  { month: 'Dec', value: 12 },
  { month: 'Jan', value: 25 },
  { month: 'Feb', value: 30 },
  { month: 'Mar', value: 45 },
  { month: 'Apr', value: 42 },
  { month: 'Today', value: 68 },
];

const MOCK_VITALS_DATA = [
  { time: '10:00', heartRate: 72, temp: 36.6 },
  { time: '11:00', heartRate: 75, temp: 36.7 },
  { time: '12:00', heartRate: 82, temp: 36.8 },
  { time: '13:00', heartRate: 88, temp: 37.1 },
  { time: '14:00', heartRate: 85, temp: 37.0 },
];

export default function MedSightProfessionalDashboard() {
  const [activeTab, setActiveTab] = useState('imaging');
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full bg-[#020617] flex flex-col items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center"
        >
          <div className="relative w-24 h-24 mb-8">
            <div className="absolute inset-0 border-4 border-blue-500/20 rounded-full" />
            <motion.div 
              className="absolute inset-0 border-4 border-t-blue-500 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Zap className="w-8 h-8 text-blue-500 fill-blue-500/20" />
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-[0.2em] text-white font-outfit uppercase">
            OMEGA <span className="text-blue-500">X</span>
          </h1>
          <div className="flex gap-1 mt-4">
            {[0, 1, 2].map((i) => (
              <motion.div 
                key={i}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                className="w-1.5 h-1.5 bg-blue-500 rounded-full"
              />
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-inter flex overflow-hidden selection:bg-blue-500/30">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarCollapsed ? 80 : 280 }}
        className="border-r border-white/5 bg-slate-950/50 backdrop-blur-xl flex flex-col z-20"
      >
        <div className="h-20 flex items-center px-6 justify-between overflow-hidden">
          <AnimatePresence mode="wait">
            {!isSidebarCollapsed && (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-xl font-outfit tracking-tight text-white">MEDSIGHT</span>
              </motion.div>
            )}
          </AnimatePresence>
          <button 
            onClick={() => setSidebarCollapsed(!isSidebarCollapsed)}
            className="p-2 hover:bg-white/5 rounded-lg transition-colors text-slate-400"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 py-4 space-y-6 flex-1 overflow-y-auto no-scrollbar">
          <nav className="space-y-1">
            <SidebarSection label="Medical Intelligence" collapsed={isSidebarCollapsed} />
            <SidebarItem icon={<Activity />} label="Diagnostics" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} collapsed={isSidebarCollapsed} />
            <SidebarItem icon={<Brain />} label="Imaging Core" active={activeTab === 'imaging'} onClick={() => setActiveTab('imaging')} collapsed={isSidebarCollapsed} />
            <SidebarItem icon={<Layers />} label="Reasoning Chain" active={activeTab === 'reasoning'} onClick={() => setActiveTab('reasoning')} collapsed={isSidebarCollapsed} />
          </nav>

          <nav className="space-y-1">
            <SidebarSection label="Patient Records" collapsed={isSidebarCollapsed} />
            <SidebarItem icon={<History />} label="Temporal Memory" active={activeTab === 'memory'} onClick={() => setActiveTab('memory')} collapsed={isSidebarCollapsed} />
            <SidebarItem icon={<GitBranch />} label="Knowledge Graph" active={activeTab === 'graph'} onClick={() => setActiveTab('graph')} collapsed={isSidebarCollapsed} />
            <SidebarItem icon={<Clipboard />} label="EHR Integration" active={activeTab === 'ehr'} onClick={() => setActiveTab('ehr')} collapsed={isSidebarCollapsed} />
          </nav>
        </div>

        <div className="p-4 border-t border-white/5 space-y-2">
          <SidebarItem icon={<ShieldCheck className="text-emerald-500" />} label="HIPAA Vault" collapsed={isSidebarCollapsed} />
          <SidebarItem icon={<Settings />} label="System Config" collapsed={isSidebarCollapsed} />
          
          <div className="mt-4 p-4 bg-blue-500/5 rounded-xl border border-blue-500/10 hidden sm:block">
            {!isSidebarCollapsed ? (
              <>
                <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest mb-1">Compute Status</p>
                <div className="flex justify-between items-end">
                  <span className="text-xs text-slate-400">GPU Utilization</span>
                  <span className="text-xs font-mono font-bold text-white">42%</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                  <div className="w-[42%] h-full bg-blue-500" />
                </div>
              </>
            ) : (
              <div className="flex justify-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              </div>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative flex flex-col">
        {/* Header */}
        <header className="h-20 border-b border-white/5 bg-slate-950/30 backdrop-blur-md flex items-center justify-between px-10 sticky top-0 z-10">
          <div className="flex items-center gap-8">
            <div className="flex flex-col">
              <h1 className="text-lg font-bold text-white font-outfit">Patient Analysis Dashboard</h1>
              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                <span>Unit: Radiology-01</span>
                <span className="w-1 h-1 bg-slate-700 rounded-full" />
                <span>Node: US-EAST-CLINICAL-04</span>
              </div>
            </div>
            
            <div className="hidden lg:flex items-center gap-2 bg-white/5 px-4 py-2.5 rounded-xl border border-white/5 w-96 focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/50 transition-all">
              <Search className="w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Find patient, scan ID, or clinical sign..." 
                className="bg-transparent border-none outline-none text-sm w-full placeholder:text-slate-600"
              />
              <span className="text-[10px] text-slate-600 font-mono px-1.5 py-0.5 border border-white/10 rounded">⌘K</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex -space-x-2 mr-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center overflow-hidden">
                  <div className={`w-full h-full bg-gradient-to-br from-slate-${i*2}00 to-slate-${i*3}00`} />
                </div>
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-slate-950 bg-slate-900 flex items-center justify-center text-[10px] font-bold text-slate-500">
                +4
              </div>
            </div>

            <div className="h-10 w-px bg-white/5 mx-2" />

            <button className="relative p-2.5 hover:bg-white/5 rounded-xl transition-colors">
              <Bell className="w-5 h-5 text-slate-400" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[#020617]" />
            </button>

            <button className="flex items-center gap-3 pl-2 pr-1 py-1 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 transition-colors group">
              <div className="text-right">
                <p className="text-xs font-bold text-white group-hover:text-blue-400 transition-colors">Dr. Sarah Chen</p>
                <p className="text-[10px] text-slate-500">Radiology Chief</p>
              </div>
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500/20 to-indigo-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold">
                SC
              </div>
            </button>
          </div>
        </header>

        {/* Dashboard View */}
        <div className="p-10 space-y-10">
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              icon={<AlertTriangle className="text-red-500" />} 
              label="Critical Cases" 
              value="08" 
              trend="+2 vs prev hour"
              color="red"
            />
            <StatCard 
              icon={<Eye className="text-blue-500" />} 
              label="AI Reasoning" 
              value="124" 
              trend="98.2% Accuracy"
              color="blue"
            />
            <StatCard 
              icon={<Activity className="text-emerald-500" />} 
              label="System Health" 
              value="99.9%" 
              trend="Latency: 12ms"
              color="emerald"
            />
            <StatCard 
              icon={<Filter className="text-amber-500" />} 
              label="Queued Scans" 
              value="14" 
              trend="Avg wait: 4m"
              color="amber"
            />
          </div>

          <div className="grid grid-cols-12 gap-10">
            {/* Main Interactive Section */}
            <div className="col-span-12 xl:col-span-8 space-y-10">
              <section className="bg-slate-900/40 border border-white/5 rounded-[2rem] overflow-hidden backdrop-blur-sm">
                <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center border border-blue-500/20">
                      <Brain className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold font-outfit text-white">Active Case Analysis</h2>
                      <p className="text-sm text-slate-500">Case #44219 • Sarah J. Parker • Female, 42y</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 transition-colors rounded-xl text-xs font-bold text-white shadow-lg shadow-blue-600/20">
                      <Plus className="w-4 h-4" /> New Finding
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 transition-colors rounded-xl text-xs font-bold text-slate-300">
                      <Download className="w-4 h-4" /> Export DICOM
                    </button>
                  </div>
                </div>

                <div className="p-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div className="aspect-square bg-black rounded-3xl overflow-hidden border border-white/5 relative group cursor-crosshair">
                      <Image 
                        src="/xray.png" 
                        alt="X-Ray Analysis" 
                        fill
                        className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                      />
                      {/* Diagnostic HUD */}
                      <div className="absolute inset-0 p-6 pointer-events-none">
                        <div className="flex justify-between items-start h-full">
                          <div className="flex flex-col gap-1">
                            <div className="w-24 h-24 border border-blue-500/40 rounded-lg flex items-center justify-center bg-blue-500/10 backdrop-blur-sm">
                              <span className="text-[10px] text-blue-400 font-mono">ROI_01</span>
                            </div>
                            <div className="bg-slate-950/80 border border-white/10 rounded px-2 py-1 flex items-center gap-2 mt-2">
                              <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                              <span className="text-[9px] font-mono text-slate-300">Anomalous Opacity</span>
                            </div>
                          </div>
                          
                          <div className="flex flex-col gap-2 items-end">
                            <div className="p-3 bg-slate-950/80 backdrop-blur-xl border border-white/10 rounded-2xl">
                              <p className="text-[9px] text-slate-500 uppercase tracking-widest font-bold mb-1">Agent Confidence</p>
                              <p className="text-xl font-bold text-blue-400 font-mono">92.4%</p>
                            </div>
                            <div className="p-3 bg-slate-950/80 backdrop-blur-xl border border-white/10 rounded-2xl">
                              <p className="text-[9px] text-slate-500 uppercase tracking-widest font-bold mb-1">Scale</p>
                              <p className="text-sm font-bold text-white font-mono">1:0.42mm</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Tool Overlay */}
                      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 p-1.5 bg-slate-950/90 backdrop-blur-xl border border-white/10 rounded-2xl">
                        <ScanTool icon={<Maximize2 />} active />
                        <ScanTool icon={<Search />} />
                        <ScanTool icon={<Layers />} />
                        <div className="w-px h-4 bg-white/10 mx-1" />
                        <ScanTool icon={<Share2 />} />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-5 bg-white/[0.03] border border-white/5 rounded-2xl">
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Infiltrate Analysis</p>
                          <Activity className="w-3 h-3 text-blue-500" />
                        </div>
                        <p className="text-2xl font-bold text-white">Critical</p>
                        <p className="text-[10px] text-red-400 mt-1">Physician Action Required</p>
                      </div>
                      <div className="p-5 bg-white/[0.03] border border-white/5 rounded-2xl">
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Uncertainty Score</p>
                          <Thermometer className="w-3 h-3 text-emerald-500" />
                        </div>
                        <p className="text-2xl font-bold text-white">±1.2%</p>
                        <p className="text-[10px] text-emerald-400 mt-1">Model: Omega-V4-Med</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div className="space-y-4">
                      <h3 className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
                        <Zap className="w-3 h-3 text-amber-500" /> Distributed Reasoning Chain
                      </h3>
                      <div className="space-y-3">
                        <ReasoningStep 
                          agent="Vision_Agent_Alpha" 
                          time="14:22:01" 
                          text="Identified focal opacity in right lower lobe segment." 
                          status="success"
                        />
                        <ReasoningStep 
                          agent="Clinical_Context_Bot" 
                          time="14:22:04" 
                          text="Correlated with patient EHR: History of COPD exacerbation." 
                          status="success"
                        />
                        <ReasoningStep 
                          agent="Diagnosis_Generator" 
                          time="14:22:09" 
                          text="Executing differential diagnosis multi-step simulation." 
                          status="loading"
                        />
                        <ReasoningStep 
                          agent="Governance_Guard" 
                          time="Pending" 
                          text="Waiting for compliance verification." 
                          status="waiting"
                        />
                      </div>
                    </div>

                    <div className="bg-blue-500/[0.03] border border-blue-500/10 rounded-3xl p-6">
                      <div className="flex items-center justify-between mb-6">
                        <h4 className="text-sm font-bold text-white">AI Diagnostic Proposals</h4>
                        <span className="text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 font-mono">OMEGA_CONSENSUS</span>
                      </div>
                      <div className="space-y-5">
                        <DiagnosisBar label="Bacterial Pneumonia" confidence={88} color="blue" />
                        <DiagnosisBar label="Pulmonary Edema" confidence={42} color="slate" />
                        <DiagnosisBar label="Pleural Effusion" confidence={15} color="slate" />
                      </div>
                    </div>

                    <div className="p-6 bg-slate-950/40 rounded-3xl border border-white/5">
                      <p className="text-xs font-bold text-slate-400 mb-4 flex items-center gap-2">
                        <Activity className="w-4 h-4 text-emerald-500" /> Real-time Vitals Telemetry
                      </p>
                      <div className="h-40 w-full mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={MOCK_VITALS_DATA}>
                            <defs>
                              <linearGradient id="colorHeart" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <Tooltip 
                              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', fontSize: '10px' }}
                              itemStyle={{ color: '#f8fafc' }}
                            />
                            <Area type="monotone" dataKey="heartRate" stroke="#3b82f6" fillOpacity={1} fill="url(#colorHeart)" strokeWidth={2} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Recent Cases Table */}
              <section className="bg-slate-900/40 border border-white/5 rounded-[2rem] p-8 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-lg font-bold font-outfit text-white">Recent Clinical Cases</h3>
                    <p className="text-xs text-slate-500">Last 24 hours of autonomous reasoning</p>
                  </div>
                  <button className="text-xs font-bold text-blue-400 hover:bg-blue-500/10 px-3 py-1.5 rounded-lg border border-blue-500/20 transition-all">
                    View Archive
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-white/5">
                        <th className="pb-4 text-[10px] font-bold text-slate-600 uppercase tracking-widest">Patient</th>
                        <th className="pb-4 text-[10px] font-bold text-slate-600 uppercase tracking-widest">Modality</th>
                        <th className="pb-4 text-[10px] font-bold text-slate-600 uppercase tracking-widest">Status</th>
                        <th className="pb-4 text-[10px] font-bold text-slate-600 uppercase tracking-widest">Confidence</th>
                        <th className="pb-4 text-[10px] font-bold text-slate-600 uppercase tracking-widest">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      <TableRow name="Marcus Aurelius" id="#44101" type="CT Thorax" status="Analyzing" conf={94.2} />
                      <TableRow name="Elena Gilbert" id="#44105" type="MRI Brain" status="Critical" conf={82.1} />
                      <TableRow name="Hiroshi Tanaka" id="#44109" type="XR Chest" status="Verified" conf={99.8} />
                    </tbody>
                  </table>
                </div>
              </section>
            </div>

            {/* Sidebar Analytics */}
            <div className="col-span-12 xl:col-span-4 space-y-10">
              {/* Longitudinal Section */}
              <section className="bg-slate-900/40 border border-white/5 rounded-[2rem] p-8 space-y-8 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold font-outfit text-white flex items-center gap-2">
                    <History className="w-5 h-5 text-indigo-400" /> Temporal Progression
                  </h3>
                  <button className="text-xs text-blue-400 font-bold hover:underline flex items-center gap-1">
                    Full History <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="h-56 w-full mt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={MOCK_TRAJECTORY_DATA}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" />
                      <XAxis dataKey="month" hide />
                      <YAxis hide domain={[0, 100]} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', fontSize: '10px' }}
                      />
                      <Area type="monotone" dataKey="value" stroke="#6366f1" fill="#6366f115" strokeWidth={3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-6">
                  <TimelineStep 
                    date="Oct 2025" 
                    title="Normal Findings" 
                    desc="Baseline XR unremarkable. No pathology." 
                  />
                  <TimelineStep 
                    date="Jan 2026" 
                    title="Minor Opacity" 
                    desc="Subtle ground-glass appearance noted in LLL." 
                  />
                  <TimelineStep 
                    date="Now" 
                    title="Acute Consolidation" 
                    active
                    desc="Current 68% progression in RLL infiltrates." 
                  />
                </div>
              </section>

              {/* Emergency Alert Card */}
              <section className="bg-red-500/10 border border-red-500/20 rounded-[2rem] p-8 space-y-6 relative overflow-hidden group">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-500/10 rounded-full blur-3xl group-hover:bg-red-500/20 transition-all" />
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-500 rounded-2xl flex items-center justify-center shadow-xl shadow-red-500/20">
                    <AlertTriangle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">Emergency Triage</h4>
                    <p className="text-xs text-red-400/80 font-bold uppercase tracking-widest">Priority Level 1</p>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  System has identified a potential <span className="text-white font-bold underline decoration-red-500 underline-offset-4">septic progression risk</span>. Immediate clinical review of Case #44219 is advised.
                </p>
                <div className="flex flex-col gap-3">
                  <button className="w-full py-4 bg-red-500 hover:bg-red-600 transition-colors rounded-2xl text-sm font-bold text-white shadow-lg shadow-red-500/20">
                    Acknowledge & Escalate
                  </button>
                  <button className="w-full py-3 bg-white/5 hover:bg-white/10 transition-colors rounded-2xl text-xs font-bold text-slate-400">
                    Snooze Alert (5m)
                  </button>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function SidebarSection({ label, collapsed }: any) {
  if (collapsed) return <div className="h-4" />;
  return (
    <h3 className="px-4 text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em] mb-2 mt-4">
      {label}
    </h3>
  );
}

function SidebarItem({ icon, label, active = false, onClick, collapsed }: any) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group ${
        active 
          ? 'bg-blue-600/10 text-blue-400 border border-blue-500/10' 
          : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
      }`}
    >
      <span className={`transition-transform duration-300 group-hover:scale-110 ${active ? 'text-blue-400' : ''}`}>
        {React.cloneElement(icon, { size: 20 })}
      </span>
      {!collapsed && (
        <span className="text-sm font-semibold whitespace-nowrap">{label}</span>
      )}
      {active && !collapsed && (
        <div className="ml-auto w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
      )}
    </button>
  );
}

function StatCard({ icon, label, value, trend, color }: any) {
  const colorMap: any = {
    red: 'from-red-500/10 to-transparent border-red-500/10 hover:border-red-500/20',
    blue: 'from-blue-500/10 to-transparent border-blue-500/10 hover:border-blue-500/20',
    emerald: 'from-emerald-500/10 to-transparent border-emerald-500/10 hover:border-emerald-500/20',
    amber: 'from-amber-500/10 to-transparent border-amber-500/10 hover:border-amber-500/20',
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`p-6 rounded-[2rem] bg-gradient-to-br ${colorMap[color]} border backdrop-blur-sm transition-all group`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-slate-950/50 rounded-2xl border border-white/5 group-hover:border-white/10 transition-colors">
          {icon}
        </div>
        <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400" />
      </div>
      <h4 className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">{label}</h4>
      <p className="text-3xl font-bold text-white font-outfit">{value}</p>
      <p className="text-[10px] font-bold text-slate-600 mt-2 flex items-center gap-1 italic">
        {trend}
      </p>
    </motion.div>
  );
}

function ScanTool({ icon, active = false }: any) {
  return (
    <button className={`p-2 rounded-xl transition-all ${
      active 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
        : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
    }`}>
      {React.cloneElement(icon, { size: 16 })}
    </button>
  );
}

function ReasoningStep({ agent, time, text, status }: any) {
  return (
    <div className="flex gap-4 group">
      <div className="flex flex-col items-center">
        <div className={`w-2 h-2 rounded-full mt-1.5 ${
          status === 'success' ? 'bg-emerald-500' : status === 'loading' ? 'bg-blue-500 animate-pulse' : 'bg-slate-700'
        }`} />
        <div className="w-px flex-1 bg-white/5 my-1" />
      </div>
      <div className="pb-4 flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[10px] font-bold text-slate-400">{agent}</span>
          <span className="text-[9px] text-slate-600 font-mono">{time}</span>
        </div>
        <p className="text-[11px] text-slate-500 group-hover:text-slate-400 transition-colors">{text}</p>
      </div>
    </div>
  );
}

function DiagnosisBar({ label, confidence, color }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-end">
        <span className="text-xs font-bold text-slate-300">{label}</span>
        <span className="text-[10px] font-mono text-slate-500">{confidence}%</span>
      </div>
      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${confidence}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full rounded-full ${color === 'blue' ? 'bg-blue-500' : 'bg-slate-700'}`} 
        />
      </div>
    </div>
  );
}

function TimelineStep({ date, title, desc, active = false }: any) {
  return (
    <div className="flex gap-6 group cursor-default">
      <div className="flex flex-col items-center">
        <div className={`w-4 h-4 rounded-full border-4 border-[#020617] ring-1 ${
          active ? 'bg-indigo-500 ring-indigo-500/50' : 'bg-slate-800 ring-white/5'
        }`} />
        <div className="w-px flex-1 bg-white/5 my-2" />
      </div>
      <div className="pb-6">
        <p className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${active ? 'text-indigo-400' : 'text-slate-600'}`}>{date}</p>
        <h4 className={`text-sm font-bold mb-1 transition-colors ${active ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'}`}>{title}</h4>
        <p className="text-[11px] text-slate-500 leading-relaxed max-w-[200px]">{desc}</p>
      </div>
    </div>
  );
}

function TableRow({ name, id, type, status, conf }: any) {
  const statusColors: any = {
    Analyzing: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    Critical: 'text-red-400 bg-red-500/10 border-red-500/20',
    Verified: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  };

  return (
    <tr className="group hover:bg-white/[0.02] transition-colors">
      <td className="py-4">
        <p className="text-sm font-bold text-white">{name}</p>
        <p className="text-[10px] text-slate-500">{id}</p>
      </td>
      <td className="py-4 text-xs text-slate-300">{type}</td>
      <td className="py-4">
        <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${statusColors[status]}`}>
          {status}
        </span>
      </td>
      <td className="py-4 text-xs font-mono text-slate-400">{conf}%</td>
      <td className="py-4">
        <button className="p-2 hover:bg-white/5 rounded-lg text-slate-500 hover:text-white transition-all">
          <ChevronRight size={16} />
        </button>
      </td>
    </tr>
  );
}
