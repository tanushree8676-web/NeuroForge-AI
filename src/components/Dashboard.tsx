import React from "react";
import { motion } from "motion/react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from "recharts";
import { 
  Zap, 
  MessageSquare, 
  Code2, 
  FileText, 
  TrendingUp, 
  CreditCard,
  LayoutDashboard,
  Settings,
  Bell,
  Sparkles
} from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { NAV_LINKS, ROUTES } from "../constants";

const data = [
  { name: "Mon", usage: 400, credits: 240 },
  { name: "Tue", usage: 300, credits: 139 },
  { name: "Wed", usage: 600, credits: 980 },
  { name: "Thu", usage: 800, credits: 390 },
  { name: "Fri", usage: 500, credits: 480 },
  { name: "Sat", usage: 900, credits: 380 },
  { name: "Sun", usage: 700, credits: 430 },
];

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-primary-bg overflow-hidden text-slate-200">
      {/* Sidebar - Shared pattern */}
      <aside className="hidden lg:flex w-64 flex-col border-r border-white/5 glass-panel">
        <div className="p-6 flex items-center gap-2">
          <Logo className="w-8 h-8" />
          <span className="font-bold text-lg">NeuroForge</span>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-2">
          {NAV_LINKS.map(link => (
            <a 
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors text-sm font-medium ${
                link.href === ROUTES.DASHBOARD ? "bg-white/5 text-white" : "text-slate-400"
              }`}
            >
               {link.label === "Dashboard" && <LayoutDashboard className="w-5 h-5" />}
               {link.label === "AI Chat" && <MessageSquare className="w-5 h-5" />}
               {link.label === "Content Studio" && <FileText className="w-5 h-5" />}
               {link.label === "Code Engine" && <Code2 className="w-5 h-5" />}
               {link.label}
            </a>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-white/5">
           <a href={ROUTES.BILLING} className="flex items-center gap-3 p-3 text-slate-400 hover:text-white transition-colors text-sm">
              <CreditCard className="w-5 h-5" />
              Billing
           </a>
           <a href={ROUTES.SETTINGS} className="flex items-center gap-3 p-3 text-slate-400 hover:text-white transition-colors text-sm">
              <Settings className="w-5 h-5" />
              Settings
           </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-primary-bg/50 px-8 py-8">
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Neural Overview</h1>
            <p className="text-slate-500">Welcome back, Operative. Your AI modules are online.</p>
          </div>
          <div className="flex gap-4">
             <button className="relative p-2 glass-panel rounded-xl hover:bg-white/10 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-accent-cyan rounded-full" />
             </button>
             <div className="flex items-center gap-3 p-2 pr-4 glass-panel rounded-xl">
                <div className="w-8 h-8 rounded-full bg-accent-purple/20 flex items-center justify-center text-accent-purple font-bold text-xs">NU</div>
                <div className="text-sm font-bold">Neural User</div>
             </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
           {[
             { label: "Total Usage", value: "12,450", icon: Zap, color: "text-accent-cyan", bg: "bg-accent-cyan/10" },
             { label: "Avg Response", value: "1.2s", icon: TrendingUp, color: "text-accent-purple", bg: "bg-accent-purple/10" },
             { label: "AI Messages", value: "1,204", icon: MessageSquare, color: "text-accent-lavender", bg: "bg-accent-lavender/10" },
             { label: "Balance (₹)", value: "₹ 2,400", icon: Sparkles, color: "text-accent-blue", bg: "bg-accent-blue/10" }
           ].map((stat, i) => (
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               key={stat.label} 
               className="glass-panel p-6 rounded-3xl"
             >
                <div className="flex items-center justify-between mb-4">
                   <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                      <stat.icon className="w-6 h-6" />
                   </div>
                   <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">+12%</span>
                </div>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">{stat.label}</div>
             </motion.div>
           ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 glass-panel p-8 rounded-3xl min-h-[400px]">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold">Neural Activity</h3>
                <select className="bg-white/5 border border-white/10 rounded-lg text-xs font-bold px-3 py-1 color-white">
                   <option className="bg-primary-bg">Last 7 Days</option>
                   <option className="bg-primary-bg">Last 30 Days</option>
                </select>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#0F172A", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px" }}
                        itemStyle={{ color: "#fff" }}
                      />
                      <Area type="monotone" dataKey="usage" stroke="#8B5CF6" strokeWidth={3} fillOpacity={1} fill="url(#colorUsage)" />
                   </AreaChart>
                </ResponsiveContainer>
              </div>
           </div>

           <div className="glass-panel p-8 rounded-3xl">
              <h3 className="text-xl font-bold mb-8">Recent Operations</h3>
              <div className="space-y-6">
                 {[
                   { label: "Blog Strategy", time: "2m ago", icon: FileText, color: "text-accent-cyan" },
                   { label: "React Refactor", time: "1h ago", icon: Code2, color: "text-accent-purple" },
                   { label: "Market Research", time: "4h ago", icon: MessageSquare, color: "text-accent-blue" },
                   { label: "Social Copy", time: "Yesterday", icon: FileText, color: "text-accent-lavender" },
                 ].map((op, i) => (
                   <div key={i} className="flex gap-4 items-center group cursor-pointer">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center transition-colors group-hover:bg-white/10">
                         <op.icon className={`w-5 h-5 ${op.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                         <div className="text-sm font-bold truncate group-hover:text-white transition-colors">{op.label}</div>
                         <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">{op.time}</div>
                      </div>
                   </div>
                 ))}
              </div>
              <Button variant="ghost" size="sm" className="w-full mt-8 border-t border-white/5 rounded-none rounded-b-xl pt-4">View Full History</Button>
           </div>
        </div>
      </main>
    </div>
  );
}
