import React, { useState } from 'react';
import { useWorkspace } from '../context/WorkspaceContext';
import { Layers, Plus, Trash2, CheckCircle2, FileText, FolderPlus, ArrowRight } from 'lucide-react';

export const WorkspacesPage = () => {
  const { workspaces, activeWorkspace, selectWorkspace, createWorkspace, deleteWorkspace } = useWorkspace();
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState('#3b82f6');
  const [loading, setLoading] = useState(false);

  const colors = [
    '#3b82f6', // Blue
    '#8b5cf6', // Purple
    '#10b981', // Emerald
    '#f59e0b', // Amber
    '#ec4899', // Pink
    '#06b6d4', // Cyan
  ];

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name) return;
    setLoading(true);
    try {
      await createWorkspace(name, description, color);
      setName('');
      setDescription('');
      setShowModal(false);
    } catch (err) {
      console.error("Failed to create workspace:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between p-6 rounded-3xl glass-panel border border-slate-800">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Knowledge Workspaces</h1>
          <p className="text-xs text-slate-400 mt-1">
            Isolate vector index boundaries by project, department, or client domain
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 rounded-xl font-bold text-xs text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/30 flex items-center space-x-2"
        >
          <FolderPlus className="w-4 h-4" />
          <span>Create Workspace</span>
        </button>
      </div>

      {/* Workspace Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workspaces.map((ws) => {
          const isActive = activeWorkspace && activeWorkspace.id === ws.id;
          return (
            <div
              key={ws.id}
              className={`p-6 rounded-3xl glass-panel border transition-all relative group ${
                isActive
                  ? 'border-blue-500/80 bg-blue-950/20 shadow-xl shadow-blue-500/10'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-md font-bold"
                    style={{ backgroundColor: ws.color }}
                  >
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{ws.name}</h3>
                    <p className="text-[11px] text-slate-400">Created {new Date(ws.created_at).toLocaleDateString()}</p>
                  </div>
                </div>

                <button
                  onClick={() => deleteWorkspace(ws.id)}
                  title="Delete Workspace"
                  className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-slate-900 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-slate-300 mb-6 line-clamp-2 min-h-[2rem]">
                {ws.description || "No workspace description provided."}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-slate-800/80">
                <div className="flex items-center space-x-1.5 text-xs text-slate-400 font-semibold">
                  <FileText className="w-4 h-4 text-blue-400" />
                  <span>{ws.document_count || 0} Documents</span>
                </div>

                <button
                  onClick={() => selectWorkspace(ws)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                    isActive
                      ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-700'
                  }`}
                >
                  <span>{isActive ? "Active Workspace" : "Switch Workspace"}</span>
                  {isActive ? <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" /> : <ArrowRight className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal for Creating Workspace */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-md p-6 rounded-3xl glass-panel border border-slate-700 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-1">Create Knowledge Workspace</h3>
            <p className="text-xs text-slate-400 mb-5">Define a new isolated vector database segment</p>

            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Workspace Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Legal & SOC2 Compliance"
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Description</label>
                <textarea
                  rows="3"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the scope of documents stored here..."
                  className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Theme Color Badge</label>
                <div className="flex items-center space-x-3">
                  {colors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      className={`w-7 h-7 rounded-full border-2 transition-all ${
                        color === c ? 'border-white scale-110' : 'border-transparent opacity-60'
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-lg shadow-blue-600/30"
                >
                  {loading ? "Creating..." : "Create Workspace"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
