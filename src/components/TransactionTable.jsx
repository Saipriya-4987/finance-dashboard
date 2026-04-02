import { useContext, useState, useMemo } from 'react';
import { AppContext } from '../context/AppContext';
import Filters from './Filters';
import { ArrowDownUp, Trash2, Plus } from 'lucide-react';

export default function TransactionTable() {
  const { transactions, role, deleteTransaction, addTransaction } = useContext(AppContext);
  const [filterType, setFilterType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('desc'); // desc/asc by amount

  // New Transaction Form State
  const [showForm, setShowForm] = useState(false);
  const [newTx, setNewTx] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense"
  });

  const displayList = useMemo(() => {
    return transactions
      .filter(t => filterType === 'all' ? true : t.type === filterType)
      .filter(t => t.category.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => sortOrder === 'desc' ? b.amount - a.amount : a.amount - b.amount);
  }, [transactions, filterType, searchTerm, sortOrder]);

  const handleSave = () => {
    if (!newTx.date || !newTx.amount || !newTx.category) return;
    addTransaction({
      date: newTx.date,
      amount: Number(newTx.amount),
      category: newTx.category,
      type: newTx.type
    });
    setShowForm(false);
    setNewTx({ date: "", amount: "", category: "", type: "expense" });
  };

  return (
    <div className="glass-card p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Transactions History</h3>
        {role === 'Admin' && (
          <button 
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition shadow-sm hover:shadow active:scale-95"
          >
            <Plus size={16} /> Add Transaction 
          </button>
        )}
      </div>

      {showForm && role === 'Admin' && (
        <div className="bg-slate-100 dark:bg-slate-800/50 p-4 rounded-xl mb-6 border border-slate-200 dark:border-slate-700">
           <h4 className="text-sm font-semibold mb-3 text-slate-700 dark:text-slate-300">New Transaction</h4>
           <div className="flex flex-col sm:flex-row gap-3">
             <input type="date" className="flex-1 px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg dark:bg-slate-700 dark:text-white" value={newTx.date} onChange={e=>setNewTx({...newTx, date: e.target.value})} />
             <input type="number" placeholder="Amount" className="flex-1 px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg dark:bg-slate-700 dark:text-white" value={newTx.amount} onChange={e=>setNewTx({...newTx, amount: e.target.value})} />
             <input type="text" placeholder="Category" className="flex-1 px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg dark:bg-slate-700 dark:text-white" value={newTx.category} onChange={e=>setNewTx({...newTx, category: e.target.value})} />
             <select className="px-3 py-2 border border-slate-200 dark:border-slate-600 rounded-lg dark:bg-slate-700 dark:text-white" value={newTx.type} onChange={e=>setNewTx({...newTx, type: e.target.value})}>
               <option value="expense">Expense</option>
               <option value="income">Income</option>
             </select>
             <button onClick={handleSave} className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition shadow">Save</button>
           </div>
         </div>
      )}

      <Filters 
        filterType={filterType} setFilterType={setFilterType} 
        searchTerm={searchTerm} setSearchTerm={setSearchTerm} 
      />

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
              <th className="py-3 px-4 font-medium text-sm">Date</th>
              <th className="py-3 px-4 font-medium text-sm">Category</th>
              <th className="py-3 px-4 font-medium text-sm">Type</th>
              <th className="py-3 px-4 font-medium text-sm cursor-pointer whitespace-nowrap hover:text-slate-800 dark:hover:text-slate-200 transition group" onClick={() => setSortOrder(s => s === 'asc' ? 'desc' : 'asc')}>
                <div className="flex items-center gap-1">
                  Amount <ArrowDownUp size={14} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>
              </th>
              {role === 'Admin' && <th className="py-3 px-4 font-medium text-sm text-right">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {displayList.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-12 text-center text-slate-400">No transactions match your criteria</td>
              </tr>
            ) : (
              displayList.map((tx) => (
                <tr key={tx.id} className="border-b last:border-b-0 border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-400 font-medium text-sm whitespace-nowrap">{tx.date}</td>
                  <td className="py-3 px-4 text-slate-800 dark:text-slate-200 font-medium">{tx.category}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${tx.type === 'income' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>
                      {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
                    </span>
                  </td>
                  <td className={`py-3 px-4 font-bold text-sm ${tx.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-800 dark:text-slate-200'}`}>
                    {tx.type === 'income' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                  </td>
                  {role === 'Admin' && (
                    <td className="py-3 px-4 text-right">
                      <button 
                        onClick={() => deleteTransaction(tx.id)}
                        className="text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition p-2"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
