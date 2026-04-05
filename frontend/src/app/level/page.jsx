'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'next/navigation';
import { Send, BookOpen, Sparkles, Terminal, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const LevelWorkspace = () => {
  const { id } = useParams(); // URL se level number milega
  const [levelData, setLevelData] = useState(null);
  const [userPrompt, setUserPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [loading, setLoading] = useState(false);

  // 1. Level Content Fetch Karein
  useEffect(() => {
    const fetchLevelData = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`http://localhost:5000/api/levels/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setLevelData(res.data);
      } catch (err) {
        toast.error("Level load nahi ho paya!");
      }
    };
    fetchLevelData();
  }, [id]);

  // 2. AI se baat karne ka function
  const handleChat = async () => {
    if (!userPrompt) return;
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/ai/chat', 
        { prompt: userPrompt },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAiResponse(res.data.output);
    } catch (err) {
      toast.error("AI Response mein error hai!");
    } finally {
      setLoading(false);
    }
  };

  if (!levelData) return <div className="h-screen bg-[#020617] flex items-center justify-center text-blue-400">Loading Journey...</div>;

  return (
    <div className="flex flex-col md:flex-row h-auto md:h-screen bg-[#020617] text-slate-100 overflow-x-hidden font-sans">
      
      {/* LEFT SIDE: LMS / THEORY (60% Partition) */}
      <div className="w-full md:w-[60%] border-r border-blue-900/30 flex flex-col overflow-y-auto custom-scrollbar">
        <div className="p-4 md:p-8 space-y-10">
          <header className="flex items-center gap-4">
            <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-600/20">
              <BookOpen className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-bold uppercase tracking-tight italic">Level {levelData.levelNumber}</h1>
              <p className="text-blue-400 font-medium">{levelData.title}</p>
            </div>
          </header>

          {/* Theory Content */}
          <div className="space-y-8">
            {levelData.content.map((item, idx) => (
              <div key={idx} className="space-y-4">
                <h3 className="text-xl font-bold text-white border-b border-blue-500/20 pb-2">{item.topicTitle}</h3>
                <p className="text-slate-400 leading-relaxed text-lg">{item.text}</p>
                
                <div className="bg-slate-900/50 border border-blue-500/10 p-5 rounded-2xl italic text-blue-100">
                  <span className="text-blue-500 font-bold not-italic text-xs block mb-2 uppercase">Example Prompt:</span>
                  "{item.examplePrompt}"
                </div>
              </div>
            ))}
          </div>

          {/* Task Box */}
          <div className="bg-blue-600/10 border border-blue-500/30 p-6 rounded-3xl mt-10">
            <h4 className="flex items-center gap-2 text-blue-400 font-bold mb-3 uppercase tracking-widest text-sm">
              <Terminal size={18} /> Objective
            </h4>
            <p className="text-lg font-medium">{levelData.practiceTask.instruction}</p>
            <p className="text-slate-500 text-sm mt-3 italic">Hint: {levelData.practiceTask.hint}</p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: AI PLAYGROUND (40% Partition) */}
      <div className="w-full md:w-[40%] bg-slate-950/40 flex flex-col relative border-t md:border-t-0 border-blue-900/30">
        <header className="p-6 border-b border-blue-900/30 flex items-center gap-3">
          <Sparkles className="text-cyan-400" size={20} />
          <h2 className="text-xl font-bold italic">AI Playground</h2>
        </header>

        {/* AI Output Area */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {aiResponse ? (
            <div className="bg-blue-900/10 border border-blue-500/20 p-5 rounded-2xl text-slate-300 leading-relaxed shadow-inner">
              <span className="text-xs font-bold text-blue-400 uppercase block mb-3">AI Response</span>
              <div className="whitespace-pre-wrap">{aiResponse}</div>
            </div>
          ) : (
            <div className="h-40 md:h-full flex flex-col items-center justify-center text-slate-700 opacity-30 text-center">
              <Sparkles size={60} className="mb-4" />
              <p className="font-bold">Result will appear here</p>
            </div>
          )}
        </div>

        {/* Input Field */}
        <div className="p-6 bg-[#020617] border-t border-blue-900/30">
          <div className="relative group">
            <textarea
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              placeholder="Type your prompt here..."
              className="w-full bg-slate-900 border border-slate-800 focus:border-blue-500 p-4 pr-14 rounded-2xl h-32 outline-none transition-all resize-none text-white placeholder:text-slate-700"
            />
            <button
              onClick={handleChat}
              disabled={loading || !userPrompt}
              className="absolute bottom-4 right-4 bg-blue-600 hover:bg-blue-500 p-3 rounded-xl shadow-lg shadow-blue-600/30 active:scale-95 transition-all disabled:bg-slate-800"
            >
              {loading ? <div className="animate-spin h-5 w-5 border-2 border-white/20 border-t-white rounded-full" /> : <Send size={20} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LevelWorkspace;