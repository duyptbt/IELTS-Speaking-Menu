import React, { useState } from 'react';
import { IELTS_PARTS } from './data/ieltsData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PartCard } from './components/PartCard';
import { ComparisonTable } from './components/ComparisonTable';
import { CriteriaGuide } from './components/CriteriaGuide';
import { StrategyTips } from './components/StrategyTips';
import { QuickLauncherModal } from './components/QuickLauncherModal';
import { Footer } from './components/Footer';
import { Layers, Sparkles, Award, Lightbulb, ExternalLink, Zap } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('simulators');
  const [isQuickLaunchOpen, setIsQuickLaunchOpen] = useState<boolean>(false);
  const [selectedPartFilter, setSelectedPartFilter] = useState<'all' | 'part-1' | 'part-2' | 'part-3'>('all');

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredParts = selectedPartFilter === 'all'
    ? IELTS_PARTS
    : IELTS_PARTS.filter(p => p.id === selectedPartFilter);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans flex flex-col selection:bg-indigo-500 selection:text-white">
      
      {/* Sticky Header */}
      <Header
        onOpenQuickLaunch={() => setIsQuickLaunchOpen(true)}
        activeSection={activeSection}
        setActiveSection={scrollToSection}
      />

      {/* Hero Banner with requested Menu Summary */}
      <HeroSection
        onScrollToSimulators={() => scrollToSection('simulators')}
        onOpenQuickLaunch={() => setIsQuickLaunchOpen(true)}
      />

      {/* Main Interactive Section */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        
        {/* Section 1: The 3 Menu Cards */}
        <section id="simulators" className="space-y-6 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
            <div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  IELTS Speaking Simulator Menu
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Click any part below to review detailed expectations or launch its simulator.
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex items-center space-x-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
              <button
                onClick={() => setSelectedPartFilter('all')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  selectedPartFilter === 'all'
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                All Parts (3)
              </button>
              <button
                onClick={() => setSelectedPartFilter('part-1')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  selectedPartFilter === 'part-1'
                    ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Part 1
              </button>
              <button
                onClick={() => setSelectedPartFilter('part-2')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  selectedPartFilter === 'part-2'
                    ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Part 2
              </button>
              <button
                onClick={() => setSelectedPartFilter('part-3')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  selectedPartFilter === 'part-3'
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Part 3
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {filteredParts.map((part) => (
              <PartCard key={part.id} part={part} />
            ))}
          </div>
        </section>

        {/* Section 2: Format Comparison Matrix */}
        <section id="comparison" className="scroll-mt-20">
          <ComparisonTable />
        </section>

        {/* Section 3: Official Band Criteria */}
        <section id="criteria" className="scroll-mt-20">
          <CriteriaGuide />
        </section>

        {/* Section 4: Practical Strategy & Toolkit */}
        <section id="strategy" className="scroll-mt-20">
          <StrategyTips />
        </section>

      </main>

      {/* Quick Launch Modal */}
      <QuickLauncherModal
        isOpen={isQuickLaunchOpen}
        onClose={() => setIsQuickLaunchOpen(false)}
      />

      {/* Footer */}
      <Footer />

    </div>
  );
}
