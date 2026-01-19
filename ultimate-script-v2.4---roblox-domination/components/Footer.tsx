import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-8 bg-slate-950 border-t border-slate-900">
      <div className="container mx-auto px-4 text-center">
        <p className="text-slate-600 text-sm mb-4">
          &copy; {new Date().getFullYear()} GameFluxLab. All rights reserved.
        </p>
        <div className="flex justify-center gap-6 text-xs text-slate-700">
          <a href="#" className="hover:text-indigo-500 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-indigo-500 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-indigo-500 transition-colors">DMCA</a>
        </div>
        <p className="mt-8 text-[10px] text-slate-800 max-w-lg mx-auto">
          This software is for educational purposes only. We are not affiliated with Roblox Corporation. 
          Use at your own risk. By downloading you agree to our terms of service.
        </p>
      </div>
    </footer>
  );
};