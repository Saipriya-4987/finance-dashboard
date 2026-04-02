import { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { PieChart as RechartsPieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#4f46e5', '#ec4899', '#f59e0b', '#10b981', '#6366f1'];

export default function PieChart() {
  const { transactions } = useContext(AppContext);
  
  const expenses = transactions.filter(t => t.type === 'expense');
  const dataMap = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const data = Object.keys(dataMap).map(key => ({
    name: key,
    value: dataMap[key]
  }));

  return (
    <div className="glass-card p-6 h-[300px] flex flex-col">
      <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-slate-100 flex-shrink-0">Expenses by Category</h3>
      {data.length === 0 ? (
        <div className="w-full h-full flex items-center justify-center text-slate-400">No data to display</div>
      ) : (
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <RechartsPieChart>
              <Pie
                data={data}
                cx="50%"
                cy="45%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                formatter={(value) => [`₹${value}`, 'Amount']}
              />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </RechartsPieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
