import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  UploadCloud, 
  MessageSquareCode, 
  GitCompare, 
  BarChart3, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';

export const Sidebar = () => {
  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/workspaces', label: 'Workspaces', icon: FolderKanban },
    { path: '/upload', label: 'Upload Documents', icon: UploadCloud },
    { path: '/chat', label: 'AI RAG Chat', icon: MessageSquareCode, badge: 'RAG' },
    { path: '/compare', label: 'Doc Comparison', icon: GitCompare },
    { path: '/analytics', label: 'Admin Analytics', icon: BarChart3 },
    { path: '/advanced', label: 'Future AI Suite', icon: Sparkles, badge: 'New' },
  ];

  return (
    <aside className="w-64 h-[calc(100vh-4rem)] sticky top-16 flex flex-col glass-panel border-r border-slate-800/80 bg-slate-950/60 p-4 shrink-0">
      <div className="mb-4 px-3 py-2 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
        Platform Navigation
      </div>

      <nav className="flex-1 space-y-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/25 border border-blue-400/30'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/80 border border-transparent'
                }`
              }
            >
              <div className="flex items-center space-x-3">
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="px-2 py-0.5 text-[9px] font-extrabold uppercase rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Security Status Card */}
      <div className="p-3.5 rounded-2xl glass-card border border-emerald-500/20 bg-emerald-950/10">
        <div className="flex items-center space-x-2.5 mb-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold text-emerald-300">Enterprise Secured</span>
        </div>
        <p className="text-[10px] text-slate-400 leading-relaxed">
          AES-256 Vector Encryption & JWT Session Guard active.
        </p>
      </div>
    </aside>
  );
};
