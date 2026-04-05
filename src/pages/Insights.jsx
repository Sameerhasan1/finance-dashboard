import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES, generateMonthlyData } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Award, AlertTriangle, Zap } from 'lucide-react';

const fmt   = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
const fmtS  = n => `₹${n>=1000?(n/1000).toFixed(1)+'k':n}`;

const CTooltip = ({ active, payload, label }) => {
  if (!active||!payload?.length) return null;
  return (
    <div style={{ background:'var(--bg-card)', border:'1px solid var(--border-accent)', borderRadius:10, padding:'10px 14px' }}>
      <p style={{ color:'var(--text-muted)', fontSize:12, marginBottom:6 }}>{label}</p>
      {payload.map(p=>(
        <p key={p.name} style={{ color:p.color||'var(--text-primary)', fontSize:13, fontFamily:"'JetBrains Mono',monospace", fontWeight:500 }}>
          {p.name}: {fmtS(p.value)}
        </p>
      ))}
    </div>
  );
};

export default function Insights() {
  const { income, expenses, balance, categoryTotals, topCategory } = useApp();
  const monthly = useMemo(()=>generateMonthlyData(),[]);
  const catData = Object.entries(categoryTotals)
    .map(([name,value])=>({name,value,icon:CATEGORIES[name]?.icon,color:CATEGORIES[name]?.color}))
    .sort((a,b)=>b.value-a.value);
  const totalExp = catData.reduce((s,c)=>s+c.value,0);
  const last2    = monthly.slice(-2);
  const expDiff  = last2.length===2 ? last2[1].expenses-last2[0].expenses : 0;
  const expPct   = last2.length===2 ? Math.abs(Math.round((expDiff/last2[0].expenses)*100)) : 0;
  const sr       = income>0 ? Math.round((balance/income)*100) : 0;

  const insights = [
    {
      icon: Award, color:'var(--green)', bg:'var(--green-dim)',
      title:'Top Spending Category',
      desc: topCategory
        ? `${CATEGORIES[topCategory[0]]?.icon} ${topCategory[0]} is your biggest spend — ${Math.round((topCategory[1]/totalExp)*100)}% of total expenses`
        : 'No expense data yet.',
    },
    {
      icon: expDiff>0?TrendingUp:TrendingDown,
      color: expDiff>0?'var(--red)':'var(--green)',
      bg:    expDiff>0?'var(--red-dim)':'var(--green-dim)',
      title:'Monthly Expense Trend',
      desc: expDiff!==0
        ? `Expenses ${expDiff>0?'increased':'decreased'} by ${expPct}% compared to last month`
        : 'Expenses are stable month over month.',
    },
    {
      icon:Zap, color:'#fbbf24', bg:'rgba(251,191,36,.12)',
      title:'Savings Rate',
      desc:`You're saving ${sr}% of income — ${sr>=20?'excellent! Keep it up 🎉':'aim for at least 20% to build wealth faster.'}`,
    },
    {
      icon:AlertTriangle, color:'var(--orange)', bg:'rgba(249,115,22,.12)',
      title:'Spending Alert',
      desc: catData[0]
        ? `Watch out — ${CATEGORIES[catData[0].name]?.icon} ${catData[0].name} costs ${fmt(catData[0].value)} total.`
        : 'No alerts at this time.',
    },
  ];

  const avgIncome  = monthly.length ? Math.round(monthly.reduce((s,m)=>s+m.income,0)/monthly.length) : 0;
  const avgExpense = monthly.length ? Math.round(monthly.reduce((s,m)=>s+m.expenses,0)/monthly.length) : 0;
  const avgSavings = avgIncome - avgExpense;

  return (
    <div className="flex flex-col gap-6">
      <div className="fade-up">
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:24, fontWeight:700, color:'var(--text-primary)' }}>Insights</h1>
        <p className="text-sm mt-0.5" style={{ color:'var(--text-muted)' }}>Patterns and observations from your data</p>
      </div>

      {/* Insight cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {insights.map((ins,i)=>(
          <div key={ins.title} className="card p-5 fade-up flex gap-4 items-start" style={{ animationDelay:`${i*0.07}s` }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background:ins.bg }}>
              <ins.icon size={18} style={{ color:ins.color }}/>
            </div>
            <div>
              <p className="text-sm font-semibold mb-1" style={{ color:'var(--text-primary)' }}>{ins.title}</p>
              <p className="text-sm leading-relaxed" style={{ color:'var(--text-secondary)' }}>{ins.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Category bars */}
      <div className="card p-5 fade-up" style={{ animationDelay:'0.3s' }}>
        <p className="text-sm font-semibold mb-5" style={{ color:'var(--text-primary)' }}>Spending by Category</p>
        {catData.length===0 ? (
          <p className="text-sm text-center py-8" style={{ color:'var(--text-muted)' }}>No expense data yet.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {catData.map(cat=>{
              const pct = totalExp>0 ? (cat.value/totalExp)*100 : 0;
              return (
                <div key={cat.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm" style={{ color:'var(--text-secondary)' }}>{cat.icon} {cat.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs" style={{ color:'var(--text-muted)' }}>{pct.toFixed(1)}%</span>
                      <span className="text-sm font-semibold"
                        style={{ fontFamily:"'JetBrains Mono',monospace", color:'var(--text-primary)', minWidth:70, textAlign:'right' }}>
                        {fmt(cat.value)}
                      </span>
                    </div>
                  </div>
                  <div style={{ height:6, background:'var(--border)', borderRadius:3, overflow:'hidden' }}>
                    <div style={{ width:`${pct}%`, height:'100%', background:cat.color, borderRadius:3, transition:'width .8s cubic-bezier(.4,0,.2,1)' }}/>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Monthly comparison */}
      <div className="card p-5 fade-up" style={{ animationDelay:'0.35s' }}>
        <p className="text-sm font-semibold mb-4" style={{ color:'var(--text-primary)' }}>Monthly Comparison</p>
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[['Avg Income',avgIncome,'var(--green)'],['Avg Expense',avgExpense,'var(--red)'],['Avg Savings',avgSavings,'#4c9aff']].map(([l,v,c])=>(
            <div key={l} className="text-center p-3 rounded-xl" style={{ background:'var(--bg-primary)' }}>
              <p className="text-xs mb-1" style={{ color:'var(--text-muted)' }}>{l}</p>
              <p className="text-sm font-bold" style={{ fontFamily:"'JetBrains Mono',monospace", color:c }}>{fmtS(v)}</p>
            </div>
          ))}
        </div>
        {monthly.length===0 ? (
          <p className="text-sm text-center py-4" style={{ color:'var(--text-muted)' }}>Not enough data.</p>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthly} barGap={3} margin={{ top:0,right:0,left:0,bottom:0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false}/>
              <XAxis dataKey="month" tick={{ fontSize:11, fill:'var(--text-muted)' }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fontSize:11, fill:'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={v=>fmtS(v)} width={52}/>
              <Tooltip content={<CTooltip/>}/>
              <Bar dataKey="income"   name="Income"   fill="#00d97e" radius={[4,4,0,0]} maxBarSize={24}/>
              <Bar dataKey="expenses" name="Expenses" fill="#ff5c7c" radius={[4,4,0,0]} maxBarSize={24}/>
              <Bar dataKey="balance"  name="Savings"  fill="#4c9aff" radius={[4,4,0,0]} maxBarSize={24}/>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
