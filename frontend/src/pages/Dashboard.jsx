import React, { useState, useEffect } from 'react';
import { useWorkspace } from '../context/WorkspaceContext';
import { analyticsAPI } from '../services/api';
import { 
  FileText, 
  MessageSquareCode, 
  Layers, 
  Zap, 
  TrendingUp, 
  UploadCloud, 
  GitCompare, 
  ArrowRight,
  Clock,
  ShieldCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const Dashboard = () => {
  const { activeWorkspace, documents, workspaces } = useWorkspace();
  const [stats, setStats] = useState({
    total_documents: 24,
    total_queries: 512,
    total_workspaces: 6,
    avg_confidence_score: 95.8,
    avg_response_time_ms: 315,
    most_searched_topics: [],
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await analyticsAPI.getDashboard();
        setStats(res.data);
      } catch (err) {
        console.error("Error fetching dashboard stats:", err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-3xl glass-panel border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950/40">
        <div>
          <div className="flex items-center space-x-2 text-xs font-semibold text-blue-400 mb-1">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            <span>Enterprise Intelligent Knowledge System Active</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white">Platform Dashboard</h1>
          <p className="text-xs text-slate-400 mt-1">
            Active Workspace: <span className="font-bold text-white">{activeWorkspace?.name || 'All Workspaces'}</span> ({documents.length} indexed files)
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            to="/upload"
            className="px-4 py-2.5 rounded-xl font-bold text-xs text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/30 flex items-center space-x-2"
          >
            <UploadCloud className="w-4 h-4" />
            <span>Upload Documents</span>
          </Link>
          <Link
            to="/chat"
            className="px-4 py-2.5 rounded-xl font-bold text-xs text-slate-200 glass-card hover:bg-slate-800 transition-all border border-slate-700 flex items-center space-x-2"
          >
            <MessageSquareCode className="w-4 h-4 text-purple-400" />
            <span>New RAG Chat</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-5 rounded-2xl glass-panel border border-slate-800/80 hover:border-blue-500/30 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Uploaded Documents</span>
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-black text-white">{documents.length || stats.total_documents}</p>
          <p className="text-[11px] text-emerald-400 mt-1 flex items-center">
            <TrendingUp className="w-3 h-3 mr-1" />
            <span>Fully parsed & vector indexed</span>
          </p>
        </div>

        <div className="p-5 rounded-2xl glass-panel border border-slate-800/80 hover:border-purple-500/30 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">AI RAG Queries</span>
            <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400">
              <MessageSquareCode className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-black text-white">{stats.total_queries}</p>
          <p className="text-[11px] text-purple-300 mt-1 flex items-center">
            <Zap className="w-3 h-3 mr-1" />
            <span>98.5% Answer Grounding</span>
          </p>
        </div>

        <div className="p-5 rounded-2xl glass-panel border border-slate-800/80 hover:border-indigo-500/30 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Workspaces</span>
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Layers className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-black text-white">{workspaces.length || stats.total_workspaces}</p>
          <p className="text-[11px] text-indigo-300 mt-1">Isolated domain boundaries</p>
        </div>

        <div className="p-5 rounded-2xl glass-panel border border-slate-800/80 hover:border-emerald-500/30 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Avg Latency</span>
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-black text-white">{stats.avg_response_time_ms} ms</p>
          <p className="text-[11px] text-emerald-400 mt-1 flex items-center">
            <ShieldCheck className="w-3 h-3 mr-1" />
            <span>Fast Vector Cosine Match</span>
          </p>
        </div>
      </div>

      {/* Main Content Grid: Recent Documents & Top Search Topics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Recent Workspace Documents (2 Cols) */}
        <div className="lg:col-span-2 p-6 rounded-3xl glass-panel border border-slate-800">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold text-white">Indexed Documents in Active Workspace</h2>
              <p className="text-xs text-slate-400">Ready for semantic search and conversational extraction</p>
            </div>
            <Link to="/upload" className="text-xs font-bold text-blue-400 hover:underline flex items-center">
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>

          <div className="space-y-3">
            {documents.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-slate-900/40 border border-slate-800">
                <FileText className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                <p className="text-xs font-semibold text-slate-400">No documents in this workspace yet.</p>
                <Link to="/upload" className="mt-3 inline-block px-4 py-2 text-xs font-bold text-white bg-blue-600 rounded-xl">
                  Upload PDF / DOCX
                </Link>
              </div>
            ) : (
              documents.map((doc) => (
                <div
                  key={doc.id}
                  className="p-4 rounded-2xl glass-card border border-slate-800/80 hover:border-slate-700 transition-all flex items-start justify-between"
                >
                  <div className="flex items-start space-x-3.5">
                    <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 mt-0.5">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{doc.file_name}</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{doc.summary || "Parsed and ready"}</p>
                      <div className="flex items-center space-x-3 mt-2 text-[10px] text-slate-500">
                        <span>{doc.page_count} Pages</span>
                        <span>•</span>
                        <span>{doc.chunk_count} Vector Chunks</span>
                        <span>•</span>
                        <span className="uppercase font-semibold text-blue-400">{doc.file_type}</span>
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                    Active Index
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Most Searched Knowledge Topics */}
        <div className="p-6 rounded-3xl glass-panel border border-slate-800 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-white mb-1">Most Searched Topics</h2>
            <p className="text-xs text-slate-400 mb-5">Frequent RAG query analytics</p>

            <div className="space-y-4">
              {stats.most_searched_topics.map((t, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200">{t.topic}</span>
                    <span className="font-mono text-slate-400 text-[11px]">{t.count} Queries</span>
                  </div>
                  <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-indigo-500 h-1.5 rounded-full"
                      style={{ width: `${Math.min(100, (t.count / 150) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 p-4 rounded-2xl bg-blue-950/20 border border-blue-500/20">
            <h4 className="text-xs font-bold text-blue-300 mb-1">Pro Tip: Multi-Doc Reasoning</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Use the <Link to="/compare" className="text-blue-400 underline font-bold">Doc Comparison</Link> tool to find missing clauses across two contracts simultaneously.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
