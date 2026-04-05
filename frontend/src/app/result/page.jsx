'use client';
import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Trophy, ArrowRight, RotateCcw, Star, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const LevelResult = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // URL se data nikalna (e.g., /result?score=90&level=1)
  const score = searchParams.get('score') || 0;
  const levelNumber = searchParams.get('level') || 1;

  return (
    <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center p-6 font-sans">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-slate-900/50 border border-cyan-500/30 rounded-[3rem] p-10 text-center backdrop-blur-xl relative overflow-hidden"
      >
        {/* Background Glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl"></div>

        <motion.div
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="inline-block p-6 bg-cyan-500/20 rounded-full mb-6 shadow-[0_0_40px_rgba(6,182,212,0.2)]">
            <Trophy className="text-cyan-400" size={60} />
          </div>

          <h1 className="text-4xl font-black italic uppercase tracking-tighter mb-2">
            Level <span className="text-cyan-500">Passed</span>
          </h1>
          <p className="text-slate-400 font-mono text-xs uppercase tracking-widest mb-8">
            Module 0{levelNumber} Successfully Decoded
          </p>

          {/* Score Circle */}
          <div className="relative w-32 h-32 mx-auto mb-10 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="64" cy="64" r="58"
                stroke="currentColor" strokeWidth="8"
                fill="transparent" className="text-white/5"
              />
              <circle
                cx="64" cy="64" r="58"
                stroke="currentColor" strokeWidth="8"
                fill="transparent" className="text-cyan-500"
                strokeDasharray={364.4}
                strokeDashoffset={364.4 - (364.4 * score) / 100}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black">{score}%</span>
              <span className="text-[10px] uppercase font-bold text-slate-500">Score</span>
            </div>
          </div>

          {/* Stats Summary */}
          <div className="grid grid-cols-2 gap-4 mb-10 text-left">
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
              <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Status</p>
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <CheckCircle2 size={14} /> Completed
              </div>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
              <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Reward</p>
              <div className="flex items-center gap-2 text-yellow-500 font-bold">
                <Star size={14} fill="currentColor" /> +50 XP
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3">
            <button
              onClick={() => router.push('/dashboard')}
              className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-2xl font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 group"
            >
              Continue to Dashboard
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={() => router.push(`/lms/${levelNumber}`)}
              className="w-full py-4 bg-white/5 hover:bg-white/10 text-slate-400 rounded-2xl font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw size={16} /> Replay Level
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LevelResult;