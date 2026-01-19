import React from 'react';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { LiveFeed } from './components/LiveFeed';
import { Footer } from './components/Footer';
import { Terminal } from 'lucide-react';
import { APP_NAME } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-6 h-6 text-indigo-500" />
            <span className="font-bold text-white tracking-tight">{APP_NAME}</span>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Features</a>
            <a href="#" className="hover:text-white transition-colors">Status</a>
            <a href="#" className="hover:text-white transition-colors">Premium</a>
          </div>
          <button className="bg-indigo-600/20 text-indigo-300 px-4 py-1.5 rounded text-xs font-bold border border-indigo-500/30 hover:bg-indigo-600 hover:text-white transition-all">
            LOGIN
          </button>
        </div>
      </nav>

      <main className="flex-grow">
        <HeroSection />
        <FeaturesSection />
        <LiveFeed />
      </main>

      <Footer />
      
      {/* Sticky Mobile CTA - Appears when scrolling typically, but for simplicity kept static or we can just rely on the main buttons. 
          However, for CRO, a sticky bottom bar on mobile is great. */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-slate-900/90 backdrop-blur border-t border-slate-800 md:hidden z-40">
        <a 
          href="#" 
          className="block w-full bg-indigo-600 text-white text-center py-3 rounded-lg font-bold shadow-lg shadow-indigo-900/50 active:scale-95 transition-transform"
        >
          DOWNLOAD V2.4
        </a>
      </div>
    </div>
  );
};

export default App;