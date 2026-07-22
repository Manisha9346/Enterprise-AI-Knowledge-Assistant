import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Brain, 
  Search, 
  FileCheck2, 
  Layers, 
  GitCompare, 
  BarChart3, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight,
  Database,
  Cpu
} from 'lucide-react';

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-500">
      {/* Hero Header Banner */}
      <div className="relative overflow-hidden pt-16 pb-20 border-b border-slate-800/80">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-96 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute top-36 right-1/4 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-card border border-blue-500/30 text-xs font-semibold text-blue-400 mb-6">
            <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
            <span>Next-Generation Enterprise RAG Architecture</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            AI Knowledge Assistant <br />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              Enterprise Intelligent Knowledge Platform
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-base md:text-lg text-slate-300 mb-8 leading-relaxed">
            Eliminate manual document retrieval. Instantly search, reason, and query across thousands of enterprise documents with exact page-level source citations and Google Gemini RAG intelligence.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/register"
              className="px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 transition-all shadow-lg shadow-blue-600/30 flex items-center space-x-2"
            >
              <span>Launch Enterprise Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/login"
              className="px-6 py-3.5 rounded-xl font-bold text-sm text-slate-200 glass-card hover:bg-slate-800 transition-all border border-slate-700/80"
            >
              Quick Demo Access
            </Link>
          </div>
        </div>
      </div>

      {/* Feature Highlights Grid */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Enterprise-Grade AI Capabilities</h2>
          <p className="text-xs md:text-sm text-slate-400">Everything required for secure, high-accuracy document intelligence.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl glass-panel border border-slate-800 hover:border-blue-500/40 transition-all">
            <div className="p-3 w-fit rounded-xl bg-blue-500/10 text-blue-400 mb-4">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Conversational RAG Search</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Ask complex questions in natural language and receive grounded answers synthesized directly from your PDF, DOCX, and TXT files.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-panel border border-slate-800 hover:border-indigo-500/40 transition-all">
            <div className="p-3 w-fit rounded-xl bg-indigo-500/10 text-indigo-400 mb-4">
              <FileCheck2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Page-Level Source Citations</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every AI assertion includes interactive citation badges linked to the exact file name, page number, and vector chunk context.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-panel border border-slate-800 hover:border-purple-500/40 transition-all">
            <div className="p-3 w-fit rounded-xl bg-purple-500/10 text-purple-400 mb-4">
              <GitCompare className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Multi-Document Comparison</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Compare 2 or more contracts or policy guidelines side-by-side to highlight commonalities, differences, and missing clauses.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-panel border border-slate-800 hover:border-emerald-500/40 transition-all">
            <div className="p-3 w-fit rounded-xl bg-emerald-500/10 text-emerald-400 mb-4">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Knowledge Workspaces</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Organize related enterprise documents into distinct project workspaces (Legal, HR, Engineering) with isolated vector indexes.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-panel border border-slate-800 hover:border-amber-500/40 transition-all">
            <div className="p-3 w-fit rounded-xl bg-amber-500/10 text-amber-400 mb-4">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Admin Analytics Dashboard</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Monitor query volume, active user activity, top searched topics, system response times, and user feedback ratings.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-panel border border-slate-800 hover:border-cyan-500/40 transition-all">
            <div className="p-3 w-fit rounded-xl bg-cyan-500/10 text-cyan-400 mb-4">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">AI Reasoning Timeline</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Full transparency into how the AI retrieves, filters, ranks vector contexts, and formulates final answers.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
        <p>© 2026 AI Knowledge Assistant Platform. Powered by Google Gemini & ChromaDB RAG Architecture.</p>
      </footer>
    </div>
  );
};
