import { useApp } from '../context/AppContext';
import { LayoutDashboard, ArrowLeftRight, Lightbulb, Sun, Moon, Shield, Eye } from 'lucide-react';

const NAV = [
  { id:'dashboard',    label:'Dashboard',    icon:LayoutDashboard },
  { id:'transactions', label:'Transactions', icon:ArrowLeftRight },
  { id:'insights',     label:'Insights',     icon:Lightbulb },
];

export default function Sidebar() {
  const { state, dispatch } = useApp();
  return (
    <aside className="hidden md:flex flex-col h-screen sticky top-0 p-4 gap-2"
      style={{ background:'var(--bg-card)', borderRight:'1px solid var(--border)', width:220, flexShrink:0 }}>
      {/* Logo */}
      <div className="flex items-center gap-2 px-2 py-3 mb-2">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm"
          style={{ background:'var(--green)', color:'#0b0d14' }}>₹</div>
        <span className="font-bold" style={{ fontFamily:"'Playfair Display',serif", fontSize:17, color:'var(--text-primary)' }}>FinTrack</span>
      </div>
      {/* Nav */}
      <nav className="flex flex-col gap-1 flex-1">
        {NAV.map(({ id, label, icon:Icon }) => (
          <button key={id} onClick={()=>dispatch({type:'SET_TAB',payload:id})}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-left transition-all"
            style={{ background:state.activeTab===id?'var(--green-dim)':'transparent', color:state.activeTab===id?'var(--green)':'var(--text-secondary)' }}>
            <Icon size={16}/>{label}
          </button>
        ))}
      </nav>
      {/* Role + theme */}
      <div style={{ borderTop:'1px solid var(--border)', paddingTop:12 }}>
        <p className="text-xs px-2 mb-2" style={{ color:'var(--text-muted)' }}>SWITCH ROLE</p>
        <div className="flex gap-1 p-1 rounded-xl mb-1" style={{ background:'var(--bg-primary)' }}>
          {['admin','viewer'].map(r=>(
            <button key={r} onClick={()=>dispatch({type:'SET_ROLE',payload:r})}
              className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium capitalize transition-all"
              style={{ background:state.role===r?'var(--bg-card)':'transparent', color:state.role===r?'var(--text-primary)':'var(--text-muted)', boxShadow:state.role===r?'0 1px 4px rgba(0,0,0,.2)':'none' }}>
              {r==='admin'?<Shield size={11}/>:<Eye size={11}/>}{r}
            </button>
          ))}
        </div>
        <button onClick={()=>dispatch({type:'SET_THEME',payload:state.theme==='dark'?'light':'dark'})}
          className="flex items-center gap-2 w-full px-3 py-2.5 rounded-xl text-sm transition-all"
          style={{ color:'var(--text-secondary)' }}>
          {state.theme==='dark'?<Sun size={15}/>:<Moon size={15}/>}
          {state.theme==='dark'?'Light Mode':'Dark Mode'}
        </button>
      </div>
    </aside>
  );
}
