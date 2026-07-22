import React, { useState, useEffect } from 'react';
import { analyticsAPI } from '../services/api';
import { 
  BarChart3, 
  Users, 
  FileText, 
  MessageSquareCode, 
  Download, 
  ThumbsUp, 
  Clock, 
  ShieldCheck,
  TrendingUp
} from 'lucide-react';

export const AnalyticsPage = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await analyticsAPI.getDashboard();
        setData(res.data);
      } catch (err) {
        console.error("Error fetching analytics:", err);
      }
    };
    fetchAnalytics();
  }, []);

  const exportReport = (format) => {
    if (!data) return;
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `enterprise_knowledge_analytics.${format}`;
    a.click();
  };

  if (!data) {
    return <div className="p-8 text-center text-xs text-slate-400">Loading Enterprise Analytics...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between p-6 rounded-3xl glass-panel border border-slate-800">
        <div>
          <h1 className="text-2xl font-extrabold text-white">System Admin Analytics</h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time telemetry, search queries, query response latency, and user feedback
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => exportReport('json')}
            className="px-4 py-2.5 rounded-xl font-bold text-xs text-slate-200 glass-card hover:bg-slate-800 border border-slate-700 transition-all flex items-center space-x-2"
          >
            <Download className="w-4 h-4 text-blue-400" />
            <span>Export Analytics JSON</span>
          </button>
        </div>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-5 rounded-2xl glass-panel border border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase">Total System Users</span>
            <Users className="w-5 h-5 text-blue-400" />
          </div>
          <p className="text-3xl font-black text-white">{data.total_users}</p>
          <p className="text-[11px] text-emerald-400 mt-1">Active JWT sessions</p>
        </div>

        <div className="p-5 rounded-2xl glass-panel border border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase">Documents Indexed</span>
            <FileText className="w-5 h-5 text-purple-400" />
          </div>
          <p className="text-3xl font-black text-white">{data.total_documents}</p>
          <p className="text-[11px] text-purple-300 mt-1">PDF, DOCX, TXT files</p>
        </div>

        <div className="p-5 rounded-2xl glass-panel border border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase">AI Queries Run</span>
            <MessageSquareCode className="w-5 h-5 text-indigo-400" />
          </div>
          <p className="text-3xl font-black text-white">{data.total_queries}</p>
          <p className="text-[11px] text-indigo-300 mt-1">RAG Context matches</p>
        </div>

        <div className="p-5 rounded-2xl glass-panel border border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase">Satisfaction Rate</span>
            <ThumbsUp className="w-5 h-5 text-emerald-400" />
          </div>
          <p className="text-3xl font-black text-white">{data.feedback_stats.satisfaction_rate}%</p>
          <p className="text-[11px] text-emerald-400 mt-1">{data.feedback_stats.positive} Positive Feedback</p>
        </div>
      </div>

      {/* Main Charts & Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Weekly User Activity Bar Chart (2 Cols) */}
        <div className="lg:col-span-2 p-6 rounded-3xl glass-panel border border-slate-800">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-white">Weekly User Query Activity</h3>
              <p className="text-xs text-slate-400">Queries vs File Upload Volume per Day</p>
            </div>
            <div className="flex items-center space-x-4 text-xs font-semibold">
              <span className="flex items-center">
                <span className="w-3 h-3 rounded-full bg-blue-500 mr-1.5"></span>
                Queries
              </span>
              <span className="flex items-center">
                <span className="w-3 h-3 rounded-full bg-purple-500 mr-1.5"></span>
                Uploads
              </span>
            </div>
          </div>

          {/* Bar Chart Visualization */}
          <div className="h-64 flex items-end justify-between gap-4 pt-8 px-2 border-b border-slate-800">
            {data.user_activity.map((item, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <div className="w-full flex items-end justify-center gap-1.5 h-full">
                  {/* Query Bar */}
                  <div
                    className="w-full max-w-[28px] bg-gradient-to-t from-blue-600 to-indigo-500 rounded-t-lg transition-all hover:brightness-125"
                    style={{ height: `${(item.queries / 350) * 100}%` }}
                    title={`${item.queries} Queries`}
                  ></div>
                  {/* Upload Bar */}
                  <div
                    className="w-full max-w-[16px] bg-gradient-to-t from-purple-600 to-pink-500 rounded-t-lg transition-all hover:brightness-125"
                    style={{ height: `${(item.uploads / 50) * 100}%` }}
                    title={`${item.uploads} Uploads`}
                  ></div>
                </div>
                <span className="text-[11px] font-bold text-slate-400">{item.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Search Topics & Response Latency */}
        <div className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-6">
          <div>
            <h3 className="text-base font-bold text-white mb-1">Top Knowledge Trends</h3>
            <p className="text-xs text-slate-400 mb-4">Most queried topics</p>

            <div className="space-y-3">
              {data.most_searched_topics.map((t, idx) => (
                <div key={idx} className="p-3 rounded-2xl glass-card border border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200 truncate pr-2">{t.topic}</span>
                  <span className="font-mono text-blue-400 font-bold bg-blue-500/10 px-2 py-0.5 rounded-full border border-blue-500/20">
                    {t.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/20 text-xs">
            <div className="flex items-center space-x-2 text-emerald-300 font-bold mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Chroma Vector Health 100%</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Avg search response latency: <span className="font-bold text-white">{data.avg_response_time_ms} ms</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
