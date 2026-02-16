
import React from 'react';
import { Task, Status } from '../types';

interface TaskBoardProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onSelect: (task: Task) => void;
}

const COLUMN_TYPES: Status[] = ['todo', 'in-progress', 'done'];

const TaskCard: React.FC<{ task: Task; onToggle: (id: string) => void; onSelect: (task: Task) => void }> = ({ task, onToggle, onSelect }) => {
  const priorityStyle = {
    low: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5',
    medium: 'text-blue-400 border-blue-500/20 bg-blue-500/5',
    high: 'text-rose-400 border-rose-500/20 bg-rose-400/5'
  };

  return (
    <div 
      onClick={() => onSelect(task)}
      className={`group p-4 rounded-2xl border transition-all duration-500 cursor-pointer relative overflow-hidden ${
        task.status === 'done' 
          ? 'bg-emerald-500/[0.02] border-emerald-500/10 grayscale-[0.6] opacity-60' 
          : 'bg-white/[0.03] border-white/5 hover:bg-white/[0.06] hover:border-white/10 hover:shadow-2xl hover:shadow-black/40'
      }`}
    >
      <div className="flex justify-between items-start mb-3">
        <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${priorityStyle[task.priority]}`}>
          {task.priority}
        </span>
        <button 
          onClick={(e) => { e.stopPropagation(); onToggle(task.id); }}
          className={`w-5 h-5 rounded-full border-2 transition-all flex items-center justify-center ${
            task.status === 'done' ? 'bg-emerald-500 border-emerald-500' : 'border-slate-700 hover:border-blue-500 bg-black/20'
          }`}
        >
          {task.status === 'done' && (
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
          )}
        </button>
      </div>
      <p className={`text-sm font-semibold leading-tight mb-1 transition-all ${task.status === 'done' ? 'line-through text-slate-500' : 'text-slate-100'}`}>
        {task.title}
      </p>
      <div className="absolute bottom-0 left-0 h-[2px] bg-blue-500/50 w-0 group-hover:w-full transition-all duration-500"></div>
    </div>
  );
};

const TaskBoard: React.FC<TaskBoardProps> = ({ tasks, onToggle, onSelect }) => {
  return (
    <div className="glass-card rounded-2xl p-8 flex flex-col min-h-[550px]">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-xl font-bold flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.6)]"></span>
          Mission Board
        </h2>
        <div className="flex gap-2">
           <button className="bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl px-5 py-2.5 text-xs font-bold transition-all text-slate-400 hover:text-white">Analytics</button>
           <button className="bg-blue-600 hover:bg-blue-500 rounded-xl px-5 py-2.5 text-xs font-bold transition-all text-white shadow-lg shadow-blue-600/30">+ New Entry</button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 flex-grow">
        {COLUMN_TYPES.map((status) => (
          <div key={status} className="flex flex-col min-w-0">
            <div className="flex justify-between items-center mb-6 px-1">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500">
                {status.replace('-', ' ')}
              </span>
              <span className="px-2 py-0.5 bg-white/5 rounded text-[10px] font-bold mono-num text-slate-400">
                {tasks.filter(t => t.status === status).length}
              </span>
            </div>
            <div className="space-y-4 overflow-y-auto max-h-[450px] pr-2 custom-scrollbar pb-4">
              {tasks.filter(t => t.status === status).map(t => (
                <TaskCard key={t.id} task={t} onToggle={onToggle} onSelect={onSelect} />
              ))}
              {tasks.filter(t => t.status === status).length === 0 && (
                <div className="border border-dashed border-white/5 rounded-2xl p-8 text-center bg-white/[0.01]">
                  <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">No active units</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskBoard;
