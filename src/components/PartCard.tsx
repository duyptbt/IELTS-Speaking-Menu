import React, { useState } from 'react';
import { IeltsPart } from '../types';
import { ExternalLink, Clock, Target, Lightbulb, ChevronDown, ChevronUp, CheckCircle, HelpCircle, ArrowRight } from 'lucide-react';

interface PartCardProps {
  part: IeltsPart;
}

export const PartCard: React.FC<PartCardProps> = ({ part }) => {
  const [showSamples, setShowSamples] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'strategy' | 'samples'>('overview');

  return (
    <div
      id={part.id}
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
    >
      {/* Top Header Strip */}
      <div className="p-6 sm:p-8 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center space-x-2">
            <span className={`text-xs font-bold px-3 py-1 rounded-full border ${part.badgeColor}`}>
              {part.badge}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-1 font-medium bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{part.duration}</span>
            </span>
          </div>

          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
            Official IELTS Format
          </span>
        </div>

        {/* Title & Subtitle */}
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
          {part.title}
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
          {part.subtitle}
        </p>

        {/* Summary Block */}
        <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800/80">
          <h3 className="text-xs uppercase tracking-wider font-bold text-indigo-600 dark:text-indigo-400 mb-1">
            Part Summary & Objectives
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {part.summary}
          </p>
        </div>

        {/* Internal Tabs inside Card */}
        <div className="mt-6 border-b border-slate-200 dark:border-slate-800 flex items-center space-x-4 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-2 transition-all border-b-2 ${
              activeTab === 'overview'
                ? 'border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Format & Skills
          </button>
          <button
            onClick={() => setActiveTab('strategy')}
            className={`pb-2 transition-all border-b-2 ${
              activeTab === 'strategy'
                ? 'border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Pro Tips & Strategy
          </button>
          <button
            onClick={() => setActiveTab('samples')}
            className={`pb-2 transition-all border-b-2 ${
              activeTab === 'samples'
                ? 'border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Sample Prompts ({part.sampleQuestions.length})
          </button>
        </div>

        {/* Tab Content */}
        <div className="py-4 min-h-[180px]">
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center space-x-1.5 mb-2">
                  <Target className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Key Format Steps</span>
                </h4>
                <ul className="space-y-1.5">
                  {part.formatOverview.map((item, idx) => (
                    <li key={idx} className="text-xs text-slate-600 dark:text-slate-300 flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-2">
                  Key Skills Evaluated:
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {part.skillsEvaluated.map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-medium bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 px-2.5 py-0.5 rounded-md border border-indigo-100 dark:border-indigo-900"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'strategy' && (
            <div className="space-y-3">
              <div className="p-3 bg-amber-50/80 dark:bg-amber-950/40 rounded-xl border border-amber-200/80 dark:border-amber-900/60">
                <div className="text-xs font-bold text-amber-900 dark:text-amber-300 flex items-center space-x-1.5 mb-1">
                  <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>Preparation Strategy</span>
                </div>
                <p className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
                  {part.preparationStrategy}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-2">Top Performance Advice:</h4>
                <ul className="space-y-2">
                  {part.proTips.map((tip, idx) => (
                    <li key={idx} className="text-xs text-slate-600 dark:text-slate-300 flex items-start space-x-2">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'samples' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center space-x-1.5">
                  <HelpCircle className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Representative Examiner Prompts</span>
                </h4>
                <span className="text-[10px] text-slate-400">Band 8+ Reference</span>
              </div>
              <div className="space-y-2">
                {part.sampleQuestions.map((q, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/80 text-xs text-slate-700 dark:text-slate-200 border border-slate-100 dark:border-slate-800 flex items-start space-x-2">
                    <span className="font-bold text-indigo-600 dark:text-indigo-400 shrink-0">Q{idx + 1}.</span>
                    <span>{q}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Launcher Footer Strip */}
      <div className="p-6 bg-slate-50/90 dark:bg-slate-800/90 border-t border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-xs text-slate-500 dark:text-slate-400 font-mono truncate max-w-full sm:max-w-xs">
          Link: <span className="text-indigo-600 dark:text-indigo-400 font-medium">{part.url}</span>
        </div>

        <a
          href={part.url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-md shadow-indigo-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>Launch Part {part.partNumber} Simulator</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
