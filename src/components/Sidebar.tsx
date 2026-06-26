'use client';

import React, { useState, useEffect } from 'react';
import { 
  Key, Settings, History, Pin, ShieldCheck, 
  ChevronDown, ChevronRight, FileText, Download,
  ExternalLink, Sparkles, User, Database, Search, Folder, Tag, Star
} from 'lucide-react';

interface SidebarProps {
  history: Array<{ query: string; timestamp: string; report: any; favorite?: boolean }>;
  onSelectHistory: (item: any) => void;
  activeQuery: string;
  reportData: any;
  collections?: Array<{
    id: string;
    title: string;
    query: string;
    folder: string;
    tags: string[];
    pinned: boolean;
    timestamp: string;
    report: any;
  }>;
  onSaveCollection?: (title: string, folderName?: string, tags?: string[]) => void;
}

export default function Sidebar({ 
  history, 
  onSelectHistory, 
  activeQuery, 
  reportData, 
  collections = [],
  onSaveCollection 
}: SidebarProps) {
  const [showSettings, setShowSettings] = useState(false);
  const [contextKey, setContextKey] = useState('');
  const [geminiKey, setGeminiKey] = useState('');
  const [openaiKey, setOpenaiKey] = useState('');
  const [anthropicKey, setAnthropicKey] = useState('');
  const [credits, setCredits] = useState<number | null>(null);
  
  // Sidebar search filter state
  const [sidebarFilter, setSidebarFilter] = useState('');

  // Load keys from localStorage on mount
  useEffect(() => {
    setContextKey(localStorage.getItem('context_key') || '');
    setGeminiKey(localStorage.getItem('gemini_key') || '');
    setOpenaiKey(localStorage.getItem('openai_key') || '');
    setAnthropicKey(localStorage.getItem('anthropic_key') || '');
  }, []);

  // Update credits based on usage meta
  useEffect(() => {
    if (reportData?.meta?.creditsConsumed) {
      setCredits((prev) => {
        const current = prev !== null ? prev : 250;
        return Math.max(0, current - (reportData?.meta?.creditsConsumed || 0));
      });
    }
  }, [reportData]);

  const saveKeys = () => {
    localStorage.setItem('context_key', contextKey);
    localStorage.setItem('gemini_key', geminiKey);
    localStorage.setItem('openai_key', openaiKey);
    localStorage.setItem('anthropic_key', anthropicKey);
    alert('API keys saved successfully for this session!');
  };

  const handleExport = (format: 'md' | 'json' | 'docx') => {
    if (!reportData?.report) {
      alert('No active research report to export.');
      return;
    }

    const title = reportData.report.title || 'Research Report';
    let content = '';
    let mimeType = '';
    let fileName = '';

    if (format === 'json') {
      content = JSON.stringify(reportData.report, null, 2);
      mimeType = 'application/json';
      fileName = `${title.toLowerCase().replace(/\s+/g, '_')}_report.json`;
    } else if (format === 'docx') {
      // DOCX compatible rich HTML format
      content = `
        <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
        <head><title>${title}</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          h1 { color: #4F46E5; }
          h2 { color: #1F2937; border-bottom: 1px solid #E5E7EB; padding-bottom: 5px; }
          .summary { background-color: #F3F4F6; padding: 15px; border-left: 4px solid #4F46E5; }
          table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          th, td { border: 1px solid #E5E7EB; padding: 8px; text-align: left; }
          th { background-color: #F9FAFB; }
        </style>
        </head>
        <body>
          <h1>${reportData.report.title}</h1>
          <div class="summary">
            <h3>Executive Summary</h3>
            <p>${reportData.report.executiveSummary}</p>
          </div>
          <h2>Key Findings</h2>
          <ul>${reportData.report.keyFindings.map((f: string) => `<li>${f}</li>`).join('')}</ul>
          <h2>Final Answer</h2>
          <p><strong>${reportData.report.finalAnswer}</strong></p>
          <h2>Sources</h2>
          <ul>${reportData.report.sources.map((s: any) => `<li><a href="${s.url}">${s.title}</a></li>`).join('')}</ul>
        </body>
        </html>
      `;
      mimeType = 'application/msword';
      fileName = `${title.toLowerCase().replace(/\s+/g, '_')}_report.doc`;
    } else {
      // Markdown
      const r = reportData.report;
      content = `# ${r.title}\n\n`;
      content += `## Executive Summary\n${r.executiveSummary}\n\n`;
      content += `## Key Findings\n${r.keyFindings.map((f: string) => `- ${f}`).join('\n')}\n\n`;
      content += `## Statistics\n${r.statistics.map((s: any) => `- **${s.label}**: ${s.value} (${s.trend === 'up' ? '↗' : '↘'} ${s.change || ''})`).join('\n')}\n\n`;
      
      if (r.tables && r.tables.length > 0) {
        r.tables.forEach((t: any) => {
          content += `### ${t.title}\n`;
          content += `| ${t.headers.join(' | ')} |\n`;
          content += `| ${t.headers.map(() => '---').join(' | ')} |\n`;
          t.rows.forEach((row: string[]) => {
            content += `| ${row.join(' | ')} |\n`;
          });
          content += '\n';
        });
      }

      content += `## Final Answer\n${r.finalAnswer}\n\n`;
      content += `## Sources\n${r.sources.map((s: any) => `- [${s.title}](${s.url})`).join('\n')}\n`;
      mimeType = 'text/markdown';
      fileName = `${title.toLowerCase().replace(/\s+/g, '_')}_report.md`;
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Group collections by folder
  const groupedFolders = collections.reduce((acc, curr) => {
    acc[curr.folder] = (acc[curr.folder] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="w-80 flex-shrink-0 border-r border-white/5 h-screen flex flex-col glass-panel select-none relative z-10">
      
      {/* Brand Header */}
      <div className="p-6 border-b border-white/5 flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-indigo-600/30 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 animate-pulse">
          <Sparkles className="w-4.5 h-4.5 text-indigo-400" />
        </div>
        <div>
          <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
            Research AI <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-1.5 py-0.5 rounded-full border border-indigo-500/30">v1.0</span>
          </h1>
          <p className="text-[10.5px] text-zinc-400">Powered by Context.dev</p>
        </div>
      </div>

      {/* Settings Section */}
      <div className="border-b border-white/5 p-4">
        <button 
          onClick={() => setShowSettings(!showSettings)}
          className="w-full flex items-center justify-between text-xs text-zinc-300 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-all"
        >
          <span className="flex items-center gap-2 font-medium">
            <Settings className="w-3.5 h-3.5" /> API Configurations
          </span>
          {showSettings ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
        </button>

        {showSettings && (
          <div className="mt-3 space-y-3 p-2 bg-black/20 rounded-xl border border-white/5">
            <div className="space-y-1">
              <label className="text-[10px] text-zinc-400 font-medium">Context.dev Key</label>
              <input 
                type="password"
                placeholder="ctxt_secret_..."
                value={contextKey}
                onChange={(e) => setContextKey(e.target.value)}
                className="w-full text-xs bg-zinc-950/80 border border-white/10 rounded-lg px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-indigo-500 transition-all placeholder:text-zinc-600"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-zinc-400 font-medium">Gemini Key</label>
              <input 
                type="password"
                placeholder="AIzaSy..."
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                className="w-full text-xs bg-zinc-950/80 border border-white/10 rounded-lg px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-indigo-500 transition-all placeholder:text-zinc-600"
              />
            </div>
            <button 
              onClick={saveKeys}
              className="w-full text-xs font-semibold py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition-all shadow-md active:scale-[0.98]"
            >
              Save Credentials
            </button>
          </div>
        )}
      </div>

      {/* Sidebar Search Filter */}
      <div className="p-3 border-b border-white/5 relative flex items-center">
        <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-6" />
        <input 
          type="text"
          placeholder="Filter history & folders..."
          value={sidebarFilter}
          onChange={(e) => setSidebarFilter(e.target.value)}
          className="w-full text-xs bg-zinc-950/80 border border-white/10 rounded-xl pl-8 pr-3 py-1.5 text-zinc-300 focus:outline-none focus:border-indigo-500/50 placeholder:text-zinc-600"
        />
      </div>

      {/* Main Navigation & Lists */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
        {/* Export Options */}
        {reportData?.report && (
          <div className="space-y-1.5">
            <h3 className="text-[10px] font-bold tracking-wider text-zinc-500 uppercase px-2">Export active report</h3>
            <div className="grid grid-cols-3 gap-1.5">
              <button 
                onClick={() => handleExport('md')}
                className="flex items-center justify-center gap-1 text-[10px] font-semibold py-2 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 text-zinc-200 hover:text-white transition-all cursor-pointer"
              >
                Markdown
              </button>
              <button 
                onClick={() => handleExport('docx')}
                className="flex items-center justify-center gap-1 text-[10px] font-semibold py-2 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 text-zinc-200 hover:text-white transition-all cursor-pointer"
              >
                Word Doc
              </button>
              <button 
                onClick={() => handleExport('json')}
                className="flex items-center justify-center gap-1 text-[10px] font-semibold py-2 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 text-zinc-200 hover:text-white transition-all cursor-pointer"
              >
                JSON
              </button>
            </div>
          </div>
        )}

        {/* Pinned Collections */}
        {collections.some(c => c.pinned) && (
          <div className="space-y-2">
            <h3 className="text-[10px] font-bold tracking-wider text-zinc-500 uppercase px-2 flex items-center gap-1">
              <Pin className="w-3 h-3 text-indigo-400" /> Pinned Research
            </h3>
            <div className="space-y-1">
              {collections
                .filter(c => c.pinned && c.title.toLowerCase().includes(sidebarFilter.toLowerCase()))
                .map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onSelectHistory({ query: item.query, report: item.report })}
                    className="w-full text-left text-xs px-3 py-2 bg-indigo-500/5 border border-indigo-500/20 text-indigo-300 rounded-xl hover:bg-indigo-500/10 hover:text-white transition-all truncate block font-medium"
                  >
                    📌 {item.title}
                  </button>
                ))}
            </div>
          </div>
        )}

        {/* Saved Library Folders */}
        {collections.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-[10px] font-bold tracking-wider text-zinc-500 uppercase px-2 flex items-center gap-1.5">
              <Folder className="w-3 h-3 text-zinc-400" /> Library Folders
            </h3>
            <div className="space-y-1">
              {Object.entries(groupedFolders)
                .filter(([folderName]) => folderName.toLowerCase().includes(sidebarFilter.toLowerCase()))
                .map(([folderName, count]) => (
                  <div 
                    key={folderName} 
                    className="flex justify-between items-center text-xs px-3 py-1.5 rounded-lg text-zinc-400 hover:bg-white/5 hover:text-white transition-all"
                  >
                    <span className="flex items-center gap-2"><Folder className="w-3 h-3 text-indigo-500" /> {folderName}</span>
                    <span className="text-[10px] font-bold bg-white/5 text-zinc-400 px-1.5 py-0.2 rounded-full border border-white/5">{count}</span>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Saved Research History */}
        <div className="space-y-2">
          <h3 className="text-[10px] font-bold tracking-wider text-zinc-500 uppercase px-2 flex items-center gap-1.5">
            <History className="w-3 h-3 text-zinc-400" /> Recent Operations
          </h3>
          <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
            {history.length === 0 ? (
              <p className="text-[10.5px] text-zinc-600 px-2 italic">No search history yet.</p>
            ) : (
              history
                .filter(item => item.query.toLowerCase().includes(sidebarFilter.toLowerCase()))
                .map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => onSelectHistory(item)}
                    className={`w-full text-left text-xs px-3 py-2.5 rounded-xl transition-all border ${
                      activeQuery === item.query 
                        ? 'bg-indigo-600/10 border-indigo-500/20 text-indigo-300 font-medium animate-pulse' 
                        : 'bg-transparent border-transparent hover:bg-white/5 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <div className="truncate pr-1 flex items-center gap-1">
                      {item.favorite && <Star className="w-3 h-3 fill-amber-500 text-amber-500 flex-shrink-0" />}
                      <span className="truncate">{item.query}</span>
                    </div>
                    <div className="text-[9.5px] text-zinc-500 mt-1">{item.timestamp}</div>
                  </button>
                ))
            )}
          </div>
        </div>

      </div>

      {/* Sidebar Footer / API Usage */}
      <div className="p-4 border-t border-white/5 bg-black/40 backdrop-blur-md">
        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between text-zinc-400">
            <span className="flex items-center gap-1.5"><Database className="w-3.5 h-3.5" /> API Balance</span>
            <span className="text-zinc-200 font-semibold">{credits !== null ? `${credits} credits` : '250 credits'}</span>
          </div>
          <div className="w-full bg-zinc-900 rounded-full h-1.5 overflow-hidden border border-white/5">
            <div 
              className="bg-indigo-500 h-1.5 rounded-full transition-all duration-500" 
              style={{ width: `${Math.min(100, ((credits !== null ? credits : 250) / 250) * 100)}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] text-zinc-500 pt-1 border-t border-white/5">
            <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3 text-emerald-400" /> Secured connection</span>
            <a 
              href="https://context.dev" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-zinc-300 flex items-center gap-0.5"
            >
              Context.dev <ExternalLink className="w-2 h-2" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
