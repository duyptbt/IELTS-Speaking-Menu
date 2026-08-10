import React from 'react';
import { BAND_CRITERIA } from '../data/ieltsData';
import { Award, CheckCircle2, TrendingUp } from 'lucide-react';

export const CriteriaGuide: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider">
              Scoring Standard
            </span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
            Official IELTS Band Score Criteria (25% Each)
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Understand how examiners assess your performance across all 3 test parts.
          </p>
        </div>

        <div className="bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800 px-4 py-2.5 rounded-xl flex items-center space-x-3 shrink-0">
          <Award className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <div>
            <div className="text-xs font-bold text-indigo-950 dark:text-indigo-200">Target Band 7.5+</div>
            <div className="text-[11px] text-indigo-700 dark:text-indigo-400">Equal weight on all 4 areas</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {BAND_CRITERIA.map((crit, idx) => (
          <div
            key={idx}
            className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center space-x-2">
                  <span>{crit.title}</span>
                </h3>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300">
                  {crit.shortCode}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                {crit.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-200/60 dark:border-slate-700/60">
              <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-2 flex items-center space-x-1">
                <TrendingUp className="w-3 h-3 text-emerald-500" />
                <span>Band 8+ Excellence Checklist:</span>
              </div>
              <ul className="space-y-1.5">
                {crit.highBandTips.map((tip, tIdx) => (
                  <li key={tIdx} className="text-xs text-slate-600 dark:text-slate-400 flex items-start space-x-1.5">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500 mt-0.5 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
