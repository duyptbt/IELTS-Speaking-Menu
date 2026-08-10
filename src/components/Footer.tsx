import React from 'react';
import { BookOpen, ExternalLink, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <div className="text-white font-bold text-base">IELTS Speaking Portal</div>
              <div className="text-xs text-slate-500">Connecting Part 1, Part 2 & Part 3 Simulators</div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs text-slate-400 font-medium">
            <a href="https://ielts-speaking-part-1-1.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center space-x-1">
              <span>Part 1 Simulator</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://ielts-speaking-part-2-simulator.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center space-x-1">
              <span>Part 2 Simulator</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://ielts-speaking-part-3-simulator-1.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center space-x-1">
              <span>Part 3 Simulator</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

        </div>

        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <p>© {new Date().getFullYear()} IELTS Speaking Practice Suite. Designed for candidates aiming for Band 7.0 - 9.0.</p>
          <p className="flex items-center space-x-1">
            <span>Built for test success</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
