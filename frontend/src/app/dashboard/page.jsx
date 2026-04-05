'use client'
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { Lock, CheckCircle, Play } from 'lucide-react';

const Dashboard = () => {
  const [levels, setLevels] = useState([]);
  const [userCurrentLevel, setUserCurrentLevel] = useState(1);
  const router = useRouter();

  useEffect(() => {
    const fetchLevels = async () => {
      try {
        const token = localStorage.getItem('token');
        // 1. Saare levels fetch karein
        const res = await axios.get('http://localhost:5000/api/levels', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setLevels(res.data);

        // 2. User ki progress fetch karein (Profile API se)
        const userRes = await axios.get('http://localhost:5000/api/users/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUserCurrentLevel(userRes.data.currentLevel);
      } catch (err) {
        console.error("Error fetching levels:", err);
      }
    };
    fetchLevels();
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
          Prompt Engineering Journey
        </h1>
        <p className="text-gray-400 mt-2">Level up your AI interaction skills</p>
      </header>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {levels.map((level) => {
          const isLocked = level.levelNumber > userCurrentLevel;
          const isCompleted = level.levelNumber < userCurrentLevel;

          return (
            <div 
              key={level._id}
              className={`relative group p-6 rounded-2xl border-2 transition-all duration-500 ${
                isLocked 
                ? 'border-gray-800 bg-gray-900/50 opacity-60' 
                : 'border-cyan-500/30 bg-gray-900 hover:border-cyan-400 shadow-lg shadow-cyan-500/10'
              }`}
            >
              {/* Level Number Badge */}
              <div className="absolute -top-3 -left-3 w-10 h-10 bg-cyan-600 rounded-full flex items-center justify-center font-bold shadow-lg">
                {level.levelNumber}
              </div>

              <div className="flex justify-end mb-4">
                {isLocked ? (
                  <Lock className="text-gray-600" size={24} />
                ) : isCompleted ? (
                  <CheckCircle className="text-green-500" size={24} />
                ) : (
                  <Play className="text-cyan-400 animate-pulse" size={24} />
                )}
              </div>

              <h2 className="text-xl font-bold mb-2">{level.title}</h2>
              <p className="text-gray-400 text-sm mb-6 line-clamp-2">
                {level.description}
              </p>

              <button
                onClick={() => !isLocked && router.push(`/lms/${level.levelNumber}`)}
                disabled={isLocked}
                className={`w-full py-2.5 rounded-xl font-semibold transition-all ${
                  isLocked 
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-md'
                }`}
              >
                {isLocked ? 'Locked' : isCompleted ? 'Review Level' : 'Start Challenge'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;