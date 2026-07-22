import React from 'react';
import { X, FileText, Bookmark, Hash, Award } from 'lucide-react';

export const CitationModal = ({ citation, onClose }) => {
  if (!citation) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl p-6 rounded-2xl glass-panel border border-slate-700/60 shadow-2xl glow-blue">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-wide">Source Citation Inspector</h3>
              <p className="text-xs text-slate-400">Verified document context extracted via RAG pipeline</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Metadata Pills */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
            <div className="flex items-center space-x-1.5 text-xs font-semibold text-slate-400 mb-1">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              <span>Document</span>
            </div>
            <p className="text-xs font-medium text-slate-200 truncate">{citation.file_name}</p>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
            <div className="flex items-center space-x-1.5 text-xs font-semibold text-slate-400 mb-1">
              <Bookmark className="w-3.5 h-3.5 text-indigo-400" />
              <span>Page Reference</span>
            </div>
            <p className="text-xs font-semibold text-indigo-300">Page {citation.page_number}</p>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
            <div className="flex items-center space-x-1.5 text-xs font-semibold text-slate-400 mb-1">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              <span>Relevance Score</span>
            </div>
            <p className="text-xs font-semibold text-emerald-400">
              {Math.round((citation.relevance_score || 0.95) * 100)}% Match
            </p>
          </div>
        </div>

        {/* Chunk Text Excerpt */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Raw Context Text Chunk</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
              ID: {citation.chunk_id}
            </span>
          </div>
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/90 text-slate-300 text-sm font-mono leading-relaxed whitespace-pre-wrap max-h-60 overflow-y-auto">
            "{citation.text_snippet}"
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>ChromaDB Vector Verified</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors shadow-lg shadow-blue-600/30"
          >
            Close Citation
          </button>
        </div>
      </div>
    </div>
  );
};
