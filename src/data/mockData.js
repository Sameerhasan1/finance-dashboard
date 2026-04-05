export const CATEGORIES = {
  Food:          { color: '#f59e0b', icon: '🍔' },
  Transport:     { color: '#3b82f6', icon: '🚗' },
  Shopping:      { color: '#8b5cf6', icon: '🛍️' },
  Entertainment: { color: '#ec4899', icon: '🎮' },
  Health:        { color: '#10b981', icon: '💊' },
  Housing:       { color: '#6366f1', icon: '🏠' },
  Education:     { color: '#14b8a6', icon: '📚' },
  Utilities:     { color: '#f97316', icon: '💡' },
  Salary:        { color: '#22c55e', icon: '💼' },
  Freelance:     { color: '#06b6d4', icon: '💻' },
  Investment:    { color: '#a855f7', icon: '📈' },
  Other:         { color: '#94a3b8', icon: '📦' },
};

export const INCOME_CATS   = ['Salary','Freelance','Investment'];
export const EXPENSE_CATS  = ['Food','Transport','Shopping','Entertainment','Health','Housing','Education','Utilities','Other'];

function rndDate(daysAgo) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().slice(0, 10);
}

export const INITIAL_TRANSACTIONS = [
  { id:1,  title:'Monthly Salary',        amount:85000, type:'income',  category:'Salary',        date:rndDate(2),  note:'Regular monthly salary' },
  { id:2,  title:'Freelance UI Design',   amount:18000, type:'income',  category:'Freelance',     date:rndDate(5),  note:'E-commerce redesign' },
  { id:3,  title:'Apartment Rent',        amount:22000, type:'expense', category:'Housing',       date:rndDate(1),  note:'Monthly rent' },
  { id:4,  title:'Swiggy',               amount:420,   type:'expense', category:'Food',          date:rndDate(1),  note:'Dinner order' },
  { id:5,  title:'Zomato',               amount:380,   type:'expense', category:'Food',          date:rndDate(3),  note:'Lunch' },
  { id:6,  title:'Ola Cab',              amount:280,   type:'expense', category:'Transport',     date:rndDate(2),  note:'Office commute' },
  { id:7,  title:'Amazon Shopping',      amount:3200,  type:'expense', category:'Shopping',      date:rndDate(4),  note:'Household items' },
  { id:8,  title:'Netflix',              amount:649,   type:'expense', category:'Entertainment', date:rndDate(6),  note:'Monthly subscription' },
  { id:9,  title:'Gym Membership',       amount:1500,  type:'expense', category:'Health',        date:rndDate(1),  note:'Monthly gym fee' },
  { id:10, title:'Electricity Bill',     amount:1800,  type:'expense', category:'Utilities',     date:rndDate(7),  note:'MPEB bill' },
  { id:11, title:'Udemy Course',         amount:499,   type:'expense', category:'Education',     date:rndDate(5),  note:'React Advanced' },
  { id:12, title:'Dividends',            amount:4200,  type:'income',  category:'Investment',    date:rndDate(8),  note:'Quarterly dividends' },
  { id:13, title:'Petrol',              amount:1200,  type:'expense', category:'Transport',     date:rndDate(9),  note:'' },
  { id:14, title:'Pharmacy',            amount:650,   type:'expense', category:'Health',        date:rndDate(10), note:'Monthly medicines' },
  { id:15, title:'Movie Tickets',        amount:600,   type:'expense', category:'Entertainment', date:rndDate(11), note:'IMAX weekend' },
  { id:16, title:'Flipkart Sale',        amount:5600,  type:'expense', category:'Shopping',      date:rndDate(12), note:'' },
  { id:17, title:'Water Bill',           amount:400,   type:'expense', category:'Utilities',     date:rndDate(13), note:'' },
  { id:18, title:'Groceries',           amount:2800,  type:'expense', category:'Food',          date:rndDate(14), note:'Weekly grocery' },
  { id:19, title:'Internet Bill',        amount:999,   type:'expense', category:'Utilities',     date:rndDate(15), note:'' },
  { id:20, title:'Client Payment',       amount:12000, type:'income',  category:'Freelance',     date:rndDate(16), note:'Milestone payment' },
  { id:21, title:'Monthly Salary',       amount:85000, type:'income',  category:'Salary',        date:rndDate(32), note:'' },
  { id:22, title:'Apartment Rent',       amount:22000, type:'expense', category:'Housing',       date:rndDate(31), note:'' },
  { id:23, title:'Food Expenses',        amount:4200,  type:'expense', category:'Food',          date:rndDate(33), note:'' },
  { id:24, title:'Transport',           amount:2100,  type:'expense', category:'Transport',     date:rndDate(34), note:'' },
  { id:25, title:'Shopping',            amount:7800,  type:'expense', category:'Shopping',      date:rndDate(35), note:'' },
  { id:26, title:'Freelance Work',       amount:9000,  type:'income',  category:'Freelance',     date:rndDate(36), note:'' },
  { id:27, title:'Entertainment',       amount:3200,  type:'expense', category:'Entertainment', date:rndDate(37), note:'' },
  { id:28, title:'Health & Wellness',    amount:2800,  type:'expense', category:'Health',        date:rndDate(38), note:'' },
  { id:29, title:'Utilities Bundle',     amount:3200,  type:'expense', category:'Utilities',     date:rndDate(39), note:'' },
  { id:30, title:'SIP Investment',       amount:5000,  type:'expense', category:'Investment',    date:rndDate(40), note:'Monthly SIP' },
  { id:31, title:'Monthly Salary',       amount:85000, type:'income',  category:'Salary',        date:rndDate(62), note:'' },
  { id:32, title:'Apartment Rent',       amount:22000, type:'expense', category:'Housing',       date:rndDate(61), note:'' },
  { id:33, title:'Food',                amount:5100,  type:'expense', category:'Food',          date:rndDate(63), note:'' },
  { id:34, title:'Transport',           amount:1800,  type:'expense', category:'Transport',     date:rndDate(64), note:'' },
  { id:35, title:'Shopping',            amount:4500,  type:'expense', category:'Shopping',      date:rndDate(65), note:'' },
  { id:36, title:'Freelance Project',    amount:22000, type:'income',  category:'Freelance',     date:rndDate(66), note:'' },
  { id:37, title:'Entertainment',       amount:2100,  type:'expense', category:'Entertainment', date:rndDate(67), note:'' },
  { id:38, title:'Health',             amount:1900,  type:'expense', category:'Health',        date:rndDate(68), note:'' },
  { id:39, title:'Utilities',          amount:2900,  type:'expense', category:'Utilities',     date:rndDate(69), note:'' },
  { id:40, title:'Monthly Salary',       amount:80000, type:'income',  category:'Salary',        date:rndDate(92), note:'' },
  { id:41, title:'Apartment Rent',       amount:22000, type:'expense', category:'Housing',       date:rndDate(91), note:'' },
  { id:42, title:'Food',                amount:4800,  type:'expense', category:'Food',          date:rndDate(93), note:'' },
  { id:43, title:'Transport',           amount:2400,  type:'expense', category:'Transport',     date:rndDate(94), note:'' },
  { id:44, title:'Performance Bonus',    amount:15000, type:'income',  category:'Salary',        date:rndDate(95), note:'' },
  { id:45, title:'Shopping',            amount:9200,  type:'expense', category:'Shopping',      date:rndDate(96), note:'' },
  { id:46, title:'Entertainment',       amount:4500,  type:'expense', category:'Entertainment', date:rndDate(97), note:'' },
  { id:47, title:'Health',             amount:3200,  type:'expense', category:'Health',        date:rndDate(98), note:'' },
  { id:48, title:'Utilities',          amount:3100,  type:'expense', category:'Utilities',     date:rndDate(99), note:'' },
  { id:49, title:'Monthly Salary',       amount:80000, type:'income',  category:'Salary',        date:rndDate(122), note:'' },
  { id:50, title:'Apartment Rent',       amount:20000, type:'expense', category:'Housing',       date:rndDate(121), note:'' },
  { id:51, title:'Food',                amount:3900,  type:'expense', category:'Food',          date:rndDate(123), note:'' },
  { id:52, title:'Transport',           amount:1600,  type:'expense', category:'Transport',     date:rndDate(124), note:'' },
  { id:53, title:'Shopping',            amount:6100,  type:'expense', category:'Shopping',      date:rndDate(125), note:'' },
  { id:54, title:'Freelance',           amount:7500,  type:'income',  category:'Freelance',     date:rndDate(126), note:'' },
  { id:55, title:'Entertainment',       amount:1800,  type:'expense', category:'Entertainment', date:rndDate(127), note:'' },
  { id:56, title:'Utilities',          amount:2700,  type:'expense', category:'Utilities',     date:rndDate(128), note:'' },
  { id:57, title:'Monthly Salary',       amount:80000, type:'income',  category:'Salary',        date:rndDate(152), note:'' },
  { id:58, title:'Apartment Rent',       amount:20000, type:'expense', category:'Housing',       date:rndDate(151), note:'' },
  { id:59, title:'Food',                amount:4400,  type:'expense', category:'Food',          date:rndDate(153), note:'' },
  { id:60, title:'Transport',           amount:2000,  type:'expense', category:'Transport',     date:rndDate(154), note:'' },
  { id:61, title:'Shopping',            amount:3800,  type:'expense', category:'Shopping',      date:rndDate(155), note:'' },
  { id:62, title:'Investment Return',    amount:8000,  type:'income',  category:'Investment',    date:rndDate(156), note:'' },
  { id:63, title:'Entertainment',       amount:2700,  type:'expense', category:'Entertainment', date:rndDate(157), note:'' },
  { id:64, title:'Utilities',          amount:3000,  type:'expense', category:'Utilities',     date:rndDate(158), note:'' },
];

// Generate monthly aggregated data from the seed transactions
export function generateMonthlyData() {
  const monthMap = {};
  INITIAL_TRANSACTIONS.forEach(tx => {
    const key = tx.date.slice(0, 7); // YYYY-MM
    if (!monthMap[key]) monthMap[key] = { income: 0, expenses: 0 };
    if (tx.type === 'income') monthMap[key].income += tx.amount;
    else monthMap[key].expenses += tx.amount;
  });
  return Object.entries(monthMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([key, v]) => {
      const [year, month] = key.split('-');
      const label = new Date(year, month - 1).toLocaleString('default', { month: 'short' });
      return { month: label, income: v.income, expenses: v.expenses, balance: v.income - v.expenses };
    });
}

export function generateBalanceTrend() {
  // Build a running balance over the last 30 days
  const today = new Date();
  const points = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dateStr = d.toISOString().slice(0, 10);
    const label = d.toLocaleString('default', { month: 'short', day: 'numeric' });
    // Sum all transactions up to this date
    const balance = INITIAL_TRANSACTIONS
      .filter(tx => tx.date <= dateStr)
      .reduce((sum, tx) => sum + (tx.type === 'income' ? tx.amount : -tx.amount), 0);
    points.push({ date: label, balance });
  }
  return points;
}
