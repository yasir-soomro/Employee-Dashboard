
import React from 'react';
import { ACTIVITIES } from '../constants';
import { ActivityItem } from '../types';

const ActivityFeed: React.FC = () => {
  const getIcon = (type: ActivityItem['type']) => {
    switch(type) {
      case 'approval': return <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg></div>;
      case 'assignment': return <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg></div>;
      case 'comment': return <div className="p-2 rounded-lg bg-purple-500/10 text-purple-500"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg></div>;
      case 'deadline': return <div className="p-2 rounded-lg bg-rose-500/10 text-rose-500"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div>;
      case 'file': return <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-500"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg></div>;
      default: return null;
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">Recent Activity</h2>
        <button className="text-xs text-blue-400 hover:text-blue-300 font-medium transition-colors">View All</button>
      </div>
      <div className="space-y-6 overflow-auto pr-2">
        {ACTIVITIES.map((item) => (
          <div key={item.id} className="flex gap-4 group">
            <div className="flex-shrink-0 mt-1">
              {getIcon(item.type)}
            </div>
            <div className="flex-grow">
              <p className="text-sm text-slate-300 group-hover:text-white transition-colors">{item.text}</p>
              <p className="text-xs text-slate-500 mt-1 mono-num">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;
