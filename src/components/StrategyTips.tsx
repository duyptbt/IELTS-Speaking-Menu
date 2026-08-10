import React, { useState } from 'react';
import { Lightbulb, MessageSquare, BookOpen, Check, Copy } from 'lucide-react';

export const StrategyTips: React.FC = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const frameworks = [
    {
      part: 'Part 1 Response Formula',
      badge: 'Answer + Extend',
      title: 'Direct Answer + Reason + Detail / Micro-Example',
      example: '"Do you prefer reading physical books or e-books?"',
      template: 'I definitely lean towards physical books [Direct Answer]. There is something deeply satisfying about feeling the paper pages and being away from digital screens [Reason]. For instance, I always keep a paperback on my nightstand to unwind before sleeping [Detail].',
    },
    {
      part: 'Part 2 Cue Card Prep',
      badge: '1-Minute Planning',
      title: 'The "P-P-F" & Bullet-Note Method',
      example: '"Describe a skill you learned recently."',
      template: '1. What/When: Cooking Italian pasta (3 months ago)\n2. How learned: YouTube & Nonna\'s recipe book\n3. Why difficult: Perfecting sauce consistency & timing\n4. How I feel: Extremely proud & relaxed cooking on weekends.',
    },
    {
      part: 'Part 3 Discussion Method',
      badge: 'A.R.E.A Structure',
      title: 'Assertion -> Reason -> Example -> Alternative/Future',
      example: '"Will artificial intelligence replace teachers in schools?"',
      template: 'I doubt AI will completely replace teachers [Assertion], because education requires emotional intelligence and personalized mentorship that algorithms lack [Reason]. While AI can grade quizzes efficiently [Example], human educators remain irreplaceable for building student character [Alternative].',
    },
  ];

  const transitionPhrases = [
    { category: 'Expressing Opinions', phrases: ['From my perspective...', 'It seems to me that...', 'I am inclined to believe...'] },
    { category: 'Adding Contrast (Part 3)', phrases: ['On the flip side...', 'Having said that...', 'Conversely, many people argue...'] },
    { category: 'Speculating about Future', phrases: ['It is highly plausible that...', 'Looking ahead over the next decade...', 'Chances are that...'] },
    { category: 'Buying Time to Think', phrases: ['That is an intriguing question...', 'I have not thought about that deeply, but...', 'To put it in perspective...'] },
  ];

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-8">
      <div>
        <div className="flex items-center space-x-2">
          <span className="px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider">
            Practical Toolkit
          </span>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
          Response Frameworks & High-Band Vocabulary
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Proven structures to boost your Fluency & Coherence scores across all 3 simulator modules.
        </p>
      </div>

      {/* Response Framework Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {frameworks.map((fw, idx) => (
          <div
            key={idx}
            className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                  {fw.part}
                </span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                  {fw.badge}
                </span>
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2">
                {fw.title}
              </h3>
              <p className="text-xs italic text-slate-500 dark:text-slate-400 mb-3">
                Prompt: {fw.example}
              </p>
              <div className="p-3 bg-white dark:bg-slate-900 rounded-lg text-xs font-mono text-slate-700 dark:text-slate-300 leading-relaxed border border-slate-200 dark:border-slate-800 whitespace-pre-line">
                {fw.template}
              </div>
            </div>

            <button
              onClick={() => handleCopy(fw.template, idx)}
              className="mt-4 text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center space-x-1 hover:underline self-end"
            >
              {copiedIndex === idx ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-600">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Template</span>
                </>
              )}
            </button>
          </div>
        ))}
      </div>

      {/* Transition Phrases Grid */}
      <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center space-x-2">
          <MessageSquare className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span>Band 8+ Discourse Connectors & Fillers</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {transitionPhrases.map((tp, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800">
              <div className="text-xs font-bold text-indigo-900 dark:text-indigo-200 mb-2">
                {tp.category}
              </div>
              <ul className="space-y-1.5">
                {tp.phrases.map((phrase, pIdx) => (
                  <li key={pIdx} className="text-xs text-slate-600 dark:text-slate-300 font-medium bg-white dark:bg-slate-800 px-2.5 py-1 rounded border border-slate-200/60 dark:border-slate-700">
                    "{phrase}"
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
