import React from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

const data = [
  { name: "Jan", clicks: 10, conv: 5, roas: 100, cost: 5 },
  { name: "Feb", clicks: 30, conv: 20, roas: 300, cost: 15 },
  { name: "Mar", clicks: 45, conv: 35, roas: 450, cost: 25 },
  { name: "Apr", clicks: 70, conv: 60, roas: 650, cost: 40 },
  { name: "May", clicks: 60, conv: 50, roas: 550, cost: 35 },
  { name: "Jun", clicks: 40, conv: 30, roas: 400, cost: 20 },
  { name: "Jul", clicks: 50, conv: 40, roas: 480, cost: 28 },
  { name: "Aug", clicks: 80, conv: 70, roas: 754, cost: 45 },
  { name: "Sep", clicks: 65, conv: 55, roas: 600, cost: 38 },
  { name: "Oct", clicks: 90, conv: 80, roas: 720, cost: 50 },
  { name: "Nov", clicks: 75, conv: 65, roas: 680, cost: 42 },
  { name: "Dec", clicks: 55, conv: 45, roas: 500, cost: 30 },
];

export const DashboardMockup = () => {
  return (
    <div className="w-full bg-[#1e1e2d] rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
      {/* Top Bar */}
      <div className="px-6 py-4 border-b border-white/5 bg-[#1a1a27] flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-blue-500" />
          </div>
          <span className="text-xs font-bold text-white/60 uppercase tracking-widest">All campaigns</span>
        </div>
        <div className="flex items-center gap-4 text-[10px] text-white/40 font-bold uppercase tracking-widest">
          <span>9 Jan 2025 - 31 Mar 2026</span>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4">
        <div className="p-6 border-r border-b border-white/5 bg-blue-600/10">
          <div className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            Clicks
          </div>
          <div className="text-3xl font-display font-black text-white">342k</div>
        </div>
        <div className="p-6 border-r border-b border-white/5 bg-red-600/10">
          <div className="text-[10px] font-black text-red-400 uppercase tracking-widest mb-2 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
            Conv. value
          </div>
          <div className="text-3xl font-display font-black text-white">663k</div>
        </div>
        <div className="p-6 border-r border-b border-white/5 bg-amber-500/10 relative overflow-hidden">
          <div className="absolute inset-0 border-2 border-amber-500/30 animate-pulse rounded-none pointer-events-none" />
          <div className="text-[10px] font-black text-amber-400 uppercase tracking-widest mb-2 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            Actual ROAS
          </div>
          <div className="text-3xl font-display font-black text-amber-400">754.05%</div>
        </div>
        <div className="p-6 border-b border-white/5 bg-emerald-600/10">
          <div className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-2 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Cost
          </div>
          <div className="text-3xl font-display font-black text-white">RM88k</div>
        </div>
      </div>

      {/* Chart Area */}
      <div className="p-6 h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
            <XAxis 
              dataKey="name" 
              stroke="#ffffff20" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              dy={10}
            />
            <YAxis hide />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1a1a27', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
              itemStyle={{ fontSize: '10px', fontWeight: 'bold' }}
            />
            <Line type="monotone" dataKey="clicks" stroke="#3b82f6" strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="conv" stroke="#ef4444" strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="roas" stroke="#f59e0b" strokeWidth={4} dot={true} r={4} fill="#f59e0b" />
            <Line type="monotone" dataKey="cost" stroke="#10b981" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Footer Info */}
      <div className="px-6 py-3 border-t border-white/5 bg-[#1a1a27]/50 flex items-center justify-between">
        <span className="text-[9px] font-bold text-white/20 uppercase tracking-widest">Google AI is experimental. Terms</span>
        <div className="flex gap-4">
          <div className="w-2 h-2 rounded-full bg-white/10" />
          <div className="w-2 h-2 rounded-full bg-white/10" />
        </div>
      </div>
    </div>
  );
};
