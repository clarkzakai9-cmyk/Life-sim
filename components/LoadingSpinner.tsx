
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex justify-center items-center p-8">
      <div className="flex flex-col items-center space-y-2">
        <div className="w-12 h-12 border-4 border-slate-600 border-t-cyan-400 rounded-full animate-spin"></div>
        <p className="text-slate-400">Thinking about your next move...</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
