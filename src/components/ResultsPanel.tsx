'use client';

import React, { useState } from 'react';
import { 
  TrendingUp, TrendingDown, Minus, Info, 
  Table, Calendar, BarChart3, Link2, AlertTriangle, 
  CheckCircle2, Copy, Check, Maximize2, X, Sparkles,
  Download, FileText, Image as ImageIcon, ExternalLink,
  ShieldCheck, Heart, PieChart
} from 'lucide-react';

interface ResultsPanelProps {
  data: {
    report: {
      title: string;
      executiveSummary: string;
      keyFindings: string[];
      statistics: Array<{ label: string; value: string; trend?: 'up' | 'down' | 'stable'; change?: string; sourceUrl?: string }>;
      timeline: Array<{ date: string; event: string; description: string; sourceUrl?: string; confidence?: number }>;
      tables?: Array<{ title: string; headers: string[]; rows: string[][] }>;
      chartsData?: {
        type: 'bar' | 'line' | 'pie';
        title: string;
        labels: string[];
        datasets: Array<{ label: string; data: number[] }>;
      };
      sources: Array<{ title: string; url: string; logoUrl?: string; screenshotUrl?: string; trustScore?: number; summary?: string }>;
      images?: Array<{ src: string; alt: string; sourceUrl: string }>;
      confidence: { score: number; explanation: string };
      conflicts?: Array<{ topic: string; description: string; resolvingExplanation: string }>;
      finalAnswer: string;
    };
    meta?: {
      responseTimeMs?: number;
      creditsConsumed?: number;
      queriesRun?: string[];
    };
  };
}

export default function ResultsPanel({ data }: ResultsPanelProps) {
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [copiedCiteText, setCopiedCiteText] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<any | null>(null);
  const [chartTypeTab, setChartTypeTab] = useState<'bar' | 'line' | 'pie' | 'bubble'>('bar');
  
  const { report, meta } = data;

  const copyToClipboard = (text: string, type: 'url' | 'cite') => {
    navigator.clipboard.writeText(text);
    if (type === 'url') {
      setCopiedUrl(text);
      setTimeout(() => setCopiedUrl(null), 2000);
    } else {
      setCopiedCiteText(true);
      setTimeout(() => setCopiedCiteText(false), 2000);
    }
  };

  // Client side export functions
  const handleExport = (format: 'md' | 'json' | 'docx' | 'pdf') => {
    const title = report.title || 'Research Report';
    
    if (format === 'pdf') {
      window.print();
      return;
    }

    let content = '';
    let mimeType = '';
    let fileName = '';

    if (format === 'json') {
      content = JSON.stringify(report, null, 2);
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
          <h1>${report.title}</h1>
          <div class="summary">
            <h3>Executive Summary</h3>
            <p>${report.executiveSummary}</p>
          </div>
          <h2>Key Findings</h2>
          <ul>${report.keyFindings.map(f => `<li>${f}</li>`).join('')}</ul>
          <h2>Final Answer</h2>
          <p><strong>${report.finalAnswer}</strong></p>
          <h2>Sources</h2>
          <ul>${report.sources.map(s => `<li><a href="${s.url}">${s.title}</a> (Trust: ${s.trustScore || 85}%)</li>`).join('')}</ul>
        </body>
        </html>
      `;
      mimeType = 'application/msword';
      fileName = `${title.toLowerCase().replace(/\s+/g, '_')}_report.doc`;
    } else {
      // Markdown
      content = `# ${report.title}\n\n`;
      content += `## Executive Summary\n${report.executiveSummary}\n\n`;
      content += `## Key Findings\n${report.keyFindings.map(f => `- ${f}`).join('\n')}\n\n`;
      content += `## Final Answer\n**${report.finalAnswer}**\n\n`;
      content += `## Sources\n${report.sources.map(s => `- [${s.title}](${s.url})`).join('\n')}\n`;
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

  // Custom SVGs chart builder supporting Bar, Line, Pie, and Bubble layout
  const renderChart = () => {
    if (!report.chartsData || !report.chartsData.labels || report.chartsData.labels.length === 0) return null;
    const { title, labels, datasets } = report.chartsData;
    const values = datasets[0]?.data || [];
    if (values.length === 0) return null;

    const maxVal = Math.max(...values, 1);
    const minVal = Math.min(...values, 0);
    const valRange = maxVal - minVal;

    const width = 600;
    const height = 250;
    const paddingLeft = 60;
    const paddingRight = 30;
    const paddingTop = 30;
    const paddingBottom = 40;

    const chartWidth = width - paddingLeft - paddingRight;
    const chartHeight = height - paddingTop - paddingBottom;

    if (chartTypeTab === 'line') {
      const points = values.map((val, idx) => {
        const x = paddingLeft + (idx / (values.length - 1)) * chartWidth;
        const y = paddingTop + chartHeight - ((val - minVal) / valRange) * chartHeight;
        return `${x},${y}`;
      }).join(' ');

      const fillPoints = `${paddingLeft},${paddingTop + chartHeight} ${points} ${paddingLeft + chartWidth},${paddingTop + chartHeight}`;

      return (
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto text-zinc-400 select-none">
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
            const y = paddingTop + ratio * chartHeight;
            const val = maxVal - ratio * valRange;
            return (
              <g key={i}>
                <line x1={paddingLeft} y1={y} x2={paddingLeft + chartWidth} y2={y} stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
                <text x={paddingLeft - 10} y={y + 4} textAnchor="end" className="text-[10px] fill-zinc-500 font-medium font-mono">
                  {val.toLocaleString(undefined, { maximumFractionDigits: 1 })}
                </text>
              </g>
            );
          })}

          <polygon points={fillPoints} fill="url(#chartGradient)" />
          <polyline points={points} fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          {values.map((val, idx) => {
            const x = paddingLeft + (idx / (values.length - 1)) * chartWidth;
            const y = paddingTop + chartHeight - ((val - minVal) / valRange) * chartHeight;
            return (
              <g key={idx} className="group">
                <circle cx={x} cy={y} r="4" fill="#030303" stroke="#6366f1" strokeWidth="2" />
                <circle cx={x} cy={y} r="8" fill="#6366f1" className="opacity-0 group-hover:opacity-20 transition-all duration-200 cursor-pointer" />
                <title>{`${labels[idx]}: ${val.toLocaleString()}`}</title>
              </g>
            );
          })}

          {labels.map((label, idx) => {
            const x = paddingLeft + (idx / (labels.length - 1)) * chartWidth;
            return (
              <text key={idx} x={x} y={height - 15} textAnchor="middle" className="text-[9.5px] fill-zinc-500 font-semibold">
                {label}
              </text>
            );
          })}
        </svg>
      );
    } else if (chartTypeTab === 'pie') {
      // SVG Pie Chart implementation
      const total = values.reduce((sum, val) => sum + val, 0);
      let accumulatedAngle = 0;
      const centerX = width / 2;
      const centerY = height / 2 - 10;
      const radius = 70;

      const colors = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#3b82f6', '#8b5cf6'];

      return (
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto text-zinc-400 select-none">
          {values.map((val, idx) => {
            const percentage = (val / total) * 100;
            const angle = (val / total) * 360;
            
            // Slice coordinate calculations
            const rad1 = (accumulatedAngle - 90) * (Math.PI / 180);
            const rad2 = (accumulatedAngle + angle - 90) * (Math.PI / 180);
            
            const x1 = centerX + radius * Math.cos(rad1);
            const y1 = centerY + radius * Math.sin(rad1);
            const x2 = centerX + radius * Math.cos(rad2);
            const y2 = centerY + radius * Math.sin(rad2);
            
            const largeArc = angle > 180 ? 1 : 0;
            
            const pathData = `
              M ${centerX} ${centerY}
              L ${x1} ${y1}
              A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}
              Z
            `;
            
            accumulatedAngle += angle;
            const color = colors[idx % colors.length];

            return (
              <g key={idx} className="group">
                <path 
                  d={pathData} 
                  fill={color} 
                  opacity="0.8" 
                  className="transition-all hover:opacity-100 cursor-pointer"
                  stroke="#0a0a0c"
                  strokeWidth="1.5"
                />
                <title>{`${labels[idx]}: ${val.toLocaleString()} (${percentage.toFixed(1)}%)`}</title>
              </g>
            );
          })}

          {/* Simple Legend */}
          <g transform={`translate(${width - 150}, 30)`}>
            {labels.slice(0, 5).map((label, idx) => {
              const color = colors[idx % colors.length];
              const pct = ((values[idx] || 0) / total * 100).toFixed(0);
              return (
                <g key={idx} transform={`translate(0, ${idx * 20})`}>
                  <rect width="10" height="10" fill={color} rx="2" />
                  <text x="18" y="9" className="text-[10px] fill-zinc-400 font-medium">
                    {label} ({pct}%)
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      );
    } else if (chartTypeTab === 'bubble') {
      // SVG Bubble Chart implementation
      const bubbleColors = ['bg-indigo-500/10 border-indigo-500 text-indigo-400', 'bg-pink-500/10 border-pink-500 text-pink-400', 'bg-emerald-500/10 border-emerald-500 text-emerald-400', 'bg-amber-500/10 border-amber-500 text-amber-400'];
      
      return (
        <div className="flex flex-wrap items-center justify-center gap-6 py-6 min-h-[180px]">
          {values.slice(0, 4).map((val, idx) => {
            const size = Math.max(70, Math.min(130, (val / maxVal) * 120));
            const colorClass = bubbleColors[idx % bubbleColors.length];
            return (
              <div 
                key={idx}
                style={{ width: size, height: size }}
                className={`rounded-full border flex flex-col items-center justify-center text-center p-2 shadow-lg backdrop-blur-md transition-all hover:scale-105 ${colorClass}`}
              >
                <span className="text-[9.5px] font-bold truncate max-w-full opacity-80 uppercase">{labels[idx]}</span>
                <span className="text-sm font-black mt-0.5">{val.toLocaleString()}</span>
              </div>
            );
          })}
        </div>
      );
    } else {
      // Default: Bar Chart
      const barWidth = (chartWidth / values.length) * 0.6;
      const barSpacing = (chartWidth / values.length) * 0.4;

      return (
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto text-zinc-400 select-none">
          <defs>
            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ec4899" stopOpacity="0.85"/>
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.45"/>
            </linearGradient>
          </defs>

          {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
            const y = paddingTop + ratio * chartHeight;
            const val = maxVal - ratio * valRange;
            return (
              <g key={i}>
                <line x1={paddingLeft} y1={y} x2={paddingLeft + chartWidth} y2={y} stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
                <text x={paddingLeft - 10} y={y + 4} textAnchor="end" className="text-[10px] fill-zinc-500 font-medium font-mono">
                  {val.toLocaleString(undefined, { maximumFractionDigits: 1 })}
                </text>
              </g>
            );
          })}

          {values.map((val, idx) => {
            const x = paddingLeft + idx * (barWidth + barSpacing) + barSpacing / 2;
            const barH = ((val - minVal) / valRange) * chartHeight;
            const y = paddingTop + chartHeight - barH;
            
            return (
              <g key={idx} className="group">
                <rect 
                  x={x} 
                  y={y} 
                  width={barWidth} 
                  height={Math.max(barH, 2)} 
                  rx="4" 
                  fill="url(#barGradient)" 
                  className="transition-all duration-300 hover:opacity-90 cursor-pointer"
                />
                <text x={x + barWidth / 2} y={y - 6} textAnchor="middle" className="text-[9px] fill-zinc-300 font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  {val.toLocaleString()}
                </text>
                <title>{`${labels[idx]}: ${val.toLocaleString()}`}</title>
              </g>
            );
          })}

          {labels.map((label, idx) => {
            const x = paddingLeft + idx * (barWidth + barSpacing) + barSpacing / 2 + barWidth / 2;
            return (
              <text key={idx} x={x} y={height - 15} textAnchor="middle" className="text-[9.5px] fill-zinc-500 font-semibold">
                {label}
              </text>
            );
          })}
        </svg>
      );
    }
  };

  return (
    <div className="space-y-8 pb-16 animate-fade-in relative z-10 max-w-5xl mx-auto px-4 print:p-0">
      
      {/* Title Header Card */}
      <div className="p-8 rounded-3xl glass-panel relative border border-white/5 shadow-2xl print:bg-white print:text-black print:border-none print:shadow-none">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[70px] pointer-events-none rounded-full print:hidden" />
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-indigo-400 font-semibold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" /> Deep Research Synthesis Complete
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight print:text-black">{report.title}</h2>
          </div>
          
          {/* Quick Exports buttons */}
          <div className="flex gap-2 flex-shrink-0 print:hidden">
            <button 
              onClick={() => handleExport('pdf')}
              className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 text-xs font-semibold rounded-xl border border-white/5 text-zinc-300 hover:text-white transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> PDF
            </button>
            <button 
              onClick={() => handleExport('docx')}
              className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 text-xs font-semibold rounded-xl border border-white/5 text-indigo-300 hover:text-white transition-all cursor-pointer flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5" /> Word DOCX
            </button>
          </div>
        </div>

        <p className="text-zinc-400 text-sm mt-4 leading-relaxed border-l-2 border-indigo-500/30 pl-4 italic print:text-zinc-700">
          "{report.finalAnswer}"
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {report.statistics.slice(0, 3).map((stat, idx) => (
          <div key={idx} className="p-6 rounded-2xl glass-panel border border-white/5 relative overflow-hidden flex flex-col justify-between shadow-lg print:border-zinc-300 print:bg-white">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider">{stat.label}</span>
              {stat.trend === 'up' && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-0.5">
                  <TrendingUp className="w-3 h-3" /> {stat.change || 'Growth'}
                </span>
              )}
              {stat.trend === 'down' && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 flex items-center gap-0.5">
                  <TrendingDown className="w-3 h-3" /> {stat.change || 'Decline'}
                </span>
              )}
              {stat.trend === 'stable' && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-zinc-500/10 text-zinc-400 border border-zinc-500/20 flex items-center gap-0.5">
                  <Minus className="w-3 h-3" /> Stable
                </span>
              )}
            </div>
            <div>
              <div className="text-3xl font-extrabold text-white tracking-tight print:text-black">{stat.value}</div>
              {stat.sourceUrl && (
                <a 
                  href={stat.sourceUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-[10px] text-zinc-500 hover:text-indigo-400 mt-2 flex items-center gap-1 transition-all print:hidden"
                >
                  <Link2 className="w-2.5 h-2.5" /> Cited source
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Grid Layout for Summary, Confidence & Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Executive Summary */}
        <div className="lg:col-span-2 p-8 rounded-2xl glass-panel border border-white/5 shadow-lg flex flex-col justify-between print:bg-white print:border-zinc-300">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-white tracking-tight uppercase tracking-wider text-zinc-400 flex items-center gap-2 print:text-zinc-800">
              <Info className="w-4 h-4 text-indigo-400" /> Executive Digest
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed font-normal print:text-black">{report.executiveSummary}</p>
            
            <div className="space-y-2 pt-3">
              <h4 className="text-xs font-bold text-white print:text-black">Key Synthesized Findings:</h4>
              <ul className="space-y-2 text-xs text-zinc-400 pl-4 list-disc print:text-zinc-800">
                {report.keyFindings.map((finding, i) => (
                  <li key={i} className="leading-relaxed">{finding}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Confidence Circular Gauge */}
        <div className="p-8 rounded-2xl glass-panel border border-white/5 shadow-lg flex flex-col items-center justify-center text-center relative overflow-hidden print:bg-white print:border-zinc-300">
          <div className="relative w-36 h-36 flex items-center justify-center mb-4">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="72" cy="72" r="60" fill="transparent" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="8" />
              <circle 
                cx="72" 
                cy="72" 
                r="60" 
                fill="transparent" 
                stroke="#6366f1" 
                strokeWidth="8" 
                strokeDasharray={376.8}
                strokeDashoffset={376.8 - (376.8 * report.confidence.score) / 100}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-3xl font-extrabold text-white print:text-black">{report.confidence.score}%</span>
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Confidence</span>
            </div>
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-zinc-200 print:text-black">Source Verification Index</h4>
            <p className="text-[11px] text-zinc-400 leading-relaxed px-1 print:text-zinc-800">
              {report.confidence.explanation}
            </p>
          </div>
        </div>
      </div>

      {/* Render Chart and Table side-by-side if available */}
      {((report.chartsData && report.chartsData.labels) || (report.tables && report.tables.length > 0)) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Interactive Chart */}
          {report.chartsData && report.chartsData.labels && (
            <div className="p-6 rounded-2xl glass-panel border border-white/5 shadow-lg space-y-4 print:bg-white">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <h3 className="text-xs font-bold text-white tracking-tight uppercase tracking-wider text-zinc-400 flex items-center gap-2 print:text-zinc-800">
                  <BarChart3 className="w-4 h-4 text-indigo-400" /> {report.chartsData.title || 'Research Chart'}
                </h3>
                
                {/* Tabs to toggle type */}
                <div className="flex items-center bg-white/5 p-0.5 rounded-lg border border-white/5 print:hidden">
                  {(['bar', 'line', 'pie', 'bubble'] as const).map(tab => (
                    <button
                      key={tab}
                      onClick={() => setChartTypeTab(tab)}
                      className={`px-2.5 py-1 text-[9px] font-bold rounded-md uppercase transition-all cursor-pointer ${chartTypeTab === tab ? 'bg-indigo-600 text-white' : 'text-zinc-500 hover:text-white'}`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
              <div className="py-2">
                {renderChart()}
              </div>
            </div>
          )}

          {/* Interactive Table */}
          {report.tables && report.tables[0] && (
            <div className="p-6 rounded-2xl glass-panel border border-white/5 shadow-lg space-y-4 overflow-hidden print:bg-white print:border-zinc-300">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <h3 className="text-xs font-bold text-white tracking-tight uppercase tracking-wider text-zinc-400 flex items-center gap-2 print:text-zinc-800">
                  <Table className="w-4 h-4 text-indigo-400" /> {report.tables[0].title || 'Data Metrics'}
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-zinc-400 font-semibold print:border-zinc-300 print:text-zinc-700">
                      {report.tables[0].headers.map((h, i) => (
                        <th key={i} className="py-2 px-3">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-zinc-300 print:divide-zinc-200 print:text-black">
                    {report.tables[0].rows.map((row, idx) => (
                      <tr key={idx} className="hover:bg-white/[0.01] transition-all">
                        {row.map((cell, i) => (
                          <td key={i} className="py-2.5 px-3 max-w-[150px] truncate">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Extracted Image Gallery */}
      {report.images && report.images.length > 0 && (
        <div className="p-6 rounded-2xl glass-panel border border-white/5 shadow-lg space-y-4 print:hidden">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <h3 className="text-xs font-bold text-white tracking-tight uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
              <ImageIcon className="w-4 h-4 text-indigo-400" /> Scraped Image Assets
            </h3>
            <span className="text-[10px] text-zinc-500 font-semibold">Click to expand masonry</span>
          </div>

          <div className="columns-2 sm:columns-3 md:columns-4 gap-4 space-y-4">
            {report.images.map((img, idx) => (
              <div 
                key={idx} 
                className="break-inside-avoid group relative rounded-xl overflow-hidden border border-white/5 bg-zinc-950/80 cursor-pointer shadow-md hover:scale-[1.02] hover:border-white/20 transition-all duration-300"
                onClick={() => setLightboxImage(img)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  loading="lazy"
                  className="w-full h-auto object-cover opacity-85 group-hover:opacity-100 transition-opacity" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2.5">
                  <span className="text-[10px] text-white truncate max-w-full font-medium">{img.alt}</span>
                </div>
                <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3 h-3 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Timeline Section */}
      {report.timeline && report.timeline.length > 0 && (
        <div className="p-6 rounded-2xl glass-panel border border-white/5 shadow-lg space-y-5 print:bg-white print:border-zinc-300">
          <h3 className="text-xs font-bold text-white tracking-tight uppercase tracking-wider text-zinc-400 flex items-center gap-2 border-b border-white/5 pb-3 print:text-zinc-800">
            <Calendar className="w-4 h-4 text-indigo-400" /> Chronological Timeline
          </h3>
          <div className="relative pl-6 space-y-6 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[1px] before:bg-white/10 print:before:bg-zinc-300">
            {report.timeline.map((item, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute -left-[23px] top-1.5 w-2.5 h-2.5 rounded-full bg-zinc-950 border-2 border-indigo-500 group-hover:bg-indigo-400 transition-all print:bg-white" />
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-4">
                  <span className="text-[11px] font-bold text-indigo-400 min-w-[75px]">{item.date}</span>
                  <span className="text-xs font-bold text-zinc-200 print:text-black">{item.event}</span>
                  {item.confidence && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-white/5 text-zinc-500 border border-white/5">
                      {item.confidence}% Conf.
                    </span>
                  )}
                </div>
                <p className="text-[11.5px] text-zinc-400 mt-1 leading-relaxed print:text-zinc-800">{item.description}</p>
                {item.sourceUrl && (
                  <a 
                    href={item.sourceUrl} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-[10px] text-zinc-500 hover:text-indigo-400 mt-1 flex items-center gap-1 transition-all print:hidden"
                  >
                    <Link2 className="w-2.5 h-2.5" /> Cited link
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Enhanced Source Cards with screenshots & logos */}
      <div className="p-6 rounded-2xl glass-panel border border-white/5 shadow-lg space-y-4 print:bg-white print:border-zinc-300">
        <div className="flex items-center justify-between border-b border-white/5 pb-3">
          <h3 className="text-xs font-bold text-white tracking-tight uppercase tracking-wider text-zinc-400 print:text-zinc-800">
            Authoritative Sources Scraped
          </h3>
          <span className="text-[10px] text-zinc-500 font-bold uppercase">Verify Consensus</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {report.sources.map((src, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-white/5 bg-black/40 backdrop-blur-md hover:border-white/15 transition-all shadow-md relative overflow-hidden flex flex-col justify-between print:bg-white print:border-zinc-300 print:text-black">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  {/* Brand logo image from Context.dev */}
                  {src.logoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img 
                      src={src.logoUrl} 
                      alt="Brand Logo" 
                      className="w-6 h-6 rounded-md bg-zinc-900 object-contain p-0.5 border border-white/10 flex-shrink-0"
                    />
                  ) : (
                    <div className="w-6 h-6 rounded-md bg-zinc-800 border border-white/10 flex items-center justify-center font-bold text-[9px] text-zinc-400 uppercase">
                      {(src.title || 'S').charAt(0)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-white truncate max-w-full flex items-center gap-1.5 print:text-black">
                      {src.title} 
                      {src.trustScore && (
                        <span className="text-[9px] font-semibold text-emerald-400 bg-emerald-500/10 px-1 py-0.2 rounded border border-emerald-500/20">
                          {src.trustScore}% Trust
                        </span>
                      )}
                    </h4>
                    <a 
                      href={src.url} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-[9.5px] text-zinc-500 hover:text-indigo-400 truncate block mt-0.5"
                    >
                      {src.url}
                    </a>
                  </div>
                </div>

                {/* Optional Site Screenshot placeholder/box from Context.dev */}
                {src.screenshotUrl ? (
                  <div className="w-full h-24 rounded-lg bg-zinc-950 border border-white/5 overflow-hidden relative group cursor-pointer">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={src.screenshotUrl} 
                      alt="Website Screenshot" 
                      className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" 
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-[9px] bg-black/80 px-2 py-0.5 rounded text-white border border-white/10">View Capture Screenshot</span>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-2 rounded-full bg-zinc-900 border border-white/5 overflow-hidden relative">
                    <div className="bg-indigo-500/20 h-full rounded-full" style={{ width: `${src.trustScore || 85}%` }} />
                  </div>
                )}

                <p className="text-[11px] text-zinc-400 leading-relaxed italic print:text-zinc-800">
                  "{src.summary || 'Summary generated via Markdown and entity extraction engines.'}"
                </p>
              </div>

              <div className="flex justify-between items-center mt-3 pt-3 border-t border-white/5 print:hidden">
                <a 
                  href={src.url}
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-[9px] font-bold text-zinc-400 hover:text-white flex items-center gap-1.5"
                >
                  Inspect Site <ExternalLink className="w-2.5 h-2.5" />
                </a>
                <button 
                  onClick={() => copyToClipboard(src.url, 'url')}
                  className="text-[9px] bg-white/5 border border-white/5 px-2 py-1 rounded text-zinc-400 hover:text-white transition-all cursor-pointer"
                >
                  {copiedUrl === src.url ? 'Copied' : 'Copy URL'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Conflicts and Reconciliation Section */}
      {report.conflicts && report.conflicts.length > 0 && (
        <div className="p-6 rounded-2xl glass-panel border border-white/5 shadow-lg space-y-4 print:bg-white print:border-zinc-300">
          <h3 className="text-xs font-bold text-white tracking-tight uppercase tracking-wider text-zinc-400 flex items-center gap-2 border-b border-white/5 pb-3 print:text-zinc-850">
            <AlertTriangle className="w-4 h-4 text-amber-500" /> Data Reconciliation & Conflicts
          </h3>
          <div className="space-y-4">
            {report.conflicts.map((conflict, idx) => (
              <div key={idx} className="p-4 bg-amber-500/5 rounded-xl border border-amber-500/10 space-y-2 print:bg-amber-50/50 print:text-black">
                <h4 className="text-xs font-bold text-amber-400">{conflict.topic}</h4>
                <p className="text-xs text-zinc-400 leading-relaxed print:text-zinc-800">{conflict.description}</p>
                <p className="text-xs text-zinc-300 leading-relaxed font-medium pl-4 border-l border-amber-500/30 print:text-black">
                  <span className="text-amber-500/80 font-bold">Resolved:</span> {(() => {
                    const cleaned = conflict.resolvingExplanation.replace(/^(Resolved:?\s*(by)?\s*)+/i, '').trim();
                    return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
                  })()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sources Citation Copy Panel */}
      <div className="p-6 rounded-2xl glass-panel border border-white/5 shadow-lg space-y-4 print:hidden">
        <div className="flex items-center justify-between border-b border-white/5 pb-3">
          <h3 className="text-xs font-bold text-white tracking-tight uppercase tracking-wider text-zinc-400">
            Citations Output List
          </h3>
          <button 
            onClick={() => {
              const citeText = report.sources.map((s, idx) => `[${idx + 1}] ${s.title}: ${s.url}`).join('\n');
              copyToClipboard(citeText, 'cite');
            }}
            className="text-[10px] text-zinc-400 hover:text-white flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-lg border border-white/5 hover:bg-white/10 transition-all font-semibold cursor-pointer"
          >
            {copiedCiteText ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            {copiedCiteText ? 'Citations Copied!' : 'Copy Citations List'}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {report.sources.map((src, i) => (
            <div key={i} className="flex items-center justify-between p-3.5 bg-black/20 rounded-xl border border-white/5">
              <div className="min-w-0 pr-2">
                <h4 className="text-xs font-semibold text-zinc-300 truncate">{src.title}</h4>
                <a 
                  href={src.url} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-[10.5px] text-zinc-500 hover:text-indigo-400 truncate block mt-0.5"
                >
                  {src.url}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Response Meta Details Footer */}
      {meta && (
        <div className="flex flex-wrap items-center justify-between gap-4 text-[10.5px] text-zinc-500 border-t border-white/5 pt-4 print:hidden">
          <div className="flex items-center gap-4">
            <span>Response latency: <strong className="text-zinc-400">{(meta.responseTimeMs || 0) / 1000}s</strong></span>
            <span>Est. credits: <strong className="text-zinc-400">{meta.creditsConsumed || 0} credits</strong></span>
          </div>
          <span>API: <strong className="text-zinc-400">Context.dev WebSearch API</strong></span>
        </div>
      )}

      {/* Full-screen Lightbox Modal */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <a 
              href={lightboxImage.sourceUrl} 
              target="_blank" 
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="px-3 py-1.5 bg-white/10 border border-white/10 hover:bg-white/20 text-xs text-white rounded-lg flex items-center gap-1.5 font-medium transition-all"
            >
              <Link2 className="w-3.5 h-3.5" /> Source Link
            </a>
            <button 
              className="p-2 bg-white/10 hover:bg-white/20 rounded-full border border-white/10 text-white cursor-pointer"
              onClick={() => setLightboxImage(null)}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="max-w-4xl max-h-[80vh] overflow-hidden rounded-xl border border-white/10 flex items-center justify-center bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={lightboxImage.src} 
              alt={lightboxImage.alt} 
              className="max-w-full max-h-[80vh] object-contain" 
            />
          </div>
          <div className="mt-4 text-center max-w-lg">
            <h4 className="text-sm font-bold text-white">{lightboxImage.alt}</h4>
            <p className="text-xs text-zinc-500 mt-1 truncate">{lightboxImage.sourceUrl}</p>
          </div>
        </div>
      )}
    </div>
  );
}
