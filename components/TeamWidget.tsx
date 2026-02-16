
import React from 'react';
import { TEAM } from '../constants';

const TeamWidget: React.FC = () => {
  return (
    <div className="glass-card rounded-2xl p-6 h-full">
      <h2 className="text-lg font-semibold mb-6 flex justify-between items-center">
        Team Members
        <span className="text-xs font-normal text-slate-500">
          <span className="text-emerald-400 font-bold">5</span> Online
        </span>
      </h2>
      <div className="flex flex-wrap gap-4">
        {TEAM.map((member) => (
          <div key={member.id} className="relative group cursor-pointer">
            <div className="w-12 h-12 rounded-full ring-2 ring-white/5 p-0.5 group-hover:ring-blue-400/50 transition-all duration-300">
              <img 
                src={member.avatar} 
                alt={member.name} 
                className="w-full h-full rounded-full object-cover filter grayscale-[0.3] group-hover:grayscale-0 transition-all" 
              />
            </div>
            <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#111827] ${
              member.status === 'online' ? 'bg-emerald-500' : member.status === 'busy' ? 'bg-rose-500' : 'bg-slate-500'
            }`}></div>
            
            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-slate-900 border border-white/10 rounded-lg text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
              <p className="font-bold">{member.name}</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-tighter">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamWidget;
