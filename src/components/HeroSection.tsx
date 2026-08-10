import React from 'react';
import { Sparkles, MessageCircle, Clock, Award, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface HeroSectionProps {
  onScrollToSimulators: () => void;
  onOpenQuickLaunch: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onScrollToSimulators,
  onOpenQuickLaunch,
}) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-indigo-50/30 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 border-b border-slate-200/60 dark:border-slate-800 py-12 lg:py-16">
      
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-r from-indigo-400/10 via-blue-400/10 to-emerald-400/10 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          
          {/* Tag pill */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-100/80 dark:bg-indigo-950/80 text-indigo-800 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800/80 text-xs font-semibold mb-6 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Complete IELTS Speaking Simulator Suite</span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            Master the IELTS Speaking Exam with <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-500 bg-clip-text text-transparent">3 Specialized Simulators</span>
          </h1>

          {/* Detailed menu summary paragraph requested by user */}
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            Welcome to the centralized IELTS Speaking Menu. This hub seamlessly connects all three official parts of the IELTS Speaking test—from <strong>Part 1</strong> (Introduction & Personal Questions), to <strong>Part 2</strong> (Cue Card Individual Long Turn), through to <strong>Part 3</strong> (In-Depth Analytical Discussion). Select any simulator below to launch your dedicated interactive practice session.
          </p>

          {/* Quick Metrics Bar */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-2xl mx-auto text-left">
            <div className="bg-white/80 dark:bg-slate-900/80 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">Part 1 Simulator</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">4-5 mins • 12+ Topics</div>
              </div>
            </div>

            <div className="bg-white/80 dark:bg-slate-900/80 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">Part 2 Simulator</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">3-4 mins • Cue Cards</div>
              </div>
            </div>

            <div className="bg-white/80 dark:bg-slate-900/80 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">Part 3 Simulator</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">4-5 mins • Discussion</div>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onScrollToSimulators}
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-indigo-600 dark:hover:bg-indigo-500 font-semibold text-sm shadow-md transition-all flex items-center space-x-2"
            >
              <span>Explore Menu Cards</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenQuickLaunch}
              className="px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-semibold text-sm transition-all"
            >
              Direct Simulator Links
            </button>
          </div>

          {/* Feature Highlights */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Full Band 9 Question Sets</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Realistic Examiner Timers</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Instant Online Access</span>
            </span>
          </div>

        </div>
      </div>
    </div>
  );
};
