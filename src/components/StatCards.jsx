import { TrendingUp, TrendingDown, Wallet, PiggyBank } from 'lucide-react';
import { fmt } from '../utils/helpers';

const CARDS = [
  {
    key: 'balance',
    label: 'Net Balance',
    icon: Wallet,
    color: '#10b981',
    bg: 'rgba(16,185,129,0.08)',
    format: (v) => fmt(v),
    sub: (s) => `${s.savingsRate.toFixed(1)}% savings rate`,
  },
  {
    key: 'totalIncome',
    label: 'Total Income',
    icon: TrendingUp,
    color: '#3b82f6',
    bg: 'rgba(59,130,246,0.08)',
    format: (v) => fmt(v),
    sub: () => 'All income sources',
  },
  {
    key: 'totalExpense',
    label: 'Total Expenses',
    icon: TrendingDown,
    color: '#f43f5e',
    bg: 'rgba(244,63,94,0.08)',
    format: (v) => fmt(v),
    sub: () => 'All spending',
  },
  {
    key: 'savingsRate',
    label: 'Savings Rate',
    icon: PiggyBank,
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.08)',
    format: (v) => `${v.toFixed(1)}%`,
    sub: (s) => `${fmt(s.balance)} saved`,
  },
];

export default function StatCards({ stats }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {CARDS.map(({ key, label, icon: Icon, color, bg, format, sub }, i) => (
        <div key={key} className={`card card-hover p-5 animate-slide-up d${i + 1}`}>
          <div className="flex items-start justify-between mb-4">
            <div className="p-2.5 rounded-xl" style={{ background: bg }}>
              <Icon size={18} style={{ color }} />
            </div>
          </div>
          <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>{label}</p>
          <p className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            {format(stats[key])}
          </p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>{sub(stats)}</p>

          {/* Mini progress bar for savings rate */}
          {key === 'savingsRate' && (
            <div className="progress-bar mt-3">
              <div
                className="progress-fill"
                style={{
                  width: `${Math.min(100, Math.max(0, stats.savingsRate))}%`,
                  background: color,
                }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
