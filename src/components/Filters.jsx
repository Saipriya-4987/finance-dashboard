export default function Filters({ filterType, setFilterType, searchTerm, setSearchTerm }) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <input 
        type="text" 
        placeholder="Search category..." 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="flex-1 px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-800 dark:text-slate-100 transition shadow-sm"
      />
      <select 
        value={filterType} 
        onChange={(e) => setFilterType(e.target.value)}
        className="px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-800 dark:text-slate-100 transition cursor-pointer shadow-sm w-full sm:w-48 appearance-none"
      >
        <option value="all">All Transactions</option>
        <option value="income">Income Only</option>
        <option value="expense">Expense Only</option>
      </select>
    </div>
  );
}
