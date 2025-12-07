
import React from 'react';
import { CharacterStats, LifeStage } from '../types';

interface CharacterStatsProps {
  stats: CharacterStats;
  lifeStage: LifeStage;
}

const StatItem: React.FC<{ icon: string; value: string | number; label: string; color: string }> = ({ icon, value, label, color }) => (
    <div className="flex items-center space-x-2 bg-slate-800 p-2 rounded-lg">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${color}`}>
            <span className="material-icons-outlined text-slate-900">{icon}</span>
        </div>
        <div>
            <div className="text-sm font-bold text-white">{value}</div>
            <div className="text-xs text-slate-400">{label}</div>
        </div>
    </div>
);

const CharacterStatsDisplay: React.FC<CharacterStatsProps> = ({ stats, lifeStage }) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm p-4 rounded-xl border border-slate-700 shadow-lg sticky top-4 z-10">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-white">Age: {stats.age}</h2>
            <span className="px-3 py-1 text-sm font-semibold text-cyan-200 bg-cyan-900/50 rounded-full">{lifeStage}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
           <div className="flex items-center space-x-3 bg-slate-700/50 p-3 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                <div className="flex-1">
                    <div className="w-full bg-slate-600 rounded-full h-2.5">
                        <div className="bg-red-500 h-2.5 rounded-full" style={{ width: `${stats.health}%` }}></div>
                    </div>
                </div>
                <span className="font-mono text-sm text-red-300">{stats.health}</span>
           </div>
           <div className="flex items-center space-x-3 bg-slate-700/50 p-3 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <div className="flex-1">
                    <div className="w-full bg-slate-600 rounded-full h-2.5">
                        <div className="bg-yellow-500 h-2.5 rounded-full" style={{ width: `${stats.happiness}%` }}></div>
                    </div>
                </div>
                <span className="font-mono text-sm text-yellow-300">{stats.happiness}</span>
           </div>
           <div className="flex items-center space-x-3 bg-slate-700/50 p-3 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /></svg>
                <div className="flex-1">
                    <div className="w-full bg-slate-600 rounded-full h-2.5">
                        <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${(stats.wealth / 1000) * 100}%` }}></div>
                    </div>
                </div>
                <span className="font-mono text-sm text-green-300">${stats.wealth}</span>
           </div>
        </div>
    </div>
  );
};

export default CharacterStatsDisplay;
