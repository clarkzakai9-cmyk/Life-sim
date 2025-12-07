import React from 'react';
import { CharacterStats } from '../types';

interface GameOverScreenProps {
  stats: CharacterStats;
  summary: string[];
  onRestart: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ stats, summary, onRestart }) => {
  const reason = stats.health <= 0 ? "Your health ran out." : "You lived a full and long life.";
  
  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-slate-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-700 text-center animate-fade-in">
      <h2 className="text-3xl font-bold text-red-500 mb-2">Game Over</h2>
      <p className="text-lg text-slate-300 mb-4">You lived to be {stats.age} years old.</p>
      <p className="text-md text-slate-400 mb-6">{reason}</p>
      
      <div className="text-left bg-slate-900/50 p-4 rounded-lg max-h-60 overflow-y-auto mb-6 border border-slate-700">
        <h3 className="text-lg font-semibold text-cyan-400 mb-2">Your Life Story</h3>
        <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
            {summary.slice(-10).map((event, index) => (
                <li key={index}>{event}</li>
            ))}
             {summary.length > 10 && <li>...and many more moments.</li>}
        </ul>
      </div>

      <button
        onClick={onRestart}
        className="px-8 py-3 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75 transition-all duration-200 transform hover:scale-105"
      >
        Live Another Life
      </button>
    </div>
  );
};

export default GameOverScreen;
