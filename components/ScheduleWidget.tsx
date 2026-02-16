
import React from 'react';
import { SCHEDULE } from '../constants';

const ScheduleWidget: React.FC = () => {
  return (
    <div className="glass-card rounded-2xl p-6 h-full flex flex-col">
      <h2 className="text-lg font-semibold mb-6">Today's Schedule</h2>
      <div className="space-y-4">
        {SCHEDULE.map((event) => (
          <div key={event.id} className="flex gap-4 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-transparent hover:border-white/10 group">
            <div className="flex-shrink-0 flex flex-col items-center justify-center w-20 border-r border-white/10">
              <span className="text-xs font-bold text-blue-400 mono-num uppercase">{event.time.split(' ')[0]}</span>
              <span className="text-[10px] text-slate-500 font-bold uppercase">{event.time.split(' ')[1]}</span>
            </div>
            <div className="flex-grow">
              <p className="text-sm font-semibold group-hover:text-white transition-colors">{event.title}</p>
              <div className="flex mt-2 -space-x-2">
                {event.attendees.map((initial, i) => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-[#1a1a24] bg-slate-700 flex items-center justify-center text-[10px] font-bold text-white uppercase ring-1 ring-white/5">
                    {initial}
                  </div>
                ))}
                {event.attendees.length > 2 && (
                  <div className="w-6 h-6 rounded-full border-2 border-[#1a1a24] bg-blue-500 flex items-center justify-center text-[8px] font-bold text-white uppercase">
                    +{event.attendees.length - 2}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-6 border-t border-white/5 text-center">
        <button className="text-xs font-bold tracking-widest uppercase text-slate-500 hover:text-white transition-colors">
          Open Calendar
        </button>
      </div>
    </div>
  );
};

export default ScheduleWidget;
