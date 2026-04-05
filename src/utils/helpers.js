export function fmt(amount, compact = false) {
  if (compact && amount >= 100000) {
    return '₹' + (amount / 100000).toFixed(1) + 'L';
  }
  if (compact && amount >= 1000) {
    return '₹' + (amount / 1000).toFixed(1) + 'K';
  }
  return '₹' + amount.toLocaleString('en-IN');
}

export function fmtDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function fmtMonth(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
}

export function getMonthKey(dateStr) {
  const d = new Date(dateStr);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function getMonthLabel(key) {
  const [year, month] = key.split('-');
  const d = new Date(parseInt(year), parseInt(month) - 1, 1);
  return d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
}

export function computeStats(transactions) {
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;
  return { totalIncome, totalExpense, balance, savingsRate };
}

export function getMonthlyData(transactions) {
  const byMonth = {};
  transactions.forEach(t => {
    const key = getMonthKey(t.date);
    if (!byMonth[key]) byMonth[key] = { income: 0, expense: 0, balance: 0 };
    if (t.type === 'income') byMonth[key].income += t.amount;
    else byMonth[key].expense += t.amount;
    byMonth[key].balance = byMonth[key].income - byMonth[key].expense;
  });

  return Object.entries(byMonth)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([key, v]) => ({ month: getMonthLabel(key), ...v }));
}

export function getCategoryData(transactions) {
  const expense = transactions.filter(t => t.type === 'expense');
  const byCategory = {};
  expense.forEach(t => {
    byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
  });
  return Object.entries(byCategory)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

export function exportToCSV(transactions) {
  const headers = ['Date', 'Title', 'Category', 'Type', 'Amount', 'Note'];
  const rows = transactions.map(t => [
    fmtDate(t.date), t.title, t.category, t.type, t.amount, t.note || ''
  ]);
  const csv = [headers, ...rows].map(r => r.map(c => `"${c}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'finio_transactions.csv'; a.click();
  URL.revokeObjectURL(url);
}

export function exportToJSON(transactions) {
  const blob = new Blob([JSON.stringify(transactions, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'finio_transactions.json'; a.click();
  URL.revokeObjectURL(url);
}

export function applyFilters(transactions, filter) {
  let result = [...transactions];
  if (filter.type !== 'all') result = result.filter(t => t.type === filter.type);
  if (filter.category !== 'all') result = result.filter(t => t.category === filter.category);
  if (filter.search) {
    const q = filter.search.toLowerCase();
    result = result.filter(t => t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q) || (t.note || '').toLowerCase().includes(q));
  }
  if (filter.dateFrom) result = result.filter(t => new Date(t.date) >= new Date(filter.dateFrom));
  if (filter.dateTo) result = result.filter(t => new Date(t.date) <= new Date(filter.dateTo + 'T23:59:59'));
  // Sort
  switch (filter.sort) {
    case 'date-asc': result.sort((a, b) => new Date(a.date) - new Date(b.date)); break;
    case 'date-desc': result.sort((a, b) => new Date(b.date) - new Date(a.date)); break;
    case 'amount-asc': result.sort((a, b) => a.amount - b.amount); break;
    case 'amount-desc': result.sort((a, b) => b.amount - a.amount); break;
    case 'name-asc': result.sort((a, b) => a.title.localeCompare(b.title)); break;
    default: result.sort((a, b) => new Date(b.date) - new Date(a.date));
  }
  return result;
}
