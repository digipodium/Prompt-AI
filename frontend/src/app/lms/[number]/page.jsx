'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useRouter } from 'next/navigation';
import { Send, BookOpen, Sparkles, Terminal, CheckCircle, X } from 'lucide-react';
import toast from 'react-hot-toast';

const LevelWorkspace = () => {
  const { number } = useParams();
  const router = useRouter();
  const [levelData, setLevelData] = useState(null);
  const [userPrompt, setUserPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);

  useEffect(() => {
    const fetchLevelData = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`http://localhost:5000/api/levels/${number}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setLevelData(res.data);
      } catch (err) {
        toast.error("Level load nahi ho paya!");
      }
    };
    fetchLevelData();
  }, [number]);

  const handleChat = async () => {
    if (!userPrompt.trim()) return;
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/ai/chat', 
        { prompt: userPrompt },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAiResponse(res.data.output);
    } catch (err) {
      toast.error("AI Error! Check Backend.");
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteLevel = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/users/complete-level', 
        { levelNumber: levelData.levelNumber },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Level Completed! 🎉");
      router.push('/dashboard');
    } catch (err) {
      toast.error("Progress save nahi hui.");
    }
  };

  if (!levelData) return <div className="h-screen bg-[#020617] flex items-center justify-center text-blue-400">Loading...</div>;

  return (
    <div className="flex h-screen bg-[#020617] text-slate-100 overflow-hidden">
      
      {/* LEFT: Theory Section */}
      <div className="w-[60%] border-r border-blue-900/30 overflow-y-auto p-8 custom-scrollbar">
        <header className="flex items-center gap-4 mb-10">
          <div className="bg-blue-600 p-3 rounded-2xl"><BookOpen size={24} /></div>
          <div>
            <h1 className="text-3xl font-bold italic">Level {levelData.levelNumber}</h1>
            <p className="text-blue-400">{levelData.title}</p>
          </div>
        </header>

        <div className="space-y-8">
          {levelData.content.map((item, idx) => (
            <div key={idx} className="space-y-3">
              <h3 className="text-xl font-bold text-white border-b border-blue-500/20 pb-2">{item.topicTitle}</h3>
              <p className="text-slate-400 text-lg leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        {/* Task Box */}
        <div className="bg-blue-600/10 border border-blue-500/30 p-6 rounded-3xl mt-10">
          <h4 className="flex items-center gap-2 text-blue-400 font-bold mb-2 uppercase text-xs"><Terminal size={16}/> Task</h4>
          <p className="text-lg italic">"{levelData.practiceTask.instruction}"</p>
          <button 
            onClick={() => setShowQuiz(true)}
            className="mt-6 w-full bg-green-600 hover:bg-green-500 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
          >
            <CheckCircle size={20} /> Finish Level & Take Quiz
          </button>
        </div>
      </div>

      {/* RIGHT: AI Playground */}
      <div className="w-[40%] bg-slate-950/40 flex flex-col">
        <div className="p-6 border-b border-blue-900/30 flex items-center gap-2">
          <Sparkles className="text-cyan-400" size={18} />
          <span className="font-bold">AI Playground</span>
        </div>

        <div className="flex-1 p-6 overflow-y-auto">
          {aiResponse ? (
            <div className="bg-blue-900/10 border border-blue-500/20 p-5 rounded-2xl whitespace-pre-wrap text-slate-300 shadow-inner">
              {aiResponse}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center opacity-20">
              <Sparkles size={48} />
              <p className="mt-2">Waiting for your prompt...</p>
            </div>
          )}
        </div>

        <div className="p-6 bg-[#020617] border-t border-blue-900/30">
          <div className="relative">
            <textarea
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              placeholder="Try the practice task here..."
              className="w-full bg-slate-900 border border-slate-800 focus:border-blue-500 p-4 rounded-2xl h-28 outline-none transition-all resize-none"
            />
            <button
              onClick={handleChat}
              disabled={loading || !userPrompt}
              className="absolute bottom-4 right-4 bg-blue-600 p-3 rounded-xl hover:scale-105 active:scale-95 transition-all"
            >
              {loading ? <div className="animate-spin h-5 w-5 border-2 border-t-transparent rounded-full" /> : <Send size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* QUIZ MODAL */}
      {showQuiz && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-6">
          <div className="bg-slate-900 border border-blue-500/30 p-8 rounded-[2rem] max-w-lg w-full relative">
            <button onClick={() => setShowQuiz(false)} className="absolute top-6 right-6 text-slate-500"><X /></button>
            <h2 className="text-2xl font-bold text-blue-400 mb-6">Level Assessment</h2>
            <p className="text-lg mb-6">Q: {levelData.questions[0].questionText}</p>
            <div className="space-y-3">
              {levelData.questions[0].options.map((opt, i) => (
                <button 
                  key={i} 
                  onClick={handleCompleteLevel}
                  className="w-full text-left p-4 bg-slate-800 hover:bg-blue-600/20 border border-slate-700 rounded-xl transition-all"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LevelWorkspace;