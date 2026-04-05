import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#020617] text-slate-100 p-6 overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-900/20 blur-[150px] rounded-full -z-10"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-cyan-900/20 blur-[150px] rounded-full -z-10"></div>

      <div className="max-w-3xl text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-bold uppercase tracking-widest mb-4">
          <Sparkles size={14} /> AI-Powered Training
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500">
          Master Prompt Engineering with <span className="text-blue-500">PromptAI</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Level up your AI skills through interactive challenges, real-time playground, and a gamified learning path.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <a 
            href="/Signup" 
            className="w-full sm:w-auto px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl shadow-xl shadow-blue-900/40 transition-all flex items-center justify-center gap-3 active:scale-95"
          >
            Get Started Free <ArrowRight size={20} />
          </a>
          <a 
            href="/Login" 
            className="w-full sm:w-auto px-10 py-5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-white font-bold rounded-2xl transition-all active:scale-95"
          >
            Login
          </a>
        </div>
      </div>

      <div className="mt-24 border-t border-slate-800/50 pt-10 w-full max-w-4xl opacity-50">
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-xs font-bold uppercase tracking-widest">
          <span>Interactive Levels</span>
          <span>AI Playground</span>
          <span>Progression Tracking</span>
        </div>
      </div>
    </div>
  );
};

export default Home;
