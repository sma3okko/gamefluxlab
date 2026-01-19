import React, { useEffect, useState } from 'react';
import { RECENT_USERS } from '../constants';
import { User, CheckCircle2 } from 'lucide-react';

interface Activity {
  id: number;
  user: string;
  action: string;
  time: string;
}

export const LiveFeed: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    // Initial population
    const initialActivities = Array.from({ length: 4 }).map((_, i) => ({
      id: Date.now() - i * 5000,
      user: RECENT_USERS[Math.floor(Math.random() * RECENT_USERS.length)],
      action: 'Just downloaded Ultimate Script',
      time: 'Just now'
    }));
    setActivities(initialActivities);

    const interval = setInterval(() => {
      const newActivity = {
        id: Date.now(),
        user: RECENT_USERS[Math.floor(Math.random() * RECENT_USERS.length)],
        action: Math.random() > 0.3 ? 'Successfully injected script' : 'Verified key access',
        time: 'Just now'
      };

      setActivities(prev => [newActivity, ...prev.slice(0, 3)]);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-12 border-t border-slate-800 bg-slate-900/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                Live Activity
            </h3>
            <span className="text-xs text-slate-500 font-mono">Server Time: {new Date().toLocaleTimeString()}</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {activities.map((activity) => (
            <div 
              key={activity.id} 
              className="bg-slate-950 border border-slate-800 p-4 rounded-lg flex items-center gap-3 animate-fade-in-down"
            >
              <div className="bg-slate-800 p-2 rounded-full">
                <User className="w-4 h-4 text-indigo-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white truncate">{activity.user}</p>
                <p className="text-xs text-green-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  {activity.action}
                </p>
              </div>
              <span className="text-[10px] text-slate-500 whitespace-nowrap">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};