import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES, INCOME_CATS, EXPENSE_CATS } from '../data/mockData';
import { X, Check } from 'lucide-react';

export default function TransactionModal({ tx, onClose }) {
  const { dispatch } = useApp();
  const isEdit = !!tx;
  const [form, setForm] = useState({
    title:    tx?.title    || '',
    amount:   tx?.amount   || '',
    category: tx?.category || 'Food',
    date:     tx?.date     || new Date().toISOString().slice(0,10),
    note:     tx?.note     || '',
  });
  const [errors, setErrors] = useState({});
  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const validate = () => {
    const e = {};
    if (!form.title.trim())   e.title  = 'Required';
    if (!form.amount || isNaN(form.amount) || Number(form.amount)<=0) e.amount = 'Enter a valid amount';
    if (!form.date)           e.date   = 'Required';
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const txType = INCOME_CATS.includes(form.category) ? 'income' : 'expense';
    dispatch({ type: isEdit?'EDIT_TX':'ADD_TX', payload: {
      id:       tx?.id || Date.now(),
      title:    form.title.trim(),
      amount:   Number(form.amount),
      category: form.category,
      date:     form.date,
      type:     txType,
      note:     form.note.trim(),
    }});
    onClose();
  };

  const txType = INCOME_CATS.includes(form.category) ? 'income' : 'expense';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e=>e.stopPropagation()} style={{ maxHeight:'90vh', overflowY:'auto' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:20, color:'var(--text-primary)' }}>
            {isEdit ? 'Edit Transaction' : 'New Transaction'}
          </h2>
          <button onClick={onClose} className="p-2 rounded-xl"
            style={{ background:'var(--bg-primary)', color:'var(--text-muted)' }}><X size={16}/></button>
        </div>
        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-medium mb-1.5" style={{ color:'var(--text-secondary)' }}>Title</label>
            <input value={form.title} onChange={e=>set('title',e.target.value)} placeholder="e.g. Swiggy, Monthly Salary..."/>
            {errors.title && <p className="text-xs mt-1" style={{ color:'var(--red)' }}>{errors.title}</p>}
          </div>
          <div>
            <label className="block text-xs font-medium mb-1.5" style={{ color:'var(--text-secondary)' }}>Amount (₹)</label>
            <input type="number" min="1" value={form.amount} onChange={e=>set('amount',e.target.value)} placeholder="0"/>
            {errors.amount && <p className="text-xs mt-1" style={{ color:'var(--red)' }}>{errors.amount}</p>}
          </div>
          <div>
            <label className="block text-xs font-medium mb-1.5" style={{ color:'var(--text-secondary)' }}>Category</label>
            <select value={form.category} onChange={e=>set('category',e.target.value)}>
              <optgroup label="── Income ──">
                {INCOME_CATS.map(c=><option key={c} value={c}>{CATEGORIES[c]?.icon} {c}</option>)}
              </optgroup>
              <optgroup label="── Expense ──">
                {EXPENSE_CATS.map(c=><option key={c} value={c}>{CATEGORIES[c]?.icon} {c}</option>)}
              </optgroup>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium mb-1.5" style={{ color:'var(--text-secondary)' }}>Date</label>
            <input type="date" value={form.date} onChange={e=>set('date',e.target.value)}
              max={new Date().toISOString().slice(0,10)}/>
            {errors.date && <p className="text-xs mt-1" style={{ color:'var(--red)' }}>{errors.date}</p>}
          </div>
          <div>
            <label className="block text-xs font-medium mb-1.5" style={{ color:'var(--text-secondary)' }}>Note (optional)</label>
            <input value={form.note} onChange={e=>set('note',e.target.value)} placeholder="Add a note..."/>
          </div>
          <div className="flex items-center gap-2 p-3 rounded-xl" style={{ background:'var(--bg-primary)' }}>
            <div className="w-2 h-2 rounded-full" style={{ background:txType==='income'?'var(--green)':'var(--red)' }}/>
            <span className="text-sm" style={{ color:'var(--text-secondary)' }}>
              Recorded as <span style={{ color:txType==='income'?'var(--green)':'var(--red)', fontWeight:600 }}>{txType}</span>
            </span>
          </div>
          <div className="flex gap-3 mt-1">
            <button onClick={onClose} className="flex-1 py-2.5 rounded-xl text-sm font-medium"
              style={{ background:'var(--bg-primary)', color:'var(--text-secondary)', border:'1px solid var(--border)' }}>
              Cancel
            </button>
            <button onClick={handleSubmit}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold"
              style={{ background:'var(--green)', color:'#0b0d14' }}>
              <Check size={15}/> {isEdit ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
