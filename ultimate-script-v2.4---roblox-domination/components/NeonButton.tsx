import React from 'react';
import { OGADS_LINK } from '../constants';
import { Download } from 'lucide-react';

interface NeonButtonProps {
  text: string;
  subtext?: string;
  className?: string;
}

export const NeonButton: React.FC<NeonButtonProps> = ({ text, subtext, className = '' }) => {
  return (
    <a 
      href={OGADS_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex flex-col items-center justify-center px-12 py-4 font-bold text-white transition-all duration-200 bg-indigo-600 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 active:scale-95 ${className}`}
    >
      <div className="absolute inset-0 transition-all duration-1000 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 animate-gradient-x blur-lg opacity-70 group-hover:opacity-100 group-hover:blur-xl"></div>
      
      <div className="relative flex items-center gap-3">
        <Download className="w-6 h-6 animate-bounce" />
        <span className="text-xl md:text-2xl tracking-wide uppercase drop-shadow-md font-black italic">{text}</span>
      </div>
      
      {subtext && (
        <span className="relative text-[10px] uppercase tracking-widest text-indigo-200 font-mono mt-1 opacity-80">
          {subtext}
        </span>
      )}
    </a>
  );
};