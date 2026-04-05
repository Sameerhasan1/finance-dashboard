# FinTrack — Finance Dashboard

A polished, full-featured finance dashboard built with **React + Vite + Tailwind CSS**.

---

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

To build for production:
```bash
npm run build
npm run preview
```

---

## ✨ Features

### Core Requirements
| Feature | Details |
|---|---|
| **Dashboard Overview** | Summary cards (Balance, Income, Expenses), 30-day balance trend chart, 6-month income vs expenses bar chart, spending breakdown pie chart, recent transactions |
| **Transactions** | Full table with date, title, category, type, amount, note. Add / Edit / Delete (admin only) |
| **Filtering & Search** | Search by title/category, filter by type (income/expense), date range (7d / 30d / 90d / all), category dropdown, sort by date or amount |
| **Role-Based UI** | **Admin**: full CRUD on transactions. **Viewer**: read-only. Switch via sidebar toggle or mobile header button |
| **Insights** | Top spending category, monthly expense trend, savings rate, budget alert, category progress bars, 6-month comparison chart with averages |
| **State Management** | React `useReducer` + Context API. Filters, transactions, role, and theme all managed globally |

### Optional Enhancements (all implemented ✅)
- 🌗 **Dark / Light mode** — toggled from sidebar; persists across sessions
- 💾 **Data persistence** — all data (transactions, role, theme) saved to `localStorage`
- 📤 **Export** — download filtered transactions as **CSV** or **JSON**
- ✨ **Animations** — fade-up entry animations on every card, smooth progress bars, hover transitions
- 🔍 **Advanced filtering** — multi-axis filter: type + category + date range + search, all composable
- 📱 **Fully responsive** — sidebar on desktop, bottom nav + top bar on mobile

---

## 🏗️ Architecture

```
src/
├── context/
│   └── AppContext.jsx     # Global state (useReducer), derived stats, filtered transactions
├── data/
│   └── mockData.js        # 64 seed transactions, CATEGORIES map, generateMonthlyData(), generateBalanceTrend()
├── components/
│   ├── Sidebar.jsx        # Desktop navigation + role/theme controls
│   ├── Header.jsx         # Mobile topbar + bottom nav
│   ├── Charts.jsx         # BalanceTrendChart, MonthlyBarChart, SpendingPieChart (Recharts)
│   └── TransactionModal.jsx # Add/Edit form with validation
├── pages/
│   ├── Dashboard.jsx      # Overview with cards, charts, recent transactions
│   ├── Transactions.jsx   # Full table with filters, export, CRUD
│   └── Insights.jsx       # Analysis cards, category breakdown, monthly chart
├── App.jsx                # Root: AppProvider wraps everything, tab routing
├── main.jsx
└── index.css              # CSS variables (dark/light), global styles, animations
```

### State Shape
```js
{
  transactions: [...],       // Array of transaction objects
  role: 'admin' | 'viewer',  // Controls CRUD visibility
  theme: 'dark' | 'light',   // Applied as class on <html>
  activeTab: string,         // 'dashboard' | 'transactions' | 'insights'
  filters: {
    type, category, search, dateRange, sort
  }
}
```

### Transaction Shape
```js
{
  id: number,
  title: string,
  amount: number,
  type: 'income' | 'expense',
  category: string,          // key from CATEGORIES map
  date: 'YYYY-MM-DD',
  note: string,
}
```

---

## 🎨 Design Decisions

- **Color palette**: Dark-first (#0b0d14 bg, #13161f cards) with a bright `#00d97e` green accent for positive values and `#ff5c7c` red for expenses. Light mode inverts cleanly via CSS variables.
- **Typography**: *Playfair Display* for headings (editorial feel), *DM Sans* for body, *JetBrains Mono* for all currency numbers.
- **Charts**: Recharts — AreaChart for balance trend, BarChart for monthly comparison, PieChart (donut) for spending breakdown.
- **No backend dependency**: all data is mock/seeded; the app works entirely offline.

---

## 📦 Dependencies

| Package | Purpose |
|---|---|
| `react` + `react-dom` | UI framework |
| `vite` | Build tool / dev server |
| `tailwindcss` | Utility CSS |
| `recharts` | Charts |
| `lucide-react` | Icons |
| `date-fns` | Date utilities |

