import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Beaker, Users, Settings, Hammer } from 'lucide-react';

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { path: '/', label: 'Village', icon: <Home className="w-5 h-5" /> },
  { path: '/tech', label: 'Recherche', icon: <Beaker className="w-5 h-5" /> },
  { path: '/villagers', label: 'Villageois', icon: <Users className="w-5 h-5" /> },
  { path: '/build', label: 'Construction', icon: <Hammer className="w-5 h-5" /> },
  { path: '/settings', label: 'Paramètres', icon: <Settings className="w-5 h-5" /> }
];

export const NavBar: React.FC = () => {
  const location = useLocation();

  return (
    <>
      {/* Desktop Navigation - Side Bar */}
      <nav className="hidden md:flex fixed left-0 top-0 h-full w-20 bg-slate-900/90 backdrop-blur-sm border-r border-slate-700 flex-col items-center py-6 gap-4 z-30 pointer-events-auto">
        {NAV_ITEMS.map(item => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`
                w-14 h-14 flex items-center justify-center rounded-lg transition-all
                ${isActive 
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50' 
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                }
              `}
              title={item.label}
            >
              {item.icon}
            </Link>
          );
        })}
      </nav>

      {/* Mobile Navigation - Bottom Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-slate-900/90 backdrop-blur-sm border-t border-slate-700 flex items-center justify-around px-2 z-30 pointer-events-auto">
        {NAV_ITEMS.map(item => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`
                flex-1 h-12 flex flex-col items-center justify-center gap-1 rounded-lg transition-all
                ${isActive 
                  ? 'text-purple-400' 
                  : 'text-slate-400 hover:text-white'
                }
              `}
            >
              {item.icon}
              <span className="text-xs">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
};
