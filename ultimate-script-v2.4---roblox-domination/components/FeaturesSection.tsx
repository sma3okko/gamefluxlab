import React from 'react';
import { FEATURES } from '../constants';
import * as Icons from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  return (
    <section className="py-20 bg-slate-950 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 italic">
            UNFAIR <span className="text-indigo-500">ADVANTAGE</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Packed with premium features usually sold for monthly subscriptions. Yours for free today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, index) => {
            const IconComponent = (Icons as any)[feature.icon] || Icons.Zap;
            
            return (
              <div 
                key={index}
                className="glass-panel p-6 rounded-2xl hover:-translate-y-2 transition-transform duration-300 group"
              >
                <div className="w-14 h-14 bg-indigo-900/30 rounded-xl flex items-center justify-center mb-4 border border-indigo-500/20 group-hover:border-indigo-500/50 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-all">
                  <IconComponent className="w-8 h-8 text-indigo-400 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};