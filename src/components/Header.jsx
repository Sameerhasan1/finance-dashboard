import { useApp } from '../context/AppContext';
import { LayoutDashboard, ArrowLeftRight, Lightbulb, Sun, Moon, Shield, Eye } from 'lucide-react';

const NAV = [
  { id:'dashboard',    label:'Dashboard',    icon:LayoutDashboard },
  { id:'transactions', label:'Transactions', icon:ArrowLeftRight },
  { id:'insights',     label:'Insights',     icon:Lightbulb },
];

export default function Header() {
  const { state, dispatch } = useApp();
  return (
    <>
      {/* Mobile topbar */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 sticky top-0 z-30"
        style={{ background:'var(--bg-card)', borderBottom:'1px solid var(--border)' }}>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-sm"
            style={{ background:'var(--green)', color:'#0b0d14' }}>₹</div>
          <span className="font-bold" style={{ fontFamily:"'Playfair Display',serif", fontSize:16, color:'var(--text-primary)' }}>FinTrack</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={()=>dispatch({type:'SET_ROLE',payload:state.role==='admin'?'viewer':'admin'})}
            className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-full font-medium"
            style={{ background:'var(--green-dim)', color:'var(--green)' }}>
            {state.role==='admin'?<Shield size={11}/>:<Eye size={11}/>} {state.role}
          </button>
          <button onClick={()=>dispatch({type:'SET_THEME',payload:state.theme==='dark'?'light':'dark'})}
            className="p-2 rounded-xl" style={{ background:'var(--bg-primary)', color:'var(--text-secondary)' }}>
            {state.theme==='dark'?<Sun size={16}/>:<Moon size={16}/>}
          </button>
        </div>
      </header>
      {/* Mobile bottom nav */}
      <nav className="md:hidden mobile-nav">
        {NAV.map(({ id, label, icon:Icon })=>(
          <button key={id} onClick={()=>dispatch({type:'SET_TAB',payload:id})}
            className="flex-1 flex flex-col items-center gap-1 py-1 text-xs font-medium transition-all"
            style={{ color:state.activeTab===id?'var(--green)':'var(--text-muted)' }}>
            <Icon size={18}/><span>{label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
