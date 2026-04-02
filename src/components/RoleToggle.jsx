import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { User, ShieldAlert, Moon, Sun } from 'lucide-react';

export default function RoleToggle() {
  const { role, setRole, darkMode, setDarkMode } = useContext(AppContext);

  return (
    <div className="flex items-center gap-4">
      <button 
        onClick={() => setDarkMode(!darkMode)}
        className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition text-slate-600 dark:text-slate-300"
      >
        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      <div className="flex bg-slate-200 dark:bg-slate-800 rounded-lg p-1">
        <button
          onClick={() => setRole('Viewer')}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
            role === 'Viewer' 
              ? 'bg-white dark:bg-slate-700 shadow text-slate-800 dark:text-white' 
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
          }`}
        >
          <User size={16} /> Viewer
        </button>
        <button
          onClick={() => setRole('Admin')}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
            role === 'Admin' 
              ? 'bg-white dark:bg-slate-700 shadow text-slate-800 dark:text-white' 
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
          }`}
        >
          <ShieldAlert size={16} /> Admin
        </button>
      </div>
    </div>
  );
}
