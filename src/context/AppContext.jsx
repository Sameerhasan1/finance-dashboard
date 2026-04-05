import { createContext, useContext, useReducer, useEffect } from 'react';
import { INITIAL_TRANSACTIONS, INCOME_CATS } from '../data/mockData';

const AppContext = createContext();
const STORAGE_KEY = 'fintrack_v2';

function loadStorage() {
  try { const s = localStorage.getItem(STORAGE_KEY); return s ? JSON.parse(s) : null; } catch { return null; }
}

const saved = loadStorage();
const initialState = {
  transactions: saved?.transactions ?? INITIAL_TRANSACTIONS,
  role:         saved?.role         ?? 'admin',
  theme:        saved?.theme        ?? 'dark',
  activeTab:    'dashboard',
  filters: { type:'all', category:'all', search:'', dateRange:'all', sort:'date-desc' },
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TX':    return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'EDIT_TX':   return { ...state, transactions: state.transactions.map(t => t.id === action.payload.id ? action.payload : t) };
    case 'DELETE_TX': return { ...state, transactions: state.transactions.filter(t => t.id !== action.payload) };
    case 'SET_ROLE':  return { ...state, role: action.payload };
    case 'SET_THEME': return { ...state, theme: action.payload };
    case 'SET_TAB':   return { ...state, activeTab: action.payload };
    case 'SET_FILTER':return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'RESET_FILTERS': return { ...state, filters: { type:'all', category:'all', search:'', dateRange:'all', sort:'date-desc' } };
    default: return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      transactions: state.transactions,
      role: state.role,
      theme: state.theme,
    }));
  }, [state.transactions, state.role, state.theme]);

  // Apply theme class — runs on mount AND whenever theme changes
  useEffect(() => {
    const el = document.documentElement;
    if (state.theme === 'light') {
      el.classList.add('light');
    } else {
      el.classList.remove('light');
    }
  }, [state.theme]);

  // Derived totals
  const income   = state.transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = state.transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance  = income - expenses;

  // Category expense totals
  const categoryTotals = {};
  state.transactions.filter(t => t.type === 'expense').forEach(t => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
  });
  const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0] ?? null;

  // Filtered + sorted transactions
  const { type, category, search, dateRange, sort } = state.filters;
  let filtered = state.transactions.filter(t => {
    if (type !== 'all' && t.type !== type) return false;
    if (category !== 'all' && t.category !== category) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!t.title.toLowerCase().includes(q) && !t.category.toLowerCase().includes(q)) return false;
    }
    if (dateRange !== 'all') {
      const days = { '7d':7, '30d':30, '90d':90 }[dateRange];
      const cutoff = new Date(); cutoff.setDate(cutoff.getDate() - days);
      if (new Date(t.date) < cutoff) return false;
    }
    return true;
  });
  filtered = [...filtered].sort((a, b) => {
    if (sort === 'date-desc')   return new Date(b.date) - new Date(a.date);
    if (sort === 'date-asc')    return new Date(a.date) - new Date(b.date);
    if (sort === 'amount-desc') return b.amount - a.amount;
    if (sort === 'amount-asc')  return a.amount - b.amount;
    return 0;
  });

  return (
    <AppContext.Provider value={{ state, dispatch, income, expenses, balance, categoryTotals, topCategory, filtered }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
