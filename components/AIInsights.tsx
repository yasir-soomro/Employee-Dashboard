
import React, { useState, useEffect } from 'react';
import { getExecutiveBriefing } from '../aiService';
import { Task, EventItem } from '../types';

interface AIInsightsProps {
  tasks: Task[];
  schedule: EventItem[];
}

const AIInsights: React.FC<AIInsightsProps> = ({ tasks, schedule }) => {
  const [briefing, setBriefing] = useState<string>("Synthesizing mission data...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function fetchBriefing() {
      const text = await getExecutiveBriefing(tasks, schedule);
      if (isMounted) {
        setBriefing(text);
        setLoading(false);
      }
    }
    fetchBriefing();
    return () => { isMounted = false; };
  }, [tasks.length]); // Refresh if task count changes

  return (
    <div className="glass-card rounded-2xl p-6 relative overflow-hidden group border-l-4 border-l-blue-500">
      <div className="absolute -right-8 -top-8 w-48 h-48 bg-blue-500/5 blur-[80px] group-hover:bg-blue-500/10 transition-all duration-1000"></div>
      <div className="flex items-start gap-5">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-xl shadow-blue-900/40 relative">
            <svg className={`w-6 h-6 ${loading ? 'animate-pulse' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            {loading && <div className="absolute inset-0 rounded-2xl border-2 border-white/20 animate-ping"></div>}
          </div>
        </div>
        <div className="flex-grow">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-xs font-black text-blue-400 uppercase tracking-[0.2em]">Intelligence Summary</h2>
            <div className="h-[1px] flex-grow bg-white/5"></div>
          </div>
          <p className="text-lg font-medium text-slate-100 leading-snug italic tracking-tight">
            "{briefing}"
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIInsights;
