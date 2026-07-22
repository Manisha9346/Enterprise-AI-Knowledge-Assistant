import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useWorkspace } from '../context/WorkspaceContext';
import { Brain, Layers, User, LogOut, ShieldAlert, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { workspaces, activeWorkspace, selectWorkspace } = useWorkspace();

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Brand & Logo */}
        <Link to="/dashboard" className="flex items-center space-x-3 group">
          <div className="p-2.5 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <Brain className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-base font-extrabold tracking-tight text-white font-sans">
                AI Knowledge Assistant
              </span>
              <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wider text-blue-400 uppercase bg-blue-500/10 border border-blue-500/20 rounded-full">
                Enterprise RAG
              </span>
            </div>
            <p className="text-[10px] text-slate-400">Intelligent Knowledge Management Platform</p>
          </div>
        </Link>

        {/* Workspace Dropdown Selector */}
        {user && (
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <Layers className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-semibold text-slate-400">Workspace:</span>
              <select
                value={activeWorkspace ? activeWorkspace.id : ''}
                onChange={(e) => {
                  const ws = workspaces.find(w => w.id === parseInt(e.target.value));
                  if (ws) selectWorkspace(ws);
                }}
                className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer pr-2"
              >
                {workspaces.map((ws) => (
                  <option key={ws.id} value={ws.id} className="bg-slate-900 text-white">
                    {ws.name} ({ws.document_count || 0} Docs)
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* User Profile & Actions */}
        <div className="flex items-center space-x-4">
          {user ? (
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2.5 px-3 py-1.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-xs font-bold text-white shadow-md">
                  {user.full_name.charAt(0)}
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-xs font-bold text-white">{user.full_name}</p>
                  <p className="text-[10px] capitalize text-slate-400 flex items-center space-x-1">
                    {user.role === 'admin' && <ShieldAlert className="w-3 h-3 text-amber-400 inline mr-0.5" />}
                    <span>{user.role} Account</span>
                  </p>
                </div>
              </div>

              <button
                onClick={logout}
                title="Sign Out"
                className="p-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-slate-900 border border-transparent hover:border-red-500/20 transition-all"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Link
                to="/login"
                className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-all shadow-lg shadow-blue-600/30"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
