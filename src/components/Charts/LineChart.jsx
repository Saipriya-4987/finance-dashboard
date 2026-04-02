import { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function LineChart() {
  const { transactions } = useContext(AppContext);
  
  // Aggregate data by date
  const dataMap = [...transactions].reverse().reduce((acc, curr) => {
    if (!acc[curr.date]) {
      acc[curr.date] = { date: curr.date, balance: 0 };
    }
    acc[curr.date].balance += (curr.type === 'income' ? curr.amount : -curr.amount);
    return acc;
  }, {});

  // Create cumulative balance
  let currentBalance = 0;
  const data = Object.values(dataMap).map(day => {
    currentBalance += day.balance;
    return { date: day.date, balance: currentBalance };
  }).sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <div className="glass-card p-6 h-[300px] flex flex-col">
      <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-slate-100 flex-shrink-0">Balance Trend</h3>
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsLineChart data={data} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="date" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val/1000}k`} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              itemStyle={{ color: '#0f172a' }}
              formatter={(value) => [`₹${value}`, 'Balance']}
            />
            <Line type="monotone" dataKey="balance" stroke="#4f46e5" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
          </RechartsLineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
