import { ArrowUpRight, ArrowDownRight, IndianRupee, Wallet } from 'lucide-react';

export default function SummaryCard({ title, amount, type }) {
  const isPositive = type === 'income';
  const isNegative = type === 'expense';
  const isBalance = type === 'balance';
  
  return (
    <div className="glass-card p-6 flex flex-col gap-2 relative overflow-hidden group">
      <div className="absolute -right-4 -top-4 w-24 h-24 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-500"></div>
      <div className="flex justify-between items-center text-slate-500 dark:text-slate-400 relative z-10">
        <span className="text-sm font-medium">{title}</span>
        <div className={`p-2 rounded-xl ${
          isBalance ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-400' :
          isPositive ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400' : 
          'bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-400'
        }`}>
          {isBalance ? <Wallet size={20} /> : isPositive ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
        </div>
      </div>
      <div className="text-3xl font-bold flex items-center gap-1 text-slate-800 dark:text-white relative z-10">
        <IndianRupee size={24} className="opacity-80" />
        {amount.toLocaleString('en-IN')}
      </div>
    </div>
  );
}
