'use client';

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Search, Compass, Cpu, History as HistoryIcon,
  FolderHeart, User as UserIcon, Settings as SettingsIcon,
  AlertCircle, RefreshCw, Key, ShieldCheck, Database,
  FileText, Calendar, BarChart3, Star, Pin, Trash2, Tag
} from 'lucide-react';
import AuroraBackground from '@/components/AuroraBackground';
import Sidebar from '@/components/Sidebar';
import ProgressPanel from '@/components/ProgressPanel';
import ResultsPanel from '@/components/ResultsPanel';
import LandingPage from '@/components/LandingPage';

export default function Home() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'idle' | 'searching' | 'scraping' | 'synthesizing'>('idle');
  const [reportData, setReportData] = useState<any>(null);
  const [history, setHistory] = useState<Array<any>>([]);
  const [error, setError] = useState<string | null>(null);
  
  // Navigation State
  const [activeTab, setActiveTab] = useState<'search' | 'history' | 'collections' | 'api' | 'profile'>('search');
  
  // Collections State
  const [collections, setCollections] = useState<Array<{
    id: string;
    title: string;
    query: string;
    folder: string;
    tags: string[];
    pinned: boolean;
    timestamp: string;
    report: any;
  }>>([]);

  const [activeFolderFilter, setActiveFolderFilter] = useState('All');
  const [activeTagFilter, setActiveTagFilter] = useState('All');
  const [searchHistoryFilter, setSearchHistoryFilter] = useState('');

  // Load history & collections on mount
  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('research_history');
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
      
      const storedCols = localStorage.getItem('research_collections');
      if (storedCols) {
        setCollections(JSON.parse(storedCols));
      }
    } catch (e) {
      console.error('Failed to load initial data from storage:', e);
    }
  }, []);

  const saveToHistory = (newQuery: string, data: any) => {
    try {
      const updated = [
        {
          query: newQuery,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' - ' + new Date().toLocaleDateString(),
          report: data,
          favorite: false
        },
        ...history.slice(0, 49), // Increase history cap
      ];
      setHistory(updated);
      localStorage.setItem('research_history', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save history:', e);
    }
  };

  const toggleFavoriteHistory = (idx: number) => {
    const updated = [...history];
    updated[idx].favorite = !updated[idx].favorite;
    setHistory(updated);
    localStorage.setItem('research_history', JSON.stringify(updated));
  };

  const deleteHistoryItem = (idx: number) => {
    const updated = history.filter((_, i) => i !== idx);
    setHistory(updated);
    localStorage.setItem('research_history', JSON.stringify(updated));
  };

  // Add report to collection
  const saveToCollections = (title: string, folderName = 'General', tagList: string[] = ['AI']) => {
    if (!reportData) return;
    try {
      const newColItem = {
        id: Math.random().toString(36).substring(2, 9),
        title: title || reportData.report.title || 'Untitled Research',
        query: query,
        folder: folderName,
        tags: tagList,
        pinned: false,
        timestamp: new Date().toLocaleDateString(),
        report: reportData
      };
      const updated = [newColItem, ...collections];
      setCollections(updated);
      localStorage.setItem('research_collections', JSON.stringify(updated));
      alert(`Saved to Collection folder "${folderName}"!`);
    } catch (e) {
      console.error('Failed to save collection:', e);
    }
  };

  const deleteCollectionItem = (id: string) => {
    const updated = collections.filter(item => item.id !== id);
    setCollections(updated);
    localStorage.setItem('research_collections', JSON.stringify(updated));
  };

  const togglePinCollectionItem = (id: string) => {
    const updated = collections.map(item => {
      if (item.id === id) return { ...item, pinned: !item.pinned };
      return item;
    });
    setCollections(updated);
    localStorage.setItem('research_collections', JSON.stringify(updated));
  };

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    setQuery(searchQuery);
    setStatus('searching');
    setReportData(null);
    setError(null);
    setActiveTab('search');

    // UX fluid transitions
    const scrapingTimer = setTimeout(() => setStatus('scraping'), 4000);
    const synthesisTimer = setTimeout(() => setStatus('synthesizing'), 12000);

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };

      const contextKey = localStorage.getItem('context_key');
      const geminiKey = localStorage.getItem('gemini_key');
      const openaiKey = localStorage.getItem('openai_key');
      const anthropicKey = localStorage.getItem('anthropic_key');

      if (contextKey) headers['x-context-key'] = contextKey;
      if (geminiKey) headers['x-gemini-key'] = geminiKey;
      if (openaiKey) headers['x-openai-key'] = openaiKey;
      if (anthropicKey) headers['x-anthropic-key'] = anthropicKey;

      const res = await fetch('/api/research', {
        method: 'POST',
        headers,
        body: JSON.stringify({ query: searchQuery }),
      });

      clearTimeout(scrapingTimer);
      clearTimeout(synthesisTimer);

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'An unexpected error occurred during deep research synthesis.');
      }

      setReportData(data);
      setStatus('idle');
      saveToHistory(searchQuery, data);
    } catch (err: any) {
      clearTimeout(scrapingTimer);
      clearTimeout(synthesisTimer);
      setError(err.message || 'Connection failed.');
      setStatus('idle');
    }
  };

  const selectHistoryItem = (item: any) => {
    setQuery(item.query);
    setReportData(item.report);
    setError(null);
    setStatus('idle');
    setActiveTab('search');
  };

  // Folders and tags lists
  const folders = ['All', ...Array.from(new Set(collections.map(c => c.folder)))];
  const tags = ['All', ...Array.from(new Set(collections.flatMap(c => c.tags)))];

  return (
    <div className="flex min-h-screen text-white overflow-hidden relative font-sans">
      <AuroraBackground />
      
      {/* Sidebar Layout */}
      <Sidebar 
        history={history} 
        onSelectHistory={selectHistoryItem} 
        activeQuery={query}
        reportData={reportData}
        collections={collections}
        onSaveCollection={saveToCollections}
      />

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col h-screen overflow-y-auto px-4 md:px-8 relative">
        
        {/* Top Navigation */}
        <div className="h-16 flex items-center justify-between border-b border-white/5 flex-shrink-0 z-20">
          <div 
            className="flex items-center gap-2 cursor-pointer hover:opacity-90"
            onClick={() => {
              setActiveTab('search');
              setReportData(null);
              setQuery('');
            }}
          >
            <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
            <span className="text-sm font-bold tracking-tight text-white">Research AI</span>
          </div>

          {/* Navigation Tabs */}
          <div className="hidden md:flex items-center bg-white/5 p-1 rounded-full border border-white/5">
            <button
              onClick={() => setActiveTab('search')}
              className={`px-4 py-1 text-xs font-semibold rounded-full transition-all cursor-pointer ${activeTab === 'search' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-white'}`}
            >
              Search
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-4 py-1 text-xs font-semibold rounded-full transition-all cursor-pointer ${activeTab === 'history' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-white'}`}
            >
              History
            </button>
            <button
              onClick={() => setActiveTab('collections')}
              className={`px-4 py-1 text-xs font-semibold rounded-full transition-all cursor-pointer ${activeTab === 'collections' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-white'}`}
            >
              Collections
            </button>
            <button
              onClick={() => setActiveTab('api')}
              className={`px-4 py-1 text-xs font-semibold rounded-full transition-all cursor-pointer ${activeTab === 'api' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-white'}`}
            >
              API Key Config
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`px-4 py-1 text-xs font-semibold rounded-full transition-all cursor-pointer ${activeTab === 'profile' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-white'}`}
            >
              Profile
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs bg-white/5 border border-white/5 px-3 py-1 rounded-full font-semibold">
              <Cpu className="w-3.5 h-3.5 text-indigo-400 animate-pulse" /> Gemini Hybrid
            </div>
          </div>
        </div>

        {/* Dynamic Pane */}
        <div className="flex-1 py-8 flex flex-col justify-start">
          
          {activeTab === 'search' && (
            <>
              {status === 'idle' && !reportData && (
                <LandingPage onSearch={handleSearch} />
              )}

              {status !== 'idle' && (
                <div className="my-auto z-10 py-6">
                  <ProgressPanel status={status} />
                </div>
              )}

              {status === 'idle' && reportData && (
                <div className="z-10 mt-2">
                  <div className="max-w-5xl mx-auto px-4 mb-6 flex items-center justify-between">
                    <button 
                      onClick={() => {
                        setReportData(null);
                        setQuery('');
                      }}
                      className="text-xs text-zinc-400 hover:text-white font-medium flex items-center gap-1 bg-white/5 border border-white/5 px-3 py-1.5 rounded-xl hover:bg-white/10 transition-all cursor-pointer"
                    >
                      ← New Research
                    </button>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          const folder = prompt("Enter folder name to save report in:", "Finance");
                          const tags = prompt("Enter comma separated tags:", "AI, Tech");
                          if (folder) {
                            saveToCollections(
                              reportData.report.title, 
                              folder, 
                              tags ? tags.split(',').map(t => t.trim()) : []
                            );
                          }
                        }}
                        className="text-xs text-indigo-300 hover:text-white font-medium flex items-center gap-1 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 rounded-xl hover:bg-indigo-500/20 transition-all cursor-pointer"
                      >
                        <FolderHeart className="w-3.5 h-3.5" /> Save to Collections
                      </button>
                      <button 
                        onClick={() => handleSearch(query)}
                        className="text-xs text-zinc-400 hover:text-white font-medium flex items-center gap-1 bg-white/5 border border-white/5 px-3 py-1.5 rounded-xl hover:bg-white/10 transition-all cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Re-run
                      </button>
                    </div>
                  </div>
                  <ResultsPanel data={reportData} />
                </div>
              )}
            </>
          )}

          {activeTab === 'history' && (
            <div className="max-w-4xl mx-auto w-full z-10 px-4 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-4">
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                    <HistoryIcon className="w-5 h-5 text-indigo-400" /> Research Logs
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">Review past query operations and results synthesis sheets.</p>
                </div>
                <input 
                  type="text" 
                  placeholder="Filter logs by query string..." 
                  value={searchHistoryFilter} 
                  onChange={(e) => setSearchHistoryFilter(e.target.value)}
                  className="text-xs bg-white/5 border border-white/5 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500/50 w-full sm:w-64"
                />
              </div>

              <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-2">
                {history
                  .filter(h => h.query.toLowerCase().includes(searchHistoryFilter.toLowerCase()))
                  .map((item, idx) => (
                    <div key={idx} className="p-5 rounded-2xl glass-panel border border-white/5 flex items-center justify-between hover:border-white/10 transition-all relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 opacity-0 group-hover:opacity-100 blur-[30px] rounded-full pointer-events-none transition-opacity" />
                      <div className="min-w-0 pr-4 space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 
                            onClick={() => selectHistoryItem(item)}
                            className="text-sm font-bold text-white hover:text-indigo-400 cursor-pointer transition-colors truncate"
                          >
                            {item.query}
                          </h4>
                          {item.favorite && <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 flex-shrink-0" />}
                        </div>
                        <p className="text-[11px] text-zinc-500">{item.timestamp}</p>
                      </div>
                      <div className="flex gap-2 flex-shrink-0 z-10">
                        <button 
                          onClick={() => toggleFavoriteHistory(idx)}
                          className={`p-2 rounded-xl border transition-all cursor-pointer ${item.favorite ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' : 'bg-white/5 border-white/5 text-zinc-500 hover:text-white'}`}
                        >
                          <Star className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => deleteHistoryItem(idx)}
                          className="p-2 bg-white/5 border border-white/5 hover:bg-rose-500/10 hover:border-rose-500/20 text-zinc-500 hover:text-rose-400 rounded-xl transition-all cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                {history.length === 0 && (
                  <div className="text-center py-12 text-zinc-500 text-xs italic">
                    No query history registered yet. Start deep research on the search panel.
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'collections' && (
            <div className="max-w-5xl mx-auto w-full z-10 px-4 space-y-6">
              <div className="border-b border-white/5 pb-4">
                <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                  <FolderHeart className="w-5 h-5 text-indigo-400" /> Saved Library
                </h2>
                <p className="text-xs text-zinc-400 mt-1">Review pinned synthesis profiles categorized by folders and tags.</p>
              </div>

              {/* Tag / Folder Filtering Chips */}
              <div className="flex flex-wrap gap-2 items-center bg-white/5 p-2 rounded-2xl border border-white/5">
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider pl-2 pr-1">Folders:</span>
                {folders.map(folder => (
                  <button
                    key={folder}
                    onClick={() => setActiveFolderFilter(folder)}
                    className={`px-3 py-1 text-xs font-semibold rounded-lg cursor-pointer transition-all ${activeFolderFilter === folder ? 'bg-indigo-600 text-white' : 'bg-transparent text-zinc-400 hover:text-white'}`}
                  >
                    {folder}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-h-[60vh] overflow-y-auto pr-2">
                {collections
                  .filter(c => activeFolderFilter === 'All' || c.folder === activeFolderFilter)
                  .map((item) => (
                    <div key={item.id} className="p-5 rounded-2xl glass-panel border border-white/5 hover:border-white/10 flex flex-col justify-between h-48 relative overflow-hidden group shadow-md transition-all">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 opacity-0 group-hover:opacity-100 blur-[30px] rounded-full pointer-events-none transition-opacity" />
                      
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <span className="text-[10px] font-bold text-zinc-500 uppercase px-2 py-0.5 bg-white/5 rounded-md border border-white/5">{item.folder}</span>
                          <button 
                            onClick={() => togglePinCollectionItem(item.id)}
                            className={`p-1.5 rounded-lg border transition-all cursor-pointer ${item.pinned ? 'bg-indigo-500/20 border-indigo-500/30 text-indigo-400' : 'bg-transparent border-transparent text-zinc-600 hover:text-white'}`}
                          >
                            <Pin className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <h4 
                          onClick={() => selectHistoryItem(item)}
                          className="text-sm font-bold text-white hover:text-indigo-400 cursor-pointer transition-colors leading-tight"
                        >
                          {item.title}
                        </h4>
                        <p className="text-[11px] text-zinc-400 italic">Query: "{item.query}"</p>
                      </div>

                      <div className="flex items-center justify-between border-t border-white/5 pt-3 mt-3">
                        <div className="flex gap-1.5">
                          {item.tags.map(tag => (
                            <span key={tag} className="text-[9px] font-bold text-indigo-300 flex items-center gap-0.5 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20">
                              <Tag className="w-2 h-2" /> {tag}
                            </span>
                          ))}
                        </div>
                        <button 
                          onClick={() => deleteCollectionItem(item.id)}
                          className="p-1.5 bg-white/5 hover:bg-rose-500/10 hover:border-rose-500/20 border border-white/5 text-zinc-500 hover:text-rose-400 rounded-lg transition-all cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}

                {collections.length === 0 && (
                  <div className="col-span-2 text-center py-12 text-zinc-500 text-xs italic">
                    Library is empty. Pin files during research to create permanent cataloging folders.
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'api' && (
            <div className="max-w-xl mx-auto w-full z-10 px-4 space-y-6">
              <div className="border-b border-white/5 pb-4">
                <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                  <Key className="w-5 h-5 text-indigo-400 animate-pulse" /> Settings & Configurations
                </h2>
                <p className="text-xs text-zinc-400 mt-1">Set up custom API key headers for model networks.</p>
              </div>

              {/* Local Storage details saved on Sidebar. Using same logic */}
              <div className="p-6 rounded-2xl glass-panel border border-white/5 space-y-4 shadow-lg">
                <div className="text-xs text-zinc-400 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> Keys are saved locally in the browser storage structure.
                </div>
                <div className="w-full h-[1px] bg-white/5" />
                <p className="text-xs text-zinc-500">
                  Open the <strong>API Configurations</strong> toggle in the sidebar settings menu to manage Context.dev, Gemini, OpenAI, or Anthropic secret keys.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="max-w-xl mx-auto w-full z-10 px-4 space-y-6">
              <div className="border-b border-white/5 pb-4">
                <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                  <UserIcon className="w-5 h-5 text-indigo-400" /> Professional Profile
                </h2>
                <p className="text-xs text-zinc-400 mt-1">Manage seats, API operations volume, and team integrations.</p>
              </div>

              <div className="p-6 rounded-2xl glass-panel border border-white/5 space-y-6 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-lg border border-white/10 shadow-lg text-white">
                    ST
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Suroju Teja</h3>
                    <p className="text-xs text-indigo-300 font-semibold uppercase tracking-wider">Pro Analyst tier</p>
                  </div>
                </div>

                <div className="w-full h-[1px] bg-white/5" />

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="bg-white/5 p-3.5 rounded-xl border border-white/5 space-y-1">
                    <span className="text-zinc-500 font-bold uppercase tracking-wider text-[9.5px]">Credits Left</span>
                    <h4 className="text-base font-extrabold text-white">250 credits</h4>
                  </div>
                  <div className="bg-white/5 p-3.5 rounded-xl border border-white/5 space-y-1">
                    <span className="text-zinc-500 font-bold uppercase tracking-wider text-[9.5px]">API Status</span>
                    <h4 className="text-base font-extrabold text-emerald-400 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> Connected
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Warning / Error Indicator */}
          {error && (
            <div className="max-w-xl mx-auto w-full p-6 rounded-2xl bg-rose-500/5 border border-rose-500/10 text-rose-300 z-10 space-y-3 shadow-lg my-auto text-center flex flex-col items-center">
              <AlertCircle className="w-8 h-8 text-rose-400" />
              <h3 className="text-sm font-bold">Research Error</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{error}</p>
              {error.toLowerCase().includes('llm api key') && (
                <div className="pt-2 text-[11px] text-zinc-500 flex items-center gap-1 justify-center">
                  <Key className="w-3.5 h-3.5 text-zinc-400" /> Toggle <strong className="text-zinc-400">API Configurations</strong> in the sidebar settings to save your credentials.
                </div>
              )}
              <button 
                onClick={() => setError(null)}
                className="mt-2 text-xs bg-white/5 hover:bg-white/10 text-white font-semibold py-1.5 px-4 rounded-xl border border-white/10 transition-all cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

        </div>

        {/* Footer branding */}
        <div className="h-10 flex items-center justify-center border-t border-white/5 text-[10px] text-zinc-500 flex-shrink-0 z-10">
          Designed in California & Made with Context.dev APIs
        </div>
      </div>
    </div>
  );
}
