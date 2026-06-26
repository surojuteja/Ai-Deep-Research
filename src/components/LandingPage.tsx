'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Sparkles, Globe, Cpu, Image, Table, Calendar, 
  BarChart3, ShieldCheck, FileText, ChevronRight, Zap, 
  DollarSign, ArrowUpRight, MessageSquare, 
  Mic, Play, Check, Star
} from 'lucide-react';

interface LandingPageProps {
  onSearch: (query: string) => void;
}

export default function LandingPage({ onSearch }: LandingPageProps) {
  const [searchValue, setSearchValue] = useState('');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [metrics, setMetrics] = useState({ pages: 0, reports: 0, accuracy: 0, time: 20 });
  const [demoState, setDemoState] = useState<'idle' | 'searching' | 'visualizing'>('idle');

  const placeholders = [
    "How many AirPods were sold this year?",
    "Latest NVIDIA AI announcements",
    "Tesla Robot revenue projections",
    "OpenAI current valuation",
    "Who owns TikTok and its corporate structure?",
    "Apple Vision Pro sales figures"
  ];

  // Rotate search box placeholders
  useEffect(() => {
    const timer = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Animate metrics counters on load
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => {
        const pages = prev.pages >= 50 ? 50 : prev.pages + 1.5;
        const reports = prev.reports >= 250 ? 250 : prev.reports + 8;
        const accuracy = prev.accuracy >= 99.4 ? 99.4 : prev.accuracy + 2.5;
        const time = prev.time <= 10 ? 10 : prev.time - 0.4;
        return { pages, reports, accuracy: Number(accuracy.toFixed(1)), time: Number(time.toFixed(1)) };
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  // Demo dashboard rotation simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setDemoState(prev => {
        if (prev === 'idle') return 'searching';
        if (prev === 'searching') return 'visualizing';
        return 'idle';
      });
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const trendingSearches = ["AI", "Apple", "NVIDIA", "Tesla", "OpenAI", "Microsoft"];

  const bentoCards = [
    {
      title: "Deep Research Report",
      subtitle: "Full multi-page synthesis matching executive rigor.",
      icon: FileText,
      color: "from-indigo-500 to-cyan-400",
      size: "md:col-span-2",
      content: (
        <div className="space-y-2 mt-4 text-[11px] text-zinc-400 font-sans">
          <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg border border-white/5">
            <span className="text-white font-semibold">Executive Summary</span>
            <span className="text-indigo-400 font-bold">PDF Ready</span>
          </div>
          <p className="leading-relaxed">"The global AI semiconductor market experienced 94% year-over-year expansion, anchored by Blackwell and Custom ASIC architectures..."</p>
        </div>
      )
    },
    {
      title: "Real-time Metrics",
      subtitle: "Accurate numbers extracted live.",
      icon: BarChart3,
      color: "from-pink-500 to-rose-400",
      size: "md:col-span-1",
      content: (
        <div className="mt-4 flex flex-col justify-center items-center h-24">
          <div className="text-4xl font-extrabold bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">$37.5B</div>
          <div className="text-[10px] text-zinc-500 font-bold uppercase mt-1 tracking-wider">Nvidia Q4 Revenue</div>
        </div>
      )
    },
    {
      title: "Extracted Images",
      subtitle: "Live image assets collected directly from target domains.",
      icon: Image,
      color: "from-purple-500 to-indigo-500",
      size: "md:col-span-1",
      content: (
        <div className="grid grid-cols-2 gap-2 mt-4">
          <div className="h-16 rounded-lg bg-zinc-900 border border-white/5 relative overflow-hidden flex items-center justify-center">
            <span className="text-[10px] text-zinc-600">blackwell_chip.jpg</span>
          </div>
          <div className="h-16 rounded-lg bg-zinc-900 border border-white/5 relative overflow-hidden flex items-center justify-center">
            <span className="text-[10px] text-zinc-600">nvidia_keynote.png</span>
          </div>
        </div>
      )
    },
    {
      title: "Reconciled Timeline",
      subtitle: "Automatic chronological consolidation of dates and releases.",
      icon: Calendar,
      color: "from-emerald-500 to-teal-400",
      size: "md:col-span-2",
      content: (
        <div className="space-y-2 mt-4 text-[10px]">
          <div className="flex gap-2 items-center">
            <span className="text-emerald-400 font-bold">Mar 2025</span>
            <span className="text-zinc-300">Blackwell shipment acceleration</span>
          </div>
          <div className="flex gap-2 items-center">
            <span className="text-emerald-400 font-bold">Sep 2025</span>
            <span className="text-zinc-300">Ultra-scale NVLink clusters activated</span>
          </div>
        </div>
      )
    }
  ];

  const features = [
    { title: "Context.dev Integration", desc: "Unified Search, Markdown extraction, style guide & Screenshot API hooks.", icon: Globe },
    { title: "Live Web Scraping", desc: "Instantly downloads clean markdown from 20+ sources concurrently.", icon: Zap },
    { title: "Deep AI Reasoning", desc: "Runs multi-agent prompt models to resolve contradictory findings.", icon: Cpu },
    { title: "Image Extraction", desc: "Harvests CDN asset images and organizes them in a masonry gallery.", icon: Image },
    { title: "Automatic Citations", desc: "Keeps accurate source mappings with web logos and snapshots.", icon: ShieldCheck },
    { title: "Interactive Charts", desc: "Visualizes trends instantly using bar, line, and pie rendering.", icon: BarChart3 },
    { title: "PDF & DOCX Export", desc: "Generates formatted downloads to share your report immediately.", icon: FileText },
    { title: "Evidence Verification", desc: "Cross-checks facts against official filings to eliminate hallucination.", icon: ShieldCheck }
  ];

  const pricing = [
    {
      name: "Free",
      price: "$0",
      desc: "Perfect for casual researches and exploring deep intelligence.",
      features: [
        "10 research operations per month",
        "Context.dev standard scraper",
        "Markdown & JSON reports export",
        "100 credits included"
      ],
      glow: "border-white/5 bg-white/[0.01]",
      buttonText: "Get Started"
    },
    {
      name: "Pro",
      price: "$29",
      desc: "Ideal for research analysts, marketers, and power developers.",
      features: [
        "Unlimited research operations",
        "Context.dev Premium Web Screenshot API",
        "Brand retrieval & merchant logos",
        "PDF, DOCX, Markdown & JSON exports",
        "Priority LLM processing nodes",
        "15,000 monthly API credits"
      ],
      glow: "border-indigo-500/30 bg-indigo-500/5 shadow-indigo-500/5 shadow-2xl relative",
      popular: true,
      buttonText: "Upgrade to Pro"
    },
    {
      name: "Enterprise",
      price: "Custom",
      desc: "Designed for corporate teams demanding enterprise grade SLA and scale.",
      features: [
        "Dedicated proxy clusters",
        "Advanced custom extraction schemas",
        "Role-based dashboard permissions",
        "Unlimited seat licensing",
        "API webhook integration",
        "24/7 dedicated support representative"
      ],
      glow: "border-white/5 bg-white/[0.01]",
      buttonText: "Contact Sales"
    }
  ];

  const testimonials = [
    { name: "Sarah Jenkins", role: "VP of Research, Apex Capital", text: "Research AI replaced hours of manual scraping. The reconciled timelines and charts are board-meeting ready in minutes." },
    { name: "David Chen", role: "AI Software Architect", text: "Integrating Context.dev markdown parser and screenshots is absolute genius. No more broken scrapers." },
    { name: "Elena Rostova", role: "Product Designer, Linear", text: "The UI design is gorgeous. Interactions feel completely fluid, and responsive layouts are flawless." },
    { name: "Marcus Thorne", role: "Director of Analytics, Stripe", text: "Data conflicts and trust score indicators give us full transparency into LLM source evidence. A game changer." }
  ];

  return (
    <div className="w-full relative z-10 flex flex-col items-center">
      {/* Animated Aurora Background Mesh */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/5 blur-[120px] rounded-full pointer-events-none" />

      {/* 1. Hero Section */}
      <div className="max-w-4xl w-full text-center px-4 pt-16 md:pt-28 pb-12 flex flex-col items-center space-y-8">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-bold text-indigo-300 shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Deep Research Engine v1.0
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-none bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent"
        >
          Research Everything. <br />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Know Anything.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-sm md:text-base text-zinc-400 max-w-2xl leading-relaxed font-normal"
        >
          Search the web, compare hundreds of sources, extract facts, images, statistics, and generate AI-powered, publication-grade research reports in seconds.
        </motion.p>

        {/* Floating Search Box */}
        <motion.form 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          onSubmit={(e) => {
            e.preventDefault();
            if (searchValue.trim()) onSearch(searchValue);
          }}
          className="w-full max-w-2xl rounded-full glass-panel p-2 shadow-[0_20px_50px_rgba(99,102,241,0.15)] border-white/10 hover:border-white/20 transition-all flex items-center group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <div className="pl-4 pr-2 text-zinc-500">
            <Search className="w-5 h-5 group-hover:text-indigo-400 transition-colors" />
          </div>
          <input 
            type="text" 
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder={placeholders[placeholderIndex]}
            className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 py-3.5 focus:outline-none pr-4 font-medium transition-all"
          />
          <button 
            type="button" 
            className="p-2.5 text-zinc-500 hover:text-indigo-400 transition-colors mr-2 cursor-pointer"
            title="Voice Search"
          >
            <Mic className="w-4 h-4" />
          </button>
          <button 
            type="submit"
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold rounded-full hover:from-indigo-500 hover:to-purple-500 transition-all shadow-md cursor-pointer active:scale-95 flex items-center gap-1.5 flex-shrink-0"
          >
            Research <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </motion.form>

        {/* Trending Tags */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap justify-center items-center gap-2"
        >
          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Trending:</span>
          {trendingSearches.map((tag) => (
            <button
              key={tag}
              onClick={() => onSearch(`${tag} latest market data and milestones`)}
              className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-xs text-zinc-400 hover:text-white hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all cursor-pointer active:scale-95 font-semibold"
            >
              {tag}
            </button>
          ))}
        </motion.div>
      </div>

      {/* 2. Research Cards (Bento Grid) */}
      <div className="max-w-5xl w-full px-4 py-16 space-y-6">
        <div className="text-center space-y-2 mb-10">
          <h2 className="text-2xl font-bold text-white tracking-tight">Structured Synthesis</h2>
          <p className="text-xs text-zinc-400">Context.dev captures and synthesizes web content into comprehensive layouts.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {bentoCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`p-6 rounded-2xl glass-panel border border-white/5 relative overflow-hidden flex flex-col justify-between shadow-lg group ${card.size}`}
              >
                {/* Glow Background effect */}
                <div className={`absolute top-0 right-0 w-36 h-36 bg-gradient-to-tr ${card.color} opacity-[0.02] group-hover:opacity-[0.06] blur-[30px] rounded-full transition-opacity duration-300`} />
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center text-indigo-400">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-white uppercase tracking-wider">{card.title}</h3>
                      <p className="text-[10px] text-zinc-400">{card.subtitle}</p>
                    </div>
                  </div>
                  {card.content}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 3. Demo Mockup Section */}
      <div className="max-w-5xl w-full px-4 py-16 text-center">
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-2xl font-bold text-white tracking-tight">Simulated Research Environment</h2>
          <p className="text-xs text-zinc-400">Watch the intelligence orchestrate findings into structured visualization nodes.</p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-zinc-950 p-4 shadow-2xl relative max-w-4xl mx-auto overflow-hidden">
          {/* Top window headers */}
          <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500" />
              <span className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
            </div>
            <div className="text-[10px] text-zinc-500 font-mono bg-white/5 px-4 py-1 rounded-md border border-white/5">
              research_dashboard_v1.0.tsx
            </div>
            <div className="w-12 h-2" />
          </div>

          {/* Interactive Simulated States */}
          <div className="bg-black/60 rounded-2xl border border-white/5 p-6 min-h-[300px] flex flex-col justify-center text-left font-mono relative">
            <AnimatePresence mode="wait">
              {demoState === 'idle' && (
                <motion.div 
                  key="idle" 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  <div className="text-xs text-indigo-400">// Ready to execute search tree</div>
                  <div className="text-sm text-zinc-300">query: "Compare Nvidia Blackwell and AMD MI300X specs and revenues"</div>
                  <div className="flex gap-2">
                    <button className="px-4 py-1.5 bg-indigo-600/30 text-indigo-300 text-[10px] font-bold rounded-lg border border-indigo-500/20 flex items-center gap-1.5 animate-pulse">
                      <Play className="w-3 h-3 fill-indigo-300" /> Trigger Simulated Run
                    </button>
                  </div>
                </motion.div>
              )}

              {demoState === 'searching' && (
                <motion.div 
                  key="searching" 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  exit={{ opacity: 0 }}
                  className="space-y-3"
                >
                  <div className="text-xs text-amber-500 font-bold animate-pulse">// Scraping in progress (Context.dev APIs)</div>
                  <div className="text-[11px] text-zinc-400 space-y-1">
                    <div>[✓] POST https://api.context.dev/v1/web/search - 23 URLs returned</div>
                    <div>[✓] GET https://api.context.dev/v1/web/scrape/markdown?url=nvidia.com - Scraped 12,302 chars</div>
                    <div>[✓] GET https://api.context.dev/v1/brand/retrieve?domain=amd.com - Logo SVG retrieved</div>
                    <div>[~] GET https://api.context.dev/v1/web/screenshot?url=amd.com - Capturing site screenshot...</div>
                  </div>
                  <div className="w-full bg-zinc-900 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-indigo-500 h-1.5 rounded-full animate-[shimmer_2s_infinite]" style={{ width: '65%' }} />
                  </div>
                </motion.div>
              )}

              {demoState === 'visualizing' && (
                <motion.div 
                  key="visualizing" 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-2 gap-4 text-xs font-sans"
                >
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                    <h4 className="text-xs text-white font-bold">Blackwell vs MI300X</h4>
                    <p className="text-[10px] text-zinc-400">Nvidia Blackwell features double precision fp8 compute density matching 20PFLOPS at scale...</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex flex-col justify-between">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-indigo-400 font-bold">REVENUE CHART</span>
                      <span className="text-zinc-500">FY2025</span>
                    </div>
                    {/* Tiny SVG Mock chart */}
                    <svg viewBox="0 0 100 30" className="w-full h-10 text-indigo-500">
                      <path d="M 0 30 Q 25 10 50 15 T 100 2" fill="none" stroke="currentColor" strokeWidth="2" />
                      <circle cx="50" cy="15" r="2" fill="white" />
                      <circle cx="100" cy="2" r="2" fill="white" />
                    </svg>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* 4. Features Section */}
      <div className="max-w-5xl w-full px-4 py-16 space-y-10">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-white tracking-tight">Core Engine Capabilities</h2>
          <p className="text-xs text-zinc-400">Optimized infrastructure blocks built on top of robust scraper and extraction networks.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div 
                key={idx} 
                className="p-5 rounded-2xl glass-panel border border-white/5 hover:border-indigo-500/20 hover:bg-white/[0.02] transition-all flex flex-col justify-between h-36 relative group"
              >
                <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center text-indigo-400 mb-3 group-hover:scale-105 transition-transform">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">{feat.title}</h4>
                  <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Metrics Section */}
      <div className="max-w-5xl w-full px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center bg-white/[0.01] border border-white/5 rounded-3xl p-8 backdrop-blur-md">
          <div className="space-y-1">
            <div className="text-3xl md:text-4xl font-black text-white">{metrics.pages.toFixed(0)}M+</div>
            <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Pages Scraped</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl md:text-4xl font-black text-white">{(metrics.reports / 10).toFixed(0)}K+</div>
            <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Reports Written</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl md:text-4xl font-black text-indigo-400">{metrics.accuracy.toFixed(1)}%</div>
            <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Accuracy Index</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl md:text-4xl font-black text-white">{metrics.time.toFixed(0)} sec</div>
            <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Avg Synthesizing Time</div>
          </div>
        </div>
      </div>

      {/* 6. Testimonials Section (Infinite Marquee) */}
      <div className="w-full overflow-hidden py-16 relative">
        <div className="max-w-5xl mx-auto px-4 mb-10 text-center space-y-2">
          <h2 className="text-2xl font-bold text-white tracking-tight">Acclaimed by Experts</h2>
          <p className="text-xs text-zinc-400">Read feedback from leading analysts using Research AI.</p>
        </div>

        {/* Custom horizontal marquee */}
        <div className="flex gap-4 w-[200%] overflow-x-hidden relative select-none">
          <div className="flex gap-4 animate-[marquee_25s_linear_infinite] hover:[animation-play-state:paused] flex-shrink-0">
            {testimonials.map((test, i) => (
              <div 
                key={i} 
                className="w-72 p-5 rounded-2xl glass-panel border border-white/5 flex flex-col justify-between flex-shrink-0 shadow-md"
              >
                <p className="text-[11px] text-zinc-300 italic leading-relaxed">"{test.text}"</p>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <h5 className="text-[10.5px] font-bold text-white">{test.name}</h5>
                    <p className="text-[9px] text-zinc-500 font-semibold">{test.role}</p>
                  </div>
                  <div className="flex text-amber-500 gap-0.5">
                    {[...Array(5)].map((_, idx) => <Star key={idx} className="w-2.5 h-2.5 fill-amber-500 animate-[pulse_1s_infinite]" />)}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Duplicate to bridge loop */}
          <div className="flex gap-4 animate-[marquee_25s_linear_infinite] hover:[animation-play-state:paused] flex-shrink-0" aria-hidden="true">
            {testimonials.map((test, i) => (
              <div 
                key={`dup-${i}`} 
                className="w-72 p-5 rounded-2xl glass-panel border border-white/5 flex flex-col justify-between flex-shrink-0 shadow-md"
              >
                <p className="text-[11px] text-zinc-300 italic leading-relaxed">"{test.text}"</p>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <h5 className="text-[10.5px] font-bold text-white">{test.name}</h5>
                    <p className="text-[9px] text-zinc-500 font-semibold">{test.role}</p>
                  </div>
                  <div className="flex text-amber-500 gap-0.5">
                    {[...Array(5)].map((_, idx) => <Star key={idx} className="w-2.5 h-2.5 fill-amber-500" />)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 7. Pricing Section */}
      <div className="max-w-5xl w-full px-4 py-16 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-white tracking-tight">Flexible Pricing Plans</h2>
          <p className="text-xs text-zinc-400">Scale operations with credits designed for analysts and developers alike.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pricing.map((tier, idx) => (
            <div 
              key={idx} 
              className={`p-8 rounded-3xl border flex flex-col justify-between min-h-[420px] transition-all duration-300 relative ${tier.glow}`}
            >
              {tier.popular && (
                <span className="absolute top-4 right-4 bg-indigo-600 text-white text-[9px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full border border-indigo-400/30">
                  Most Popular
                </span>
              )}
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">{tier.name}</h3>
                  <p className="text-[10.5px] text-zinc-400 mt-1">{tier.desc}</p>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white">{tier.price}</span>
                  {tier.price !== 'Custom' && <span className="text-xs text-zinc-500 font-medium">/ month</span>}
                </div>
                <div className="w-full h-[1px] bg-white/5" />
                <ul className="space-y-2">
                  {tier.features.map((feat, i) => (
                    <li key={i} className="flex gap-2 items-center text-xs text-zinc-400">
                      <Check className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button 
                onClick={() => {
                  if (tier.name === 'Free') {
                    onSearch("Compare revenue of top AI companies");
                  } else {
                    alert(`Demo upgrade: ${tier.name} membership clicked.`);
                  }
                }}
                className={`w-full mt-6 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer active:scale-[0.98] ${
                  tier.popular 
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/10' 
                    : 'bg-white/5 hover:bg-white/10 text-white border border-white/5'
                }`}
              >
                {tier.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 8. Footer Section */}
      <div className="w-full border-t border-white/5 py-12 px-4 mt-16 max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-6 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/5 to-transparent opacity-30 pointer-events-none" />
        <div className="space-y-1 z-10 text-center sm:text-left">
          <div className="text-xs font-bold text-white flex items-center gap-1.5 justify-center sm:justify-start">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Research AI Inc.
          </div>
          <p className="text-[10px] text-zinc-500">Designed in California & powered by Context.dev APIs.</p>
        </div>

        <div className="flex gap-4 z-10 items-center justify-center">
          <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-all" title="Twitter">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
          </a>
          <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-all" title="GitHub">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/></svg>
          </a>
          <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-all" title="Discord">
            <MessageSquare className="w-4 h-4" />
          </a>
          <div className="w-[1px] h-6 bg-white/10" />
          <a href="https://docs.context.dev" target="_blank" rel="noreferrer" className="text-[10.5px] font-bold text-zinc-400 hover:text-indigo-400 flex items-center gap-0.5 transition-all">
            Docs <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
