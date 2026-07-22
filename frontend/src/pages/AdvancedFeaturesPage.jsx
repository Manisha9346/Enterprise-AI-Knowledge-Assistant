import React, { useState } from 'react';
import { 
  Sparkles, 
  Eye, 
  Mic, 
  Volume2, 
  Network, 
  Cpu, 
  FileCheck2, 
  Play, 
  CheckCircle,
  FileCode,
  Zap
} from 'lucide-react';

export const AdvancedFeaturesPage = () => {
  const [activeTab, setActiveTab] = useState('speech');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechText, setSpeechText] = useState("Enterprise AI Knowledge Assistant RAG system is online and ready for voice query processing.");
  const [listening, setListening] = useState(false);

  // Text-to-speech using Web Speech API
  const handleSpeak = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(speechText);
      utterance.onend = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Text-to-Speech is supported in modern browsers!");
    }
  };

  // Speech-to-text using Web Speech API
  const handleListen = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.onstart = () => setListening(true);
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setSpeechText(transcript);
        setListening(false);
      };
      recognition.onerror = () => setListening(false);
      recognition.start();
    } else {
      alert("Speech-to-Text microphone input is supported in Chrome, Edge, and Safari.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-3xl glass-panel border border-slate-800 bg-gradient-to-r from-purple-950/40 via-slate-900 to-blue-950/40">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span>Next-Gen Enterprise Suite Roadmap</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white">Future-Ready Multimodal AI Features</h1>
          <p className="text-xs text-slate-400 mt-1">
            Voice STT/TTS interaction, EasyOCR for scanned PDF ingestion, and Knowledge Graph visualizers
          </p>
        </div>

        {/* Tab Navigation Buttons */}
        <div className="flex items-center space-x-2 p-1.5 rounded-2xl glass-card border border-slate-800">
          <button
            onClick={() => setActiveTab('speech')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
              activeTab === 'speech' ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Mic className="w-4 h-4" />
            <span>Voice STT / TTS</span>
          </button>

          <button
            onClick={() => setActiveTab('ocr')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
              activeTab === 'ocr' ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>OCR PDF Parser</span>
          </button>

          <button
            onClick={() => setActiveTab('graph')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
              activeTab === 'graph' ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Network className="w-4 h-4" />
            <span>Knowledge Graph</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Voice STT & TTS */}
      {activeTab === 'speech' && (
        <div className="p-8 rounded-3xl glass-panel border border-slate-800 space-y-6 animate-fadeIn">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/30">
              <Mic className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Interactive Speech-to-Text & Text-to-Speech</h2>
              <p className="text-xs text-slate-400">Speak queries directly to the AI and listen to synthesized RAG answers.</p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-4">
            <label className="block text-xs font-semibold text-slate-300">Speech Prompt Text Box:</label>
            <textarea
              rows="3"
              value={speechText}
              onChange={(e) => setSpeechText(e.target.value)}
              className="w-full px-4 py-3 rounded-xl glass-input text-xs font-mono"
            />

            <div className="flex items-center space-x-4">
              <button
                onClick={handleListen}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold text-white transition-all flex items-center space-x-2 ${
                  listening ? 'bg-red-600 animate-pulse' : 'bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/30'
                }`}
              >
                <Mic className="w-4 h-4" />
                <span>{listening ? "Listening (Speak Now)..." : "Start Voice Input (STT)"}</span>
              </button>

              <button
                onClick={handleSpeak}
                disabled={isSpeaking}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 transition-all shadow-lg shadow-purple-600/30 flex items-center space-x-2"
              >
                <Volume2 className="w-4 h-4" />
                <span>{isSpeaking ? "Speaking Audio..." : "Read Aloud (TTS)"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: EasyOCR PDF Parser */}
      {activeTab === 'ocr' && (
        <div className="p-8 rounded-3xl glass-panel border border-slate-800 space-y-6 animate-fadeIn">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/30">
              <Eye className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">EasyOCR Scanned PDF & Image Parser</h2>
              <p className="text-xs text-slate-400">Extracts text from scanned documents, receipts, and images with PyTorch OCR.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white">Scanned PDF Preview</span>
                <span className="px-2 py-0.5 text-[10px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded">
                  Scanned Image
                </span>
              </div>
              <div className="h-48 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 text-xs font-mono p-4 text-center">
                📄 [Scanned_Audit_Receipt_2026.png] <br />
                (Non-selectable bitmap PDF page)
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-400 flex items-center">
                  <CheckCircle className="w-3.5 h-3.5 mr-1" />
                  EasyOCR Extracted Text
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded">
                  Confidence 99.2%
                </span>
              </div>
              <div className="h-48 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 font-mono text-xs p-4 overflow-y-auto leading-relaxed">
                "Audit Certificate ID: #98421-SOC2<br />
                Issued To: Enterprise Cloud Solutions Corp<br />
                Compliance Standard: ISO/IEC 27001:2022 & SOC2 Type II<br />
                Audit Result: FULL COMPLIANCE<br />
                Validation Hash: 0x9f82a1b7..."
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Knowledge Graph Visualizer */}
      {activeTab === 'graph' && (
        <div className="p-8 rounded-3xl glass-panel border border-slate-800 space-y-6 animate-fadeIn">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
              <Network className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">LangGraph & Entity Knowledge Graph Network</h2>
              <p className="text-xs text-slate-400">Visual mapping of entity links between policy files, compliance rules, and SLA clauses.</p>
            </div>
          </div>

          <div className="relative h-72 rounded-2xl bg-slate-950/80 border border-slate-800 p-6 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] opacity-10"></div>

            {/* Interactive Node Graph Illustration */}
            <div className="relative z-10 w-full max-w-xl flex items-center justify-between">
              {/* Node 1 */}
              <div className="p-4 rounded-2xl glass-card border border-blue-500/40 text-center glow-blue">
                <FileCode className="w-6 h-6 text-blue-400 mx-auto mb-1" />
                <p className="text-xs font-bold text-white">Security Policy.pdf</p>
                <p className="text-[10px] text-blue-300">Document Node</p>
              </div>

              <div className="h-0.5 flex-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 mx-4 relative">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[9px] font-mono text-indigo-300 bg-slate-900 px-2 py-0.5 rounded border border-indigo-500/30">
                  REQUIRES_ENCRYPTION
                </span>
              </div>

              {/* Node 2 */}
              <div className="p-4 rounded-2xl glass-card border border-purple-500/40 text-center glow-purple">
                <Zap className="w-6 h-6 text-purple-400 mx-auto mb-1" />
                <p className="text-xs font-bold text-white">AES-256 Mandate</p>
                <p className="text-[10px] text-purple-300">Entity Rule Node</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
