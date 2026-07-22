import React, { useState } from 'react';
import { useWorkspace } from '../context/WorkspaceContext';
import { documentsAPI } from '../services/api';
import { 
  GitCompare, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  HelpCircle, 
  Sparkles,
  Loader2,
  Table
} from 'lucide-react';

export const ComparePage = () => {
  const { documents } = useWorkspace();
  const [selectedIds, setSelectedIds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const toggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((i) => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleCompare = async () => {
    if (selectedIds.length < 2) return;
    setLoading(true);
    try {
      const res = await documentsAPI.compare(selectedIds);
      setResult(res.data);
    } catch (err) {
      console.error("Comparison error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between p-6 rounded-3xl glass-panel border border-slate-800">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Multi-Document Side-by-Side Comparison</h1>
          <p className="text-xs text-slate-400 mt-1">
            Compare terms, clauses, SLAs, and missing information across multiple files
          </p>
        </div>

        <button
          onClick={handleCompare}
          disabled={selectedIds.length < 2 || loading}
          className="px-5 py-3 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 transition-all shadow-lg shadow-purple-600/30 disabled:opacity-50 flex items-center space-x-2"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <GitCompare className="w-4 h-4" />}
          <span>Compare Selected ({selectedIds.length})</span>
        </button>
      </div>

      {/* Document Selection List */}
      <div className="p-6 rounded-3xl glass-panel border border-slate-800">
        <h3 className="text-sm font-bold text-white mb-3">Select 2 or more documents to compare:</h3>

        {documents.length === 0 ? (
          <p className="text-xs text-slate-500 py-4">No documents available. Upload documents first.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {documents.map((doc) => {
              const isSelected = selectedIds.includes(doc.id);
              return (
                <div
                  key={doc.id}
                  onClick={() => toggleSelect(doc.id)}
                  className={`p-4 rounded-2xl glass-card border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'border-purple-500/80 bg-purple-950/20 shadow-md shadow-purple-500/10'
                      : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center space-x-3 truncate">
                    <FileText className={`w-5 h-5 ${isSelected ? 'text-purple-400' : 'text-slate-500'}`} />
                    <div className="truncate">
                      <p className="text-xs font-bold text-white truncate">{doc.file_name}</p>
                      <p className="text-[10px] text-slate-400">{doc.page_count} pages • {doc.chunk_count} chunks</p>
                    </div>
                  </div>

                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                    isSelected ? 'border-purple-400 bg-purple-500 text-white' : 'border-slate-700'
                  }`}>
                    {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Results View */}
      {result && (
        <div className="space-y-6 animate-fadeIn">
          {/* Top Score Banner */}
          <div className="p-6 rounded-3xl glass-panel border border-purple-500/30 bg-gradient-to-r from-purple-950/30 via-slate-900 to-blue-950/30 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-purple-400">AI Comparison Alignment Score</span>
              <h2 className="text-3xl font-black text-white mt-1">{result.similarity_score}% Structural Match</h2>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">{result.summary}</p>
            </div>

            <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-center shrink-0">
              <Sparkles className="w-6 h-6 text-purple-400 mx-auto mb-1 animate-pulse" />
              <span className="text-xs font-bold text-purple-300">Semantic Vector Analysis</span>
            </div>
          </div>

          {/* Common Points & Differences */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Commonalities */}
            <div className="p-6 rounded-3xl glass-panel border border-slate-800">
              <h3 className="text-sm font-bold text-emerald-400 mb-4 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Common Themes & Alignment</span>
              </h3>
              <ul className="space-y-2.5">
                {result.common_points.map((pt, idx) => (
                  <li key={idx} className="text-xs text-slate-300 flex items-start space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Differences */}
            <div className="p-6 rounded-3xl glass-panel border border-slate-800">
              <h3 className="text-sm font-bold text-amber-400 mb-4 flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4" />
                <span>Key Variance & Policy Differences</span>
              </h3>
              <ul className="space-y-2.5">
                {result.differences.map((diff, idx) => (
                  <li key={idx} className="text-xs text-slate-300 flex items-start space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
                    <span>{diff}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Missing Information Alerts */}
          <div className="p-6 rounded-3xl glass-panel border border-red-500/30 bg-red-950/10">
            <h3 className="text-sm font-bold text-red-400 mb-3 flex items-center space-x-2">
              <HelpCircle className="w-4 h-4" />
              <span>Missing Information & Risk Alerts</span>
            </h3>
            <ul className="space-y-2">
              {result.missing_info.map((mi, idx) => (
                <li key={idx} className="text-xs text-slate-300 flex items-start space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0"></span>
                  <span>{mi}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Side by Side Comparative Matrix Table */}
          <div className="p-6 rounded-3xl glass-panel border border-slate-800">
            <div className="flex items-center space-x-2 mb-4">
              <Table className="w-5 h-5 text-purple-400" />
              <h3 className="text-base font-bold text-white">Side-by-Side Clause Matrix</h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                    <th className="pb-3 px-3 w-1/4">Comparison Metric</th>
                    {result.documents.map((d) => (
                      <th key={d.id} className="pb-3 px-3">{d.file_name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {result.matrix.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-900/40 transition-colors">
                      <td className="py-4 px-3 font-bold text-purple-300">{row.topic}</td>
                      {row.details.map((dt, dIdx) => (
                        <td key={dIdx} className="py-4 px-3 text-slate-300 leading-relaxed">
                          {dt.text}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
