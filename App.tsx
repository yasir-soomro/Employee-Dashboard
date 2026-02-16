
import React, { useState, useEffect, useMemo } from 'react';
import TypingHeader from './components/TypingHeader';
import StatGrid from './components/StatCards';
import TaskBoard from './components/TaskBoard';
import ActivityFeed from './components/ActivityFeed';
import ScheduleWidget from './components/ScheduleWidget';
import TeamWidget from './components/TeamWidget';
import Announcements from './components/Announcements';
import AIInsights from './components/AIInsights';
import { getTechnicalStrategy } from './aiService';
import { TASKS as initialTasks, SCHEDULE } from './constants';
import { Task } from './types';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Sync AI Advice when a task is selected
  useEffect(() => {
    if (selectedTask) {
      setLoadingAdvice(true);
      getTechnicalStrategy(selectedTask.title).then(advice => {
        setAiAdvice(advice);
        setLoadingAdvice(false);
      });
    } else {
      setAiAdvice(null);
    }
  }, [selectedTask?.id]);

  const filteredTasks = useMemo(() => {
    if (!searchQuery) return tasks;
    return tasks.filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [tasks, searchQuery]);

  const handleTaskToggle = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === 'done' ? 'todo' : 'done' } : t));
  };

  return (
    <div className="min-h-screen p-4 md:p-8 lg:p-12 max-w-[1600px] mx-auto relative">
      {/* Navigation Layer */}
      <nav className="flex justify-between items-center mb-16 reveal">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl animated-gradient p-[2px] shadow-2xl shadow-blue-500/20 group hover:rotate-6 transition-all">
            <div className="w-full h-full bg-[#0f0f17] rounded-[13px] flex items-center justify-center font-black text-2xl text-white">E</div>
          </div>
          <div className="hidden sm:block">
            <span className="text-3xl font-black tracking-tighter text-white">EliteCorp</span>
            <span className="block text-[10px] text-slate-500 font-black uppercase tracking-[0.4em] leading-none mt-1">L7 Executive</span>
          </div>
        </div>

        <div className="flex-grow max-w-xl mx-12 hidden xl:block">
          <div className="relative group">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
            <input 
              type="text" 
              placeholder="Search assets, missions, or operatives..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/[0.03] border border-white/5 rounded-2xl py-3.5 pl-14 pr-6 text-sm focus:outline-none focus:border-blue-500/40 focus:bg-white/[0.06] transition-all text-slate-200 placeholder:text-slate-600 shadow-inner"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex gap-2 border-r border-white/5 pr-4 mr-2">
            <button className="p-3 rounded-xl hover:bg-white/5 transition-colors text-slate-500 hover:text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
            </button>
          </div>
          <div className="flex items-center gap-4 p-1.5 pr-5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] cursor-pointer transition-all border border-white/5">
            <img src="https://picsum.photos/seed/jordan/100" alt="Profile" className="w-10 h-10 rounded-xl object-cover ring-2 ring-blue-500/20 shadow-lg shadow-black/50" />
            <div className="hidden md:block">
              <p className="text-sm font-black leading-none text-white">Jordan V.</p>
              <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest mt-1.5">Staff Operative</p>
            </div>
          </div>
        </div>
      </nav>

      {/* Grid Layout */}
      <main className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          <section className="reveal">
            <TypingHeader />
            <AIInsights tasks={tasks} schedule={SCHEDULE} />
          </section>

          <section className="reveal">
            <StatGrid />
          </section>

          <section className="reveal">
            <TaskBoard tasks={filteredTasks} onToggle={handleTaskToggle} onSelect={setSelectedTask} />
          </section>

          <section className="reveal">
            <TeamWidget />
          </section>
        </div>

        <div className="lg:col-span-4 space-y-10">
          <section className="reveal">
            <Announcements />
          </section>
          <section className="reveal lg:sticky lg:top-8 space-y-10">
            <ActivityFeed />
            <ScheduleWidget />
          </section>
        </div>
      </main>

      {/* Intelligence Modal */}
      {selectedTask && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl animate-in fade-in duration-500">
          <div className="glass-card w-full max-w-2xl p-10 rounded-[2.5rem] relative border border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,1)]">
            <button 
              onClick={() => setSelectedTask(null)}
              className="absolute top-8 right-8 p-3 rounded-full hover:bg-white/10 transition-colors text-slate-500 hover:text-white"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            <div className="mb-10">
              <span className={`text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-full border mb-6 inline-block ${
                selectedTask.priority === 'high' ? 'text-rose-400 border-rose-400/20 bg-rose-400/5' : 'text-blue-400 border-blue-400/20 bg-blue-400/5'
              }`}>
                {selectedTask.priority} Mission Priority
              </span>
              <h3 className="text-4xl font-black text-white mb-3 tracking-tight">{selectedTask.title}</h3>
              <p className="text-slate-500 font-medium">Status Check: <span className="text-blue-400 uppercase tracking-widest text-xs ml-2 font-bold">{selectedTask.status}</span></p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                </div>
                <h4 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">Technical Strategy Advice</h4>
              </div>
              <div className="bg-white/[0.03] rounded-3xl p-8 text-slate-300 leading-loose border border-white/5 relative group min-h-[150px]">
                {loadingAdvice ? (
                  <div className="flex flex-col items-center justify-center py-8 gap-3">
                    <div className="w-8 h-8 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Running Strategy Simulations...</span>
                  </div>
                ) : (
                  <div className="prose prose-invert prose-sm max-w-none whitespace-pre-wrap font-medium">
                    {aiAdvice}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <button 
                onClick={() => { handleTaskToggle(selectedTask.id); setSelectedTask(null); }}
                className="flex-grow py-4 px-8 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-widest text-xs transition-all shadow-2xl shadow-blue-600/30"
              >
                Mark as {selectedTask.status === 'done' ? 'Pending' : 'Completed'}
              </button>
              <button className="px-8 py-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] text-white font-black uppercase tracking-widest text-xs transition-all border border-white/5">
                Modify Entry
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Atmosphere Elements */}
      <div className="fixed top-[-30%] right-[-20%] w-[80%] h-[80%] bg-blue-600/[0.03] blur-[150px] rounded-full -z-10 pointer-events-none"></div>
      <div className="fixed bottom-[-20%] left-[-20%] w-[60%] h-[60%] bg-purple-600/[0.03] blur-[150px] rounded-full -z-10 pointer-events-none"></div>
    </div>
  );
};

export default App;
