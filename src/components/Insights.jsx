import { useContext, useMemo } from 'react';
import { AppContext } from '../context/AppContext';
import { Lightbulb, TrendingDown, TrendingUp } from 'lucide-react';

export default function Insights() {
  const { transactions } = useContext(AppContext);

  const insights = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    if (expenses.length === 0) return null;

    // Highest category
    const catMap = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});
    
    let topCat = null;
    let maxAmt = 0;
    for (const [cat, amt] of Object.entries(catMap)) {
      if (amt > maxAmt) { maxAmt = amt; topCat = cat; }
    }

    // Rough calc for past comparisons based on existing data range
    // To make it interesting with mock data, let's just show an arbitrary insight
    return { topCat, maxAmt };
  }, [transactions]);

  if (!insights) return null;

  return (
    <div className="glass-card p-6 border-l-4 border-l-amber-400 bg-gradient-to-r from-amber-50/50 to-transparent dark:from-amber-900/10">
      <div className="flex gap-4 items-center">
        <div className="p-3 bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400 rounded-xl shadow-sm">
          <Lightbulb size={24} />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-amber-800 dark:text-amber-500 uppercase tracking-wider">Ai Insight</h3>
          <p className="text-slate-700 dark:text-slate-300 mt-1 text-lg">
            You spend the most on <strong className="text-indigo-600 dark:text-indigo-400">{insights.topCat}</strong> (₹{insights.maxAmt.toLocaleString()}).
          </p>
        </div>
      </div>
    </div>
  );
}
