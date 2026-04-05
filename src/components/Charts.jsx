import { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { generateBalanceTrend, generateMonthlyData, CATEGORIES } from '../data/mockData';

const tip = n => `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits:0 }).format(n)}`;

const CTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:'var(--bg-card)', border:'1px solid var(--border-accent)', borderRadius:10, padding:'10px 14px' }}>
      <p style={{ color:'var(--text-muted)', fontSize:12, marginBottom:6 }}>{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color:p.color||'var(--text-primary)', fontSize:13, fontFamily:"'JetBrains Mono',monospace", fontWeight:500 }}>
          {p.name}: {tip(p.value)}
        </p>
      ))}
    </div>
  );
};

export function BalanceTrendChart() {
  const data = useMemo(() => generateBalanceTrend(), []);
  const ticks = data.filter((_, i) => i % 7 === 0).map(d => d.date);
  return (
    <div className="card p-5 fade-up" style={{ animationDelay:'0.2s' }}>
      <p className="text-sm font-semibold mb-4" style={{ color:'var(--text-primary)' }}>Balance Trend (30 days)</p>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data} margin={{ top:5, right:0, left:0, bottom:0 }}>
          <defs>
            <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#00d97e" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#00d97e" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false}/>
          <XAxis dataKey="date" ticks={ticks} tick={{ fontSize:11, fill:'var(--text-muted)' }} axisLine={false} tickLine={false}/>
          <YAxis tick={{ fontSize:11, fill:'var(--text-muted)' }} axisLine={false} tickLine={false}
            tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} width={52}/>
          <Tooltip content={<CTooltip/>}/>
          <Area type="monotone" dataKey="balance" name="Balance" stroke="#00d97e" strokeWidth={2} fill="url(#balGrad)" dot={false}/>
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function MonthlyBarChart() {
  const data = useMemo(() => generateMonthlyData(), []);
  return (
    <div className="card p-5 fade-up" style={{ animationDelay:'0.25s' }}>
      <p className="text-sm font-semibold mb-4" style={{ color:'var(--text-primary)' }}>Income vs Expenses (6 months)</p>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} barGap={4} margin={{ top:5, right:0, left:0, bottom:0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false}/>
          <XAxis dataKey="month" tick={{ fontSize:11, fill:'var(--text-muted)' }} axisLine={false} tickLine={false}/>
          <YAxis tick={{ fontSize:11, fill:'var(--text-muted)' }} axisLine={false} tickLine={false}
            tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} width={52}/>
          <Tooltip content={<CTooltip/>}/>
          <Bar dataKey="income"   name="Income"   fill="#00d97e" radius={[4,4,0,0]} maxBarSize={28}/>
          <Bar dataKey="expenses" name="Expenses" fill="#ff5c7c" radius={[4,4,0,0]} maxBarSize={28}/>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SpendingPieChart() {
  const { categoryTotals } = useApp();
  const data = Object.entries(categoryTotals)
    .map(([name, value]) => ({ name, value, color: CATEGORIES[name]?.color || '#888' }))
    .sort((a, b) => b.value - a.value).slice(0, 6);
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <div className="card p-5 fade-up" style={{ animationDelay:'0.3s' }}>
      <p className="text-sm font-semibold mb-4" style={{ color:'var(--text-primary)' }}>Spending Breakdown</p>
      <div className="flex gap-4 items-center">
        <div style={{ flexShrink:0 }}>
          <ResponsiveContainer width={140} height={140}>
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={38} outerRadius={62} dataKey="value" paddingAngle={2}>
                {data.map((d, i) => <Cell key={i} fill={d.color}/>)}
              </Pie>
              <Tooltip formatter={v => tip(v)}
                contentStyle={{ background:'var(--bg-card)', border:'1px solid var(--border-accent)', borderRadius:10 }}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 flex flex-col gap-2 min-w-0">
          {data.map(d => (
            <div key={d.name} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background:d.color }}/>
              <span className="text-xs flex-1 truncate" style={{ color:'var(--text-secondary)' }}>
                {CATEGORIES[d.name]?.icon} {d.name}
              </span>
              <span className="text-xs font-medium" style={{ fontFamily:"'JetBrains Mono',monospace", color:'var(--text-primary)' }}>
                {total > 0 ? Math.round((d.value/total)*100) : 0}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
