
import React, { useState, useEffect } from 'react';

const Announcements: React.FC = () => {
  const messages = [
    "🚀 New Q3 internal dashboard update is now live!",
    "🍕 Join us for Friday Pizza Party at the rooftop lounge at 4 PM.",
    "🛡️ Security Reminder: Mandatory 2FA training ends this Friday.",
    "🏆 Congratulations to the Mobile App Team for reaching 1M downloads!"
  ];
  
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % messages.length);
        setFade(true);
      }, 500);
    }, 5000);
    return () => clearInterval(interval);
  }, [messages.length]);

  return (
    <div className="glass-card rounded-2xl p-4 overflow-hidden relative border-l-4 border-l-blue-500">
      <div className={`flex items-center gap-4 transition-opacity duration-500 ${fade ? 'opacity-100' : 'opacity-0'}`}>
        <span className="text-xs font-bold px-2 py-0.5 bg-blue-500/10 text-blue-400 rounded uppercase tracking-wider">News</span>
        <p className="text-sm font-medium text-slate-200">
          {messages[index]}
        </p>
      </div>
      <div className="absolute bottom-0 left-0 h-0.5 bg-blue-500/20 w-full">
        <div className="h-full bg-blue-500 transition-all duration-5000 ease-linear" style={{ width: fade ? '100%' : '0%', transition: fade ? 'width 5s linear' : 'none' }}></div>
      </div>
    </div>
  );
};

export default Announcements;
