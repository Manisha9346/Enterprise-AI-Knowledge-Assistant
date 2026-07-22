import React, { useState, useEffect, useRef } from 'react';
import { useWorkspace } from '../context/WorkspaceContext';
import { chatAPI } from '../services/api';
import { CitationModal } from '../components/CitationModal';
import { ReasoningTimeline } from '../components/ReasoningTimeline';
import { ConfidenceBadge } from '../components/ConfidenceBadge';
import { 
  Send, 
  Plus, 
  MessageSquare, 
  Brain, 
  User, 
  ThumbsUp, 
  ThumbsDown, 
  Mic, 
  Loader2, 
  FileText, 
  Sparkles,
  HelpCircle
} from 'lucide-react';

export const ChatPage = () => {
  const { activeWorkspace } = useWorkspace();
  const [sessions, setSessions] = useState([]);
  const [currentSessionId, setCurrentSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedCitation, setSelectedCitation] = useState(null);
  const [feedbackGiven, setFeedbackGiven] = useState({});
  const messagesEndRef = useRef(null);

  const fetchSessions = async () => {
    try {
      const res = await chatAPI.getSessions();
      setSessions(res.data);
      if (res.data.length > 0 && !currentSessionId) {
        loadSession(res.data[0].id);
      }
    } catch (err) {
      console.error("Error loading chat sessions:", err);
    }
  };

  const loadSession = async (sessionId) => {
    setCurrentSessionId(sessionId);
    try {
      const res = await chatAPI.getSessionHistory(sessionId);
      setMessages(res.data.messages || []);
    } catch (err) {
      console.error("Error loading chat history:", err);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (queryToSend) => {
    const queryText = queryToSend || inputQuery;
    if (!queryText.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      content: queryText,
      created_at: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputQuery('');
    setLoading(true);

    try {
      const res = await chatAPI.query(
        queryText,
        activeWorkspace ? activeWorkspace.id : null,
        currentSessionId
      );

      const aiMsg = res.data;
      setMessages((prev) => [...prev, aiMsg]);
      if (!currentSessionId) {
        setCurrentSessionId(aiMsg.session_id);
        await fetchSessions();
      }
    } catch (err) {
      console.error("Error running RAG query:", err);
      const errorMsg = {
        id: Date.now() + 1,
        sender: 'ai',
        content: "I encountered an error retrieving answers from the RAG engine. Please ensure backend is running.",
        confidence_score: 50.0
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const startNewChat = () => {
    setCurrentSessionId(null);
    setMessages([]);
  };

  const handleFeedback = async (msgId, rating) => {
    try {
      await chatAPI.submitFeedback(msgId, rating);
      setFeedbackGiven((prev) => ({ ...prev, [msgId]: rating }));
    } catch (err) {
      console.error("Feedback submission error:", err);
    }
  };

  return (
    <div className="h-[calc(100vh-6rem)] flex gap-6">
      {/* Citation Inspector Modal */}
      <CitationModal
        citation={selectedCitation}
        onClose={() => setSelectedCitation(null)}
      />

      {/* Left Chat History Panel */}
      <div className="w-72 glass-panel rounded-3xl border border-slate-800 p-4 flex flex-col shrink-0">
        <button
          onClick={startNewChat}
          className="w-full py-2.5 px-4 mb-4 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 transition-all shadow-lg shadow-blue-600/25 flex items-center justify-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>New RAG Chat Session</span>
        </button>

        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-2">
          Chat History
        </div>

        <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
          {sessions.map((s) => (
            <button
              key={s.id}
              onClick={() => loadSession(s.id)}
              className={`w-full text-left p-3 rounded-2xl text-xs transition-all border ${
                currentSessionId === s.id
                  ? 'bg-blue-950/40 text-blue-300 border-blue-500/40 font-bold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900 border-transparent'
              }`}
            >
              <div className="flex items-center space-x-2 truncate">
                <MessageSquare className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span className="truncate">{s.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Conversational Chat Area */}
      <div className="flex-1 glass-panel rounded-3xl border border-slate-800 flex flex-col overflow-hidden">
        {/* Chat Workspace Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 text-white shadow-md">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">Conversational Knowledge Workspace</h2>
              <p className="text-[11px] text-slate-400">
                Active Context: <span className="font-semibold text-blue-400">{activeWorkspace?.name || 'All Documents'}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-xs text-emerald-400 font-semibold px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Gemini RAG Engine Ready</span>
          </div>
        </div>

        {/* Message Feed Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-4">
              <div className="p-5 rounded-3xl bg-blue-500/10 text-blue-400 border border-blue-500/20 glow-blue">
                <Sparkles className="w-10 h-10 animate-pulse" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Ask your Enterprise Documents</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Query policies, technical specifications, or SLA guidelines with exact page citations.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2 w-full pt-2">
                <button
                  onClick={() => handleSend("What data encryption standards are mandated?")}
                  className="p-3 rounded-2xl glass-card hover:bg-slate-900 border border-slate-800 text-xs text-slate-300 text-left transition-all hover:border-blue-500/40"
                >
                  💬 "What data encryption standards are mandated?"
                </button>
                <button
                  onClick={() => handleSend("What are the response SLA response time requirements?")}
                  className="p-3 rounded-2xl glass-card hover:bg-slate-900 border border-slate-800 text-xs text-slate-300 text-left transition-all hover:border-blue-500/40"
                >
                  💬 "What are the response SLA requirements?"
                </button>
              </div>
            </div>
          ) : (
            messages.map((msg, index) => (
              <div
                key={msg.id || index}
                className={`flex gap-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/20">
                    <Brain className="w-5 h-5" />
                  </div>
                )}

                <div className={`max-w-3xl space-y-3 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`p-5 rounded-3xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20 rounded-tr-none'
                        : 'glass-panel border border-slate-800/90 text-slate-200 rounded-tl-none'
                    }`}
                  >
                    {/* Reasoning Process Timeline if AI */}
                    {msg.sender === 'ai' && msg.reasoning_steps && (
                      <ReasoningTimeline steps={msg.reasoning_steps} />
                    )}

                    <div className="whitespace-pre-wrap font-sans text-xs sm:text-sm">
                      {msg.content}
                    </div>

                    {/* Source Citations Badges */}
                    {msg.sender === 'ai' && msg.citations && msg.citations.length > 0 && (
                      <div className="pt-4 mt-3 border-t border-slate-800/80">
                        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                          Verified Source Citations:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {msg.citations.map((c, cIdx) => (
                            <button
                              key={cIdx}
                              onClick={() => setSelectedCitation(c)}
                              className="px-3 py-1.5 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-semibold flex items-center space-x-1.5 transition-all shadow-sm"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              <span>{c.file_name} (Pg {c.page_number})</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* AI Metadata & Follow Up Buttons */}
                  {msg.sender === 'ai' && (
                    <div className="flex flex-col space-y-3 px-1">
                      <div className="flex items-center justify-between">
                        <ConfidenceBadge score={msg.confidence_score || 95.0} />

                        {/* Feedback Thumbs */}
                        <div className="flex items-center space-x-1 text-slate-500">
                          <button
                            onClick={() => handleFeedback(msg.id, 'positive')}
                            className={`p-1.5 rounded-lg hover:text-emerald-400 transition-colors ${
                              feedbackGiven[msg.id] === 'positive' ? 'text-emerald-400 bg-emerald-500/10' : ''
                            }`}
                          >
                            <ThumbsUp className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleFeedback(msg.id, 'negative')}
                            className={`p-1.5 rounded-lg hover:text-red-400 transition-colors ${
                              feedbackGiven[msg.id] === 'negative' ? 'text-red-400 bg-red-500/10' : ''
                            }`}
                          >
                            <ThumbsDown className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Recommended Follow-up Pills */}
                      {msg.follow_ups && msg.follow_ups.length > 0 && (
                        <div className="pt-2">
                          <div className="text-[10px] font-bold text-slate-400 uppercase mb-1.5 flex items-center">
                            <HelpCircle className="w-3 h-3 mr-1 text-purple-400" />
                            <span>Recommended Follow-up Questions:</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {msg.follow_ups.map((fu, fuIdx) => (
                              <button
                                key={fuIdx}
                                onClick={() => handleSend(fu)}
                                className="px-3 py-1 rounded-xl glass-card hover:bg-slate-800 text-[11px] font-medium text-slate-300 border border-slate-700/60 transition-all"
                              >
                                {fu}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {msg.sender === 'user' && (
                  <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-500 text-white flex items-center justify-center shrink-0 shadow-md">
                    <User className="w-5 h-5" />
                  </div>
                )}
              </div>
            ))
          )}

          {loading && (
            <div className="flex items-center space-x-3 text-xs text-slate-400 bg-slate-900/60 p-4 rounded-2xl w-fit">
              <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
              <span>Analyzing vector database & synthesizing Gemini answer...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center space-x-3"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask questions about your uploaded documents..."
              className="flex-1 px-4 py-3.5 rounded-2xl glass-input text-xs font-medium focus:ring-2 focus:ring-blue-500/40"
            />

            <button
              type="submit"
              disabled={loading || !inputQuery.trim()}
              className="p-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 transition-all shadow-lg shadow-blue-600/30 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
