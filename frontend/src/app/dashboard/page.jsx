'use client'
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { Lock, CheckCircle, Play, Star, ChevronRight, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [levels, setLevels] = useState([]);
  const [userCurrentLevel, setUserCurrentLevel] = useState(1);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          router.push('/login');
          return;
        }

        const [levelsRes, userRes] = await Promise.all([
          axios.get('http://localhost:5000/api/levels', { headers: { Authorization: `Bearer ${token}` } }),
          axios.get('http://localhost:5000/api/users/profile', { headers: { Authorization: `Bearer ${token}` } })
        ]);
        
        setLevels(levelsRes.data);
        setUserCurrentLevel(userRes.data.user.currentLevel || 1);
      } catch (err) {
        console.error("Data fetch error:", err);
        toast.error("Progress fetch failed.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [router]);

  if (loading) return (
    <div className="h-screen bg-[#050505] flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white p-4 md:p-20 font-sans overflow-x-hidden selection:bg-cyan-500/30">
      
      {/* Header Section */}
      <header className="text-center mb-24 relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-block px-4 py-1 border border-cyan-500/30 rounded-full bg-cyan-500/5 mb-4"
        >
          <span className="text-[10px] font-mono tracking-[0.3em] text-cyan-400 uppercase">Neural Learning Curriculum</span>
        </motion.div>
        
        <motion.h1 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-4xl md:text-7xl font-black tracking-tighter italic uppercase"
        >
          Learning <span className="text-cyan-500">Path</span>
        </motion.h1>
        
        <div className="flex justify-center items-center gap-4 mt-6">
          <div className="h-[1px] w-12 md:w-24 bg-gradient-to-r from-transparent to-cyan-500"></div>
          <Zap className="text-cyan-400 fill-cyan-400 animate-pulse" size={20} />
          <div className="h-[1px] w-12 md:w-24 bg-gradient-to-l from-transparent to-cyan-500"></div>
        </div>
      </header>

      {/* Snake Path Container */}
      <div className="max-w-5xl mx-auto relative flex flex-col items-center gap-32">
        
        {/* Main Neon Connector Line (Desktop) */}
        <div className="absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-500/40 via-blue-600/20 to-transparent left-1/2 -translate-x-1/2 hidden md:block" />

        {levels.map((level, index) => {
          const isLocked = level.levelNumber > userCurrentLevel;
          const isCompleted = level.levelNumber < userCurrentLevel;
          const isCurrent = level.levelNumber === userCurrentLevel;

          // Snake logic: Alternate left and right for Desktop
          const alignmentClass = index % 2 === 0 ? "md:self-start md:ml-12" : "md:self-end md:mr-12";

          return (
            <motion.div
              key={level._id}
              initial={{ x: index % 2 === 0 ? -50 : 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`relative z-10 w-full max-w-md ${alignmentClass}`}
            >
              {/* Card Container */}
              <div 
                className={`group relative p-8 rounded-[2.5rem] border transition-all duration-500 overflow-hidden backdrop-blur-sm ${
                  isLocked 
                  ? 'border-white/5 bg-white/[0.01] opacity-60 grayscale' 
                  : isCurrent 
                  ? 'border-cyan-500/50 bg-slate-900/80 shadow-[0_0_50px_-15px_rgba(6,182,212,0.3)]' 
                  : 'border-emerald-500/30 bg-emerald-500/[0.02]'
                }`}
              >
                {/* Horizontal Connector Line (Only for Desktop) */}
                <div className={`absolute top-1/2 w-20 h-[2px] bg-gradient-to-r from-cyan-500/30 to-transparent hidden md:block 
                  ${index % 2 === 0 ? 'left-full ml-2' : 'right-full mr-2 rotate-180'}`} 
                />

                <div className="flex justify-between items-start mb-8">
                  <div className="flex flex-col">
                    <span className={`text-xs font-mono font-bold uppercase tracking-widest mb-1 ${isLocked ? 'text-slate-600' : 'text-cyan-500'}`}>
                      Module 0{level.levelNumber}
                    </span>
                    <h2 className={`text-2xl font-black italic tracking-tight uppercase ${isLocked ? 'text-slate-500' : 'text-white'}`}>
                      {level.title}
                    </h2>
                  </div>
                  
                  {/* Status Icon */}
                  <div className={`p-4 rounded-2xl transition-all ${
                    isLocked ? 'bg-white/5' : isCompleted ? 'bg-emerald-500/10' : 'bg-cyan-500/20 shadow-[0_0_20px_rgba(6,182,212,0.2)]'
                  }`}>
                    {isLocked ? (
                      <Lock className="text-slate-700" size={22} />
                    ) : isCompleted ? (
                      <CheckCircle className="text-emerald-500" size={22} />
                    ) : (
                      <Play className="text-cyan-400 fill-cyan-400" size={22} />
                    )}
                  </div>
                </div>
                
                <p className="text-slate-500 text-sm mb-10 leading-relaxed font-medium italic">
                  {isLocked ? "Secure protocol active. Completion of previous phase required." : level.description}
                </p>

                <button
                  onClick={() => !isLocked && router.push(`/lms/${level.levelNumber}`)}
                  disabled={isLocked}
                  className={`w-full py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 ${
                    isLocked 
                    ? 'bg-white/5 text-slate-700 cursor-not-allowed border border-white/5' 
                    : isCompleted
                    ? 'bg-transparent text-emerald-500 border border-emerald-500/30 hover:bg-emerald-500/5'
                    : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-xl shadow-cyan-900/40 hover:scale-[1.02] active:scale-95'
                  }`}
                >
                  {isLocked ? 'Access Denied' : isCompleted ? 'Re-review Module' : 'Initiate Sequence'}
                  {!isLocked && <ChevronRight size={14} />}
                </button>

                {/* Decorative Pattern Background */}
                <div className="absolute -bottom-6 -right-6 text-white/[0.02] font-black text-8xl italic pointer-events-none select-none">
                  0{level.levelNumber}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Footer Visual */}
      <footer className="mt-32 text-center text-slate-700 font-mono text-[10px] tracking-[0.5em] uppercase pb-10">
        End of Curriculum v1.0
      </footer>
    </div>
  );
};

export default Dashboard;