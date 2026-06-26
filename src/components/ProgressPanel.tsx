'use client';

import React from 'react';
import { Search, Globe, Image, ClipboardCheck, Sparkles, Loader } from 'lucide-react';

interface ProgressPanelProps {
  status: 'searching' | 'scraping' | 'synthesizing' | 'idle';
}

export default function ProgressPanel({ status }: ProgressPanelProps) {
  if (status === 'idle') return null;

  const steps = [
    {
      id: 'planning',
      label: 'Planning Research Strategy',
      description: 'Analyzing natural language structure, extracting entities, and expanding query nodes.',
      icon: Search,
      isActive: status === 'searching',
      isCompleted: status === 'scraping' || status === 'synthesizing',
    },
    {
      id: 'searching',
      label: 'Searching Authoritative Web Sources',
      description: 'Crawling index databases via Context.dev and collecting domain summaries.',
      icon: Globe,
      isActive: status === 'searching',
      isCompleted: status === 'scraping' || status === 'synthesizing',
    },
    {
      id: 'scraping',
      label: 'Deep Content & Image Scraping',
      description: 'Downloading full markdown documents, parsing assets, and running image extraction pipelines.',
      icon: Image,
      isActive: status === 'scraping',
      isCompleted: status === 'synthesizing',
    },
    {
      id: 'synthesizing',
      label: 'Cross-verifying Statistics & Synthesis',
      description: 'Running LLM algorithms to resolve numerical contradictions and build the final JSON charts dataset.',
      icon: ClipboardCheck,
      isActive: status === 'synthesizing',
      isCompleted: false,
    },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto p-8 rounded-3xl glass-panel relative overflow-hidden shadow-2xl border border-white/5 animate-fade-in z-10">
      {/* Background radial gradient indicator */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 blur-[80px] pointer-events-none rounded-full" />
      
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" /> Researching Web Data...
          </h2>
          <p className="text-xs text-zinc-400">Context.dev is harvesting and analyzing live reports.</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-indigo-400 font-semibold bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
          <Loader className="w-3.5 h-3.5 animate-spin" /> Deep Search Active
        </div>
      </div>

      <div className="relative pl-6 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-white/5">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div 
              key={step.id} 
              className={`relative flex gap-4 transition-all duration-300 ${
                step.isActive 
                  ? 'opacity-100 scale-[1.01]' 
                  : step.isCompleted 
                    ? 'opacity-70' 
                    : 'opacity-40'
              }`}
            >
              {/* Step indicator node */}
              <div 
                className={`absolute -left-[20px] w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-300 z-10 ${
                  step.isCompleted
                    ? 'bg-indigo-600 border-indigo-500 text-white'
                    : step.isActive
                      ? 'bg-zinc-950 border-indigo-500 text-indigo-400 shadow-md shadow-indigo-500/10 scale-110'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-600'
                }`}
              >
                {step.isCompleted ? (
                  <span className="text-[10px] font-bold">✓</span>
                ) : step.isActive ? (
                  <Loader className="w-3 h-3 animate-spin" />
                ) : (
                  <span className="text-[9px] font-bold">{idx + 1}</span>
                )}
              </div>

              {/* Step icon */}
              <div 
                className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                  step.isActive 
                    ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' 
                    : 'bg-zinc-950/80 border-white/5 text-zinc-500'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>

              {/* Step detail text */}
              <div className="flex-1 min-w-0">
                <h3 className={`text-sm font-semibold transition-colors duration-300 ${
                  step.isActive ? 'text-indigo-400' : 'text-zinc-200'
                }`}>
                  {step.label}
                </h3>
                <p className="text-[11.5px] text-zinc-400 leading-relaxed mt-0.5">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
