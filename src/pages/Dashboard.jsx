import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import SummaryCard from '../components/SummaryCard';
import LineChart from '../components/Charts/LineChart';
import PieChart from '../components/Charts/PieChart';
import TransactionTable from '../components/TransactionTable';
import Insights from '../components/Insights';
import RoleToggle from '../components/RoleToggle';
import { LayoutDashboard } from 'lucide-react';

export default function Dashboard() {
  const { balance, income, expenses } = useContext(AppContext);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none">
            <LayoutDashboard size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Smart Dashboard</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Welcome back. Here is your overview.</p>
          </div>
        </div>
        <RoleToggle />
      </header>

      {/* Summaries */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard title="Total Balance" amount={balance} type="balance" />
        <SummaryCard title="Total Income" amount={income} type="income" />
        <SummaryCard title="Total Expenses" amount={expenses} type="expense" />
      </div>

      {/* Charts Layer */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LineChart />
        <PieChart />
      </div>

      {/* Insights */}
      <Insights />

      {/* Table */}
      <TransactionTable />
    </div>
  );
}
