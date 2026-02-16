
import React from 'react';

interface StatProps {
  label: string;
  value: string;
  subValue: string;
  percentage?: number;
  colorClass: string;
}

const StatCard: React.FC<StatProps> = ({ label, value, subValue, percentage, colorClass }) => (
  <div className="glass-card p-6 rounded-2xl flex flex-col justify-between h-full relative overflow-hidden group border border-white/5 hover:border-white/10">
    <div className={`absolute -right-4 -bottom-4 w-24 h-24 blur-3xl opacity-10 group-hover:opacity-20 transition-all duration-700 ${colorClass.replace('text-', 'bg-')}`}></div>
    <div>
      <h3 className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-2">{label}</h3>
      <div className="flex items-baseline gap-2">
        <p className="text-3xl font-bold text-white mono-num">{value}</p>
        <span className={`text-[10px] font-bold ${colorClass}`}>{subValue}</span>
      </div>
    </div>
    {percentage !== undefined && (
      <div className="mt-6">
        <div className="w-full bg-white/5 rounded-full h-1 overflow-hidden">
          <div 
            className={`h-full ${colorClass.replace('text-', 'bg-')} transition-all duration-1000 ease-out`} 
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>
    )}
  </div>
);

const StatGrid: React.FC = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    <StatCard 
      label="Monthly Velocity" 
      value="142" 
      subValue="+12.4%" 
      percentage={85}
      colorClass="text-blue-400"
    />
    <StatCard 
      label="Mission Success" 
      value="48/56" 
      subValue="On Track" 
      percentage={82}
      colorClass="text-emerald-400"
    />
    <StatCard 
      label="Reserved PTO" 
      value="3.5d" 
      subValue="Next: July 12" 
      colorClass="text-purple-400"
    />
    <StatCard 
      label="Eng Rating" 
      value="98.2" 
      subValue="L7 Standard" 
      colorClass="text-cyan-400"
    />
  </div>
);

export default StatGrid;
