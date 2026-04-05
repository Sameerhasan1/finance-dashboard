import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/mockData';
import TransactionModal from '../components/TransactionModal';
import { Search, Plus, Trash2, Pencil, Download, X } from 'lucide-react';

const fmt  = n => new Intl.NumberFormat('en-IN',{ style:'currency', currency:'INR', maximumFractionDigits:0 }).format(n);
const fmtD = d => new Date(d).toLocaleDateString('en-IN',{ month:'short', day:'numeric', year:'numeric' });
const ALL_CATS = Object.keys(CATEGORIES);

function exportCSV(rows) {
  const hdr = ['Date','Title','Category','Type','Amount','Note'];
  const data = rows.map(t=>[t.date, t.title, t.category, t.type, t.amount, t.note||'']);
  const csv = [hdr,...data].map(r=>r.map(v=>`"${v}"`).join(',')).join('\n');
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
  a.download='transactions.csv'; a.click();
}
function exportJSON(rows) {
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([JSON.stringify(rows,null,2)],{type:'application/json'}));
  a.download='transactions.json'; a.click();
}

export default function Transactions() {
  const { state, dispatch, filtered } = useApp();
  const { filters } = state;
  const [modal,       setModal]       = useState(null);
  const [deleteTx,    setDeleteTx]    = useState(null);
  const [showExport,  setShowExport]  = useState(false);
  const isAdmin = state.role === 'admin';
  const sf = obj => dispatch({ type:'SET_FILTER', payload:obj });

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between fade-up">
        <div>
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:24, fontWeight:700, color:'var(--text-primary)' }}>Transactions</h1>
          <p className="text-sm mt-0.5" style={{ color:'var(--text-muted)' }}>{filtered.length} of {state.transactions.length} records</p>
        </div>
        <div className="flex gap-2">
          {/* Export */}
          <div className="relative">
            <button onClick={()=>setShowExport(v=>!v)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium"
              style={{ background:'var(--bg-card)', border:'1px solid var(--border)', color:'var(--text-secondary)' }}>
              <Download size={14}/> Export
            </button>
            {showExport && (
              <div className="absolute right-0 top-full mt-1 rounded-xl overflow-hidden z-20"
                style={{ background:'var(--bg-card)', border:'1px solid var(--border-accent)', minWidth:130, boxShadow:'0 8px 28px rgba(0,0,0,.35)' }}>
                {[['CSV', ()=>exportCSV(filtered)], ['JSON', ()=>exportJSON(filtered)]].map(([lbl,fn])=>(
                  <button key={lbl} onClick={()=>{fn();setShowExport(false);}}
                    className="w-full px-4 py-2.5 text-sm text-left"
                    style={{ color:'var(--text-secondary)' }}
                    onMouseEnter={e=>e.currentTarget.style.background='var(--bg-hover)'}
                    onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                    Export {lbl}
                  </button>
                ))}
              </div>
            )}
          </div>
          {isAdmin && (
            <button onClick={()=>setModal('add')}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold"
              style={{ background:'var(--green)', color:'#0b0d14' }}>
              <Plus size={15}/> Add
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-col gap-3 fade-up" style={{ animationDelay:'0.05s' }}>
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color:'var(--text-muted)' }}/>
          <input value={filters.search} onChange={e=>sf({search:e.target.value})}
            placeholder="Search transactions..." style={{ paddingLeft:36 }}/>
        </div>
        <div className="flex flex-wrap gap-2">
          {['all','income','expense'].map(t=>(
            <button key={t} onClick={()=>sf({type:t})} className="pill capitalize"
              style={filters.type===t?{borderColor:'var(--green)',color:'var(--green)',background:'var(--green-dim)'}:{}}>
              {t==='all'?'All Types':t}
            </button>
          ))}
          <div className="w-px" style={{ background:'var(--border)' }}/>
          {[['all','All time'],['7d','7 days'],['30d','30 days'],['90d','90 days']].map(([v,l])=>(
            <button key={v} onClick={()=>sf({dateRange:v})} className="pill"
              style={filters.dateRange===v?{borderColor:'var(--green)',color:'var(--green)',background:'var(--green-dim)'}:{}}>
              {l}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <select value={filters.category} onChange={e=>sf({category:e.target.value})} style={{ flex:1 }}>
            <option value="all">All categories</option>
            {ALL_CATS.map(c=><option key={c} value={c}>{CATEGORIES[c]?.icon} {c}</option>)}
          </select>
          <select value={filters.sort} onChange={e=>sf({sort:e.target.value})} style={{ flex:1 }}>
            <option value="date-desc">Newest first</option>
            <option value="date-asc">Oldest first</option>
            <option value="amount-desc">Highest amount</option>
            <option value="amount-asc">Lowest amount</option>
          </select>
          {(filters.type!=='all'||filters.category!=='all'||filters.search||filters.dateRange!=='all') && (
            <button onClick={()=>dispatch({type:'RESET_FILTERS'})}
              className="flex items-center gap-1 px-3 rounded-xl text-sm font-medium"
              style={{ background:'var(--red-dim)', color:'var(--red)', border:'1px solid var(--red)', whiteSpace:'nowrap' }}>
              <X size={13}/> Clear
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden fade-up" style={{ animationDelay:'0.1s' }}>
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <span style={{ fontSize:40 }}>🔍</span>
            <p style={{ color:'var(--text-secondary)' }}>No transactions match your filters</p>
            <button onClick={()=>dispatch({type:'RESET_FILTERS'})} style={{ color:'var(--green)', fontSize:14 }}>Clear filters</button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table style={{ width:'100%', borderCollapse:'collapse' }}>
              <thead>
                <tr style={{ borderBottom:'1px solid var(--border)' }}>
                  {['Date','Title','Category','Type','Amount', ...(isAdmin?['Actions']:[])].map(h=>(
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold"
                      style={{ color:'var(--text-muted)', whiteSpace:'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((tx,i) => (
                  <tr key={tx.id} className="fade-up" style={{ borderBottom:'1px solid var(--border)', animationDelay:`${i*0.015}s` }}
                    onMouseEnter={e=>e.currentTarget.style.background='var(--bg-hover)'}
                    onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                    <td className="px-4 py-3 text-sm" style={{ color:'var(--text-muted)', whiteSpace:'nowrap' }}>{fmtD(tx.date)}</td>
                    <td className="px-4 py-3">
                      <p className="text-sm font-medium" style={{ color:'var(--text-primary)' }}>{tx.title}</p>
                      {tx.note && <p className="text-xs mt-0.5" style={{ color:'var(--text-muted)' }}>{tx.note}</p>}
                    </td>
                    <td className="px-4 py-3 text-sm" style={{ color:'var(--text-secondary)' }}>
                      {CATEGORIES[tx.category]?.icon} {tx.category}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full capitalize"
                        style={{ background:tx.type==='income'?'var(--green-dim)':'var(--red-dim)', color:tx.type==='income'?'var(--green)':'var(--red)' }}>
                        {tx.type}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-semibold"
                        style={{ fontFamily:"'JetBrains Mono',monospace", color:tx.type==='income'?'var(--green)':'var(--red)' }}>
                        {tx.type==='income'?'+':'-'}{fmt(tx.amount)}
                      </span>
                    </td>
                    {isAdmin && (
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          <button onClick={()=>setModal(tx)} className="p-1.5 rounded-lg"
                            style={{ color:'var(--text-muted)' }}
                            onMouseEnter={e=>{e.currentTarget.style.background='var(--green-dim)';e.currentTarget.style.color='var(--green)'}}
                            onMouseLeave={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.color='var(--text-muted)'}}>
                            <Pencil size={13}/>
                          </button>
                          <button onClick={()=>setDeleteTx(tx.id)} className="p-1.5 rounded-lg"
                            style={{ color:'var(--text-muted)' }}
                            onMouseEnter={e=>{e.currentTarget.style.background='var(--red-dim)';e.currentTarget.style.color='var(--red)'}}
                            onMouseLeave={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.color='var(--text-muted)'}}>
                            <Trash2 size={13}/>
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit modal */}
      {modal && <TransactionModal tx={modal==='add'?null:modal} onClose={()=>setModal(null)}/>}

      {/* Delete confirm */}
      {deleteTx && (
        <div className="modal-overlay" onClick={()=>setDeleteTx(null)}>
          <div className="modal-box" style={{ maxWidth:360 }} onClick={e=>e.stopPropagation()}>
            <div className="text-center">
              <div className="text-4xl mb-3">🗑️</div>
              <h3 className="font-bold text-lg mb-2" style={{ color:'var(--text-primary)' }}>Delete Transaction?</h3>
              <p className="text-sm mb-6" style={{ color:'var(--text-secondary)' }}>This action cannot be undone.</p>
              <div className="flex gap-3">
                <button onClick={()=>setDeleteTx(null)} className="flex-1 py-2.5 rounded-xl text-sm font-medium"
                  style={{ background:'var(--bg-primary)', color:'var(--text-secondary)', border:'1px solid var(--border)' }}>Cancel</button>
                <button onClick={()=>{dispatch({type:'DELETE_TX',payload:deleteTx});setDeleteTx(null);}}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold" style={{ background:'var(--red)', color:'#fff' }}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
