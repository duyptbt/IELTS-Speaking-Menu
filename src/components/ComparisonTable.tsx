import React from 'react';
import { IELTS_PARTS } from '../data/ieltsData';
import { ExternalLink, Check, Clock, ShieldCheck, Zap } from 'lucide-react';

export const ComparisonTable: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
      <div className="mb-6">
        <div className="flex items-center space-x-2">
          <span className="px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider">
            Comparative Matrix
          </span>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
          IELTS Speaking Test Format Overview
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          A side-by-side comparison of structure, time allocation, expectations, and focus areas across all 3 parts.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase font-bold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50">
              <th className="p-3.5 rounded-tl-lg">Feature / Aspect</th>
              <th className="p-3.5 text-emerald-700 dark:text-emerald-400">Part 1</th>
              <th className="p-3.5 text-amber-700 dark:text-amber-400">Part 2</th>
              <th className="p-3.5 text-indigo-700 dark:text-indigo-400 rounded-tr-lg">Part 3</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
            
            <tr>
              <td className="p-3.5 font-bold text-slate-900 dark:text-white bg-slate-50/50 dark:bg-slate-800/30">
                Primary Goal
              </td>
              <td className="p-3.5">Warm-up & Personal Intro</td>
              <td className="p-3.5">Individual Long Turn (Cue Card)</td>
              <td className="p-3.5">In-Depth Abstract Discussion</td>
            </tr>

            <tr>
              <td className="p-3.5 font-bold text-slate-900 dark:text-white bg-slate-50/50 dark:bg-slate-800/30">
                Duration
              </td>
              <td className="p-3.5 font-semibold text-emerald-600 dark:text-emerald-400">4 – 5 minutes</td>
              <td className="p-3.5 font-semibold text-amber-600 dark:text-amber-400">3 – 4 minutes</td>
              <td className="p-3.5 font-semibold text-indigo-600 dark:text-indigo-400">4 – 5 minutes</td>
            </tr>

            <tr>
              <td className="p-3.5 font-bold text-slate-900 dark:text-white bg-slate-50/50 dark:bg-slate-800/30">
                Prep Time
              </td>
              <td className="p-3.5 text-slate-500">None (Immediate)</td>
              <td className="p-3.5 font-bold text-slate-900 dark:text-white">1 Minute (Notes allowed)</td>
              <td className="p-3.5 text-slate-500">None (Immediate)</td>
            </tr>

            <tr>
              <td className="p-3.5 font-bold text-slate-900 dark:text-white bg-slate-50/50 dark:bg-slate-800/30">
                Speaking Style
              </td>
              <td className="p-3.5">Conversational & Short (2-3 sentences)</td>
              <td className="p-3.5">Monologue (1-2 minutes non-stop)</td>
              <td className="p-3.5">Analytical Debate (3-5 sentences)</td>
            </tr>

            <tr>
              <td className="p-3.5 font-bold text-slate-900 dark:text-white bg-slate-50/50 dark:bg-slate-800/30">
                Topic Scope
              </td>
              <td className="p-3.5">Personal life, daily habits, hobbies</td>
              <td className="p-3.5">Personal story, experience, object</td>
              <td className="p-3.5">Societal trends, global issues, future</td>
            </tr>

            <tr>
              <td className="p-3.5 font-bold text-slate-900 dark:text-white bg-slate-50/50 dark:bg-slate-800/30">
                Examiner Role
              </td>
              <td className="p-3.5">Asks fixed scripted questions</td>
              <td className="p-3.5">Hands over cue card & listens</td>
              <td className="p-3.5">Interacts, probes, & challenges ideas</td>
            </tr>

            <tr>
              <td className="p-3.5 font-bold text-slate-900 dark:text-white bg-slate-50/50 dark:bg-slate-800/30">
                Simulator App Link
              </td>
              {IELTS_PARTS.map((part) => (
                <td key={part.id} className="p-3.5">
                  <a
                    href={part.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    <span>Launch</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </td>
              ))}
            </tr>

          </tbody>
        </table>
      </div>
    </div>
  );
};
