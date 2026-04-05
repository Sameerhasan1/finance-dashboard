import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/mockData';
import { BalanceTrendChart, MonthlyBarChart, SpendingPieChart } from '../components/Charts';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';

const fmt  = n => new Intl.NumberFormat('en-IN',{ style:'currency', currency:'INR', maximumFractionDigits:0 }).format(n);
const fmtD = d => new Date(d).toLocaleDateString('en-IN',{ month:'short', day:'numeric' });

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening';
}

function SummaryCards() {
  const { income, expenses, balance } = useApp();
  const sr = income > 0 ? Math.round((balance/income)*100) : 0;
  const cards = [
    { label:'Total Balance',  value:fmt(balance),  sub:`${sr}% savings rate`, icon:Wallet,      color:'var(--green)', bg:'var(--green-dim)' },
    { label:'Total Income',   value:fmt(income),   sub:'All time',            icon:TrendingUp,  color:'#4c9aff',      bg:'rgba(76,154,255,.12)' },
    { label:'Total Expenses', value:fmt(expenses), sub:'All time',            icon:TrendingDown, color:'var(--red)',   bg:'var(--red-dim)' },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((c,i) => (
        <div key={c.label} className="card p-5 fade-up" style={{ animationDelay:`${i*0.08}s` }}>
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background:c.bg }}>
              <c.icon size={18} style={{ color:c.color }}/>
            </div>
            {i===0 && <span className="text-xs font-medium px-2 py-1 rounded-full" style={{ background:'var(--green-dim)', color:'var(--green)' }}>Active</span>}
          </div>
          <p className="text-xs font-medium mb-1" style={{ color:'var(--text-muted)' }}>{c.label}</p>
          <p className="text-2xl font-bold mb-1" style={{ fontFamily:"'JetBrains Mono',monospace", color:c.color }}>{c.value}</p>
          <p className="text-xs" style={{ color:'var(--text-muted)' }}>{c.sub}</p>
        </div>
      ))}
    </div>
  );
}

export default function Dashboard() {
  const { state, dispatch } = useApp();
  const recent = [...state.transactions].sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,5);
  return (
    <div className="flex flex-col gap-6">
      <div className="fade-up">
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:26, fontWeight:700, color:'var(--text-primary)' }}>
          Good {greeting()}, {state.role==='admin' ? 'Admin' : 'Viewer'} 👋
        </h1>
        <p className="text-sm mt-1" style={{ color:'var(--text-muted)' }}>
          {new Date().toLocaleDateString('en-IN',{ weekday:'long', year:'numeric', month:'long', day:'numeric' })}
        </p>
      </div>
      <SummaryCards/>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <BalanceTrendChart/>
        <MonthlyBarChart/>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SpendingPieChart/>
        <div className="card p-5 fade-up" style={{ animationDelay:'0.35s' }}>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold" style={{ color:'var(--text-primary)' }}>Recent Transactions</p>
            <button onClick={() => dispatch({ type:'SET_TAB', payload:'transactions' })}
              className="text-xs font-medium" style={{ color:'var(--green)' }}>View all →</button>
          </div>
          <div className="flex flex-col gap-3">
            {recent.map(tx => (
              <div key={tx.id} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0"
                  style={{ background:'var(--bg-primary)' }}>
                  {CATEGORIES[tx.category]?.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate" style={{ color:'var(--text-primary)' }}>{tx.title}</p>
                  <p className="text-xs" style={{ color:'var(--text-muted)' }}>{tx.category} · {fmtD(tx.date)}</p>
                </div>
                <span className="text-sm font-semibold flex-shrink-0"
                  style={{ fontFamily:"'JetBrains Mono',monospace", color:tx.type==='income'?'var(--green)':'var(--red)' }}>
                  {tx.type==='income'?'+':'-'}{fmt(tx.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
