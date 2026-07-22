import React, { useState } from 'react';
import { useWorkspace } from '../context/WorkspaceContext';
import { documentsAPI } from '../services/api';
import { 
  UploadCloud, 
  FileText, 
  Trash2, 
  CheckCircle, 
  AlertCircle, 
  Loader2, 
  Layers,
  Sparkles
} from 'lucide-react';

export const DocumentUploadPage = () => {
  const { activeWorkspace, documents, refreshDocuments } = useWorkspace();
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      uploadFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      uploadFile(e.target.files[0]);
    }
  };

  const uploadFile = async (file) => {
    if (!activeWorkspace) {
      setError('Please select or create an active workspace first.');
      return;
    }

    const ext = file.name.split('.').pop().toLowerCase();
    if (!['pdf', 'docx', 'doc', 'txt'].includes(ext)) {
      setError(`File extension .${ext} is not supported. Please upload PDF, DOCX, or TXT.`);
      return;
    }

    setError('');
    setSuccess('');
    setUploading(true);
    setProgress(20);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('workspace_id', activeWorkspace.id);

    try {
      setProgress(50);
      await documentsAPI.upload(formData);
      setProgress(100);
      setSuccess(`Successfully parsed and indexed "${file.name}" into ${activeWorkspace.name}!`);
      await refreshDocuments();
    } catch (err) {
      console.error("Upload error:", err);
      setError(err.response?.data?.detail || 'Failed to upload document');
    } finally {
      setTimeout(() => {
        setUploading(false);
        setProgress(0);
      }, 800);
    }
  };

  const handleDelete = async (id) => {
    try {
      await documentsAPI.delete(id);
      await refreshDocuments();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between p-6 rounded-3xl glass-panel border border-slate-800">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Document Processing & Vector Indexing</h1>
          <p className="text-xs text-slate-400 mt-1">
            Target Workspace: <span className="font-bold text-blue-400">{activeWorkspace?.name || 'Select Workspace'}</span>
          </p>
        </div>

        <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-400">
          <Layers className="w-4 h-4 text-purple-400" />
          <span>Supported Formats: PDF, DOCX, TXT</span>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center space-x-2">
          <CheckCircle className="w-4 h-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {/* Drag & Drop Dropzone */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`relative p-10 rounded-3xl glass-panel border-2 border-dashed transition-all text-center ${
          dragActive
            ? 'border-blue-500 bg-blue-950/30 scale-[1.01]'
            : 'border-slate-800 hover:border-slate-700 bg-slate-950/40'
        }`}
      >
        <input
          type="file"
          id="file-upload"
          onChange={handleChange}
          accept=".pdf,.docx,.doc,.txt"
          className="hidden"
        />

        <label htmlFor="file-upload" className="cursor-pointer space-y-4 inline-block">
          <div className="p-4 w-16 h-16 rounded-3xl bg-gradient-to-tr from-blue-600/20 to-purple-600/20 text-blue-400 border border-blue-500/30 mx-auto flex items-center justify-center shadow-xl">
            <UploadCloud className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Drag and drop your enterprise files here</h3>
            <p className="text-xs text-slate-400 mt-1">or click to browse from local computer</p>
          </div>
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-lg shadow-blue-600/30 transition-all">
            <Sparkles className="w-4 h-4" />
            <span>Select File to Upload</span>
          </div>
        </label>

        {uploading && (
          <div className="mt-6 max-w-md mx-auto space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-300 font-semibold">
              <span className="flex items-center space-x-2">
                <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
                <span>Parsing pages & generating vector embeddings...</span>
              </span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 transition-all duration-300 rounded-full"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {/* Uploaded Documents Table */}
      <div className="p-6 rounded-3xl glass-panel border border-slate-800">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-bold text-white">Uploaded Files ({documents.length})</h2>
          <span className="text-xs text-slate-400">Workspace: {activeWorkspace?.name || 'All'}</span>
        </div>

        {documents.length === 0 ? (
          <p className="text-xs text-slate-500 text-center py-8">No documents uploaded to this workspace yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                  <th className="pb-3 px-3">File Name</th>
                  <th className="pb-3 px-3">Format</th>
                  <th className="pb-3 px-3">Size</th>
                  <th className="pb-3 px-3">Pages</th>
                  <th className="pb-3 px-3">Chunks</th>
                  <th className="pb-3 px-3">Status</th>
                  <th className="pb-3 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {documents.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="py-3.5 px-3">
                      <div className="flex items-center space-x-2.5">
                        <FileText className="w-4 h-4 text-blue-400 shrink-0" />
                        <div>
                          <p className="font-bold text-white">{doc.file_name}</p>
                          <p className="text-[10px] text-slate-400 line-clamp-1">{doc.summary}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 uppercase font-mono text-purple-400">{doc.file_type}</td>
                    <td className="py-3.5 px-3 font-mono text-slate-300">
                      {(doc.file_size / 1024).toFixed(1)} KB
                    </td>
                    <td className="py-3.5 px-3 font-bold text-slate-200">{doc.page_count}</td>
                    <td className="py-3.5 px-3 font-bold text-indigo-300">{doc.chunk_count}</td>
                    <td className="py-3.5 px-3">
                      <span className="px-2.5 py-0.5 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                        Indexed
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <button
                        onClick={() => handleDelete(doc.id)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-slate-900 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
