import React from 'react';
import { GameEvent, Choice } from '../types';

interface EventCardProps {
  event: GameEvent;
  onChoice: (outcome: Choice['outcome']) => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onChoice }) => {
  return (
    <div className="bg-slate-800/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-slate-700 animate-fade-in">
      <p className="text-slate-300 text-lg leading-relaxed mb-6">{event.description}</p>
      <div className="flex flex-col space-y-3">
        {event.choices.map((choice, index) => (
          <button
            key={index}
            onClick={() => onChoice(choice.outcome)}
            className="w-full text-left p-4 bg-slate-700/80 rounded-lg hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75 transition-all duration-200 ease-in-out transform hover:scale-105"
          >
            <span className="text-slate-100">{choice.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default EventCard;
