'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useRouter } from 'next/navigation';
import { Send, BookOpen, Sparkles, Terminal, CheckCircle, X, Trophy, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const LevelWorkspace = () => {
  const { number } = useParams();
  const router = useRouter();
  
  // States
  const [levelData, setLevelData] = useState(null);
  const [userPrompt, setUserPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // New Quiz States
  const [selectedOption, setSelectedOption] = useState(null);
  const [isWrong, setIsWrong] = useState(false);

  // Fetch Level Data
  useEffect(() => {
    const fetchLevelData = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`http://localhost:5000/api/levels/${number}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setLevelData(res.data);
      } catch (err) {
        toast.error("Module load failed!");
        router.push('/dashboard');
      }
    };
    if (number) fetchLevelData();
  }, [number, router]);

  // AI Chat Logic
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
      toast.error("AI Communication Error!");
    } finally {
      setLoading(false);
    }
  };

  // Selection Logic
  const handleAnswerSelection = (index) => {
    setSelectedOption(index);
    setIsWrong(false); // Reset error when new option is picked
  };

  // Submit Logic
  const handleSubmitQuiz = async () => {
    if (selectedOption === null) {
      toast.error("Please select an option first!");
      return;
    }

    const correctIndex = levelData.questions[0].correctOptionIndex;

    if (selectedOption === correctIndex) {
      setIsSubmitting(true);
      toast.success("Correct! Synchronizing progress...");
      try {
        const token = localStorage.getItem('token');
        const res = await axios.post('http://localhost:5000/api/levels/complete', 
          { levelNumber: Number(levelData.levelNumber), score: 100 },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (res.data.success) {
          router.push('/dashboard');
          router.refresh(); 
        }
      } catch (err) {
        toast.error("Data synchronization failed.");
        setIsSubmitting(false);
      }
    } else {
      setIsWrong(true);
      toast.error("Incorrect response. Analyze the theory again.");
    }
  };

  if (!levelData) return (
    <div className="h-screen bg-[#020617] flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
    </div>
  );

  return (
    <div className="flex flex-col md:flex-row h-auto md:h-screen bg-[#020617] text-slate-100 overflow-x-hidden">
      
      {/* LEFT: Theory Section */}
      <div className="w-full md:w-[60%] border-r border-blue-900/30 overflow-y-auto p-6 md:p-12 custom-scrollbar bg-gradient-to-b from-[#020617] to-[#01040a]">
        <header className="flex items-center gap-6 mb-16">
          <div className="bg-blue-600 p-4 rounded-3xl shadow-[0_0_30px_rgba(37,99,235,0.3)]">
            <BookOpen size={32} className="text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
               <span className="text-blue-500 font-mono text-xs tracking-[0.2em] uppercase">Phase 0{levelData.levelNumber}</span>
               <div className="h-[1px] w-8 bg-blue-500/30"></div>
            </div>
            <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">
              {levelData.title}
            </h1>
          </div>
        </header>

        <div className="space-y-16">
          {levelData.content.map((item, idx) => (
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} key={idx} className="group relative">
              <div className="flex items-center gap-4 mb-6">
                <span className="flex-none w-10 h-10 rounded-full border border-blue-500/30 flex items-center justify-center font-mono text-blue-400 bg-blue-500/5">{idx + 1}</span>
                <h3 className="text-2xl font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">{item.topicTitle}</h3>
              </div>
              <div className="pl-14 space-y-6">
                <p className="text-slate-400 text-lg leading-relaxed font-light">{item.text}</p>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-8">
                  <div className="bg-red-500/5 border border-red-500/10 p-5 rounded-2xl relative overflow-hidden">
                    <div className="flex items-center gap-2 mb-3 text-red-400"><AlertTriangle size={14}/><span className="text-[10px] font-bold uppercase tracking-widest">Ineffective</span></div>
                    <p className="text-slate-300 text-sm italic font-mono">"{item.examplePrompt}"</p>
                  </div>
                  <div className="bg-emerald-500/5 border border-emerald-500/10 p-5 rounded-2xl relative overflow-hidden">
                    <div className="flex items-center gap-2 mb-3 text-emerald-400"><Sparkles size={14}/><span className="text-[10px] font-bold uppercase tracking-widest">Engineered</span></div>
                    <p className="text-slate-300 text-sm font-mono leading-relaxed">"{item.aiResponseExample}"</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Challenge Section */}
        <div className="relative mt-20 mb-10 group">
           <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
           <div className="relative bg-[#020617] border border-blue-500/30 p-10 rounded-[2.5rem] shadow-2xl">
            <h4 className="flex items-center gap-2 text-cyan-400 font-bold mb-6 uppercase text-xs tracking-[0.3em]"><Terminal size={18}/> Hands-on Challenge</h4>
            <p className="text-2xl font-medium text-slate-100 leading-snug mb-8">"{levelData.practiceTask.instruction}"</p>
            <button onClick={() => setShowQuiz(true)} className="w-full bg-blue-600 hover:bg-blue-500 text-white py-6 rounded-2xl font-black text-sm tracking-[0.2em] uppercase flex items-center justify-center gap-3 transition-all hover:scale-[1.02] shadow-lg shadow-blue-900/40">
              Verify Progress & Start Assessment
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT: AI Sandbox */}
      <div className="w-full md:w-[40%] bg-[#01040a] flex flex-col relative border-t md:border-t-0 border-blue-900/30">
        <div className="p-6 border-b border-blue-900/30 flex items-center justify-between bg-[#01040a]/80 backdrop-blur-xl sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></div>
            <span className="font-bold tracking-[0.2em] text-[10px] uppercase text-slate-400">Neural Sandbox v1.0</span>
          </div>
        </div>

        <div className="flex-1 p-8 overflow-y-auto space-y-6">
          {aiResponse ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-slate-900/50 border border-blue-500/10 p-8 rounded-3xl text-slate-300 font-mono text-sm leading-relaxed shadow-2xl">
              <div className="flex items-center gap-2 mb-4 opacity-40"><Sparkles size={12}/><span className="text-[10px] uppercase font-bold">Generated Intelligence</span></div>
              {aiResponse}
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center px-10 text-slate-500">
              <Sparkles size={32} className="mb-4 opacity-20" />
              <p className="text-sm">Sandbox is ready for your engineered prompts.</p>
            </div>
          )}
        </div>

        <div className="p-8 bg-[#020617] border-t border-blue-900/30">
          <div className="relative">
            <textarea value={userPrompt} onChange={(e) => setUserPrompt(e.target.value)} placeholder="Type your prompt here..." className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500/50 p-6 rounded-[2rem] h-40 outline-none transition-all resize-none font-mono text-sm text-blue-100 shadow-inner" />
            <button onClick={handleChat} disabled={loading || !userPrompt} className="absolute bottom-6 right-6 bg-blue-600 p-4 rounded-2xl hover:bg-blue-500 active:scale-90 transition-all disabled:opacity-50">
              {loading ? <div className="animate-spin h-6 w-6 border-2 border-t-transparent border-white rounded-full" /> : <Send size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* ASSESSMENT MODAL */}
      <AnimatePresence>
        {showQuiz && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/98 backdrop-blur-2xl z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.95, y: 30 }} animate={{ scale: 1, y: 0 }} className="bg-[#020617] border border-blue-500/20 p-8 md:p-12 rounded-[3rem] max-w-2xl w-full relative">
              <button onClick={() => { setShowQuiz(false); setSelectedOption(null); setIsWrong(false); }} className="absolute top-10 right-10 text-slate-500 hover:text-white transition-colors">
                <X size={28}/>
              </button>

              <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                  <Trophy className="text-blue-500" size={24} />
                  <span className="text-blue-500 font-bold uppercase tracking-[0.3em] text-[10px]">Verification Module</span>
                </div>
                <h2 className="text-3xl font-black text-white leading-tight">
                   {levelData.questions[0].questionText}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {levelData.questions[0].options.map((opt, i) => (
                  <button 
                    key={i} 
                    onClick={() => !isSubmitting && handleAnswerSelection(i)}
                    className={`w-full text-left p-6 border rounded-3xl transition-all flex items-center justify-between group
                      ${selectedOption === i 
                        ? 'bg-blue-600/20 border-blue-500' 
                        : 'bg-white/5 border-white/5 hover:bg-white/10'
                      }
                      ${isWrong && selectedOption === i ? 'border-red-500 bg-red-500/10' : ''}
                    `}
                  >
                    <span className={`text-lg font-medium ${selectedOption === i ? 'text-white' : 'text-slate-300'}`}>{opt}</span>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${selectedOption === i ? 'border-blue-500' : 'border-slate-700'} ${isWrong && selectedOption === i ? 'border-red-500' : ''}`}>
                      {selectedOption === i && <div className={`w-2.5 h-2.5 rounded-full ${isWrong ? 'bg-red-500' : 'bg-blue-500'}`} />}
                    </div>
                  </button>
                ))}
              </div>

              {isWrong && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-400 text-sm mt-4 text-center font-medium flex items-center justify-center gap-2">
                  <AlertTriangle size={14}/> Incorrect response. Try again.
                </motion.p>
              )}

              <div className="mt-10">
                <button 
                  onClick={handleSubmitQuiz}
                  disabled={isSubmitting || selectedOption === null}
                  className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white py-5 rounded-2xl font-black text-sm tracking-[0.2em] uppercase transition-all shadow-xl shadow-blue-900/40"
                >
                  {isSubmitting ? "Finalizing..." : "Submit Answer"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LevelWorkspace;