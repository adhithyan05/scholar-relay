'use client';

import { useState, useEffect } from 'react';
import { Copy, Download, FileText, Printer, CheckCircle, AlertTriangle, XCircle, BarChart2, Award, Zap, BookOpen, Hexagon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useComparison } from '../hooks/useComparison';
import { useSearchParams } from 'next/navigation';

export const dynamic = 'force-dynamic';

interface ComparisonReport {
  papers: any[];
  comparison: Record<string, Record<string, string>>;
  overallRecommendation: Record<string, { id: string; reason: string }>;
  radarChartData: Record<string, Record<string, number>>;
}

export default function Page() {
  const searchParams = useSearchParams();
  const idsParam = searchParams.get('ids');
  
  // Default to these agentic AI papers if none provided in standalone mode
  const defaultIds = '2401.03428,2308.08155,2303.11366';
  
  const [idsInput, setIdsInput] = useState(idsParam || defaultIds);
  const { data: report, loading, error, compare } = useComparison();

  useEffect(() => {
    const targetIds = idsParam || defaultIds;
    if (!report && !loading && !error) {
      compare(targetIds.split(',').map(id => id.trim()));
    }
  }, [idsParam, report, loading, error, compare]);

  if (!report && !loading && !error) {
    return (
      <div className="max-w-2xl mx-auto mt-20 p-10 glass-card text-center">
        <h2 className="text-3xl font-bold mb-4">Compare Papers</h2>
        <div className="flex gap-4 mt-6">
          <input 
            className="flex-1 bg-surface border border-border rounded-xl px-4 py-3 text-text outline-none" 
            placeholder="Comma-separated arXiv IDs..." 
            value={idsInput}
            onChange={(e) => setIdsInput(e.target.value)}
          />
          <button 
            onClick={() => compare(idsInput.split(',').map(id => id.trim()))}
            className="px-6 py-3 bg-accent text-white rounded-xl font-bold hover:bg-accent-hover transition-colors"
          >
            Compare
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-muted space-y-4">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        <p className="animate-pulse">Analyzing and Comparing Papers…</p>
      </div>
    );
  }

  if (error || !report) {
    return <div className="text-red-500 p-6 text-center">Error: {error || 'Failed to load comparison data.'}</div>;
  }

  const { papers, comparison, overallRecommendation, radarChartData } = report;

  // Format criterion keys to human readable
  const formatKey = (k: string) => k.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());

  // Heuristic color coding for comparison cells
  const getCellStyles = (text: string) => {
    const lower = text.toLowerCase();
    if (lower.includes('high') || lower.includes('strong') || lower.includes('novel')) {
      return { border: 'border-l-[#10B981]', icon: <CheckCircle size={14} className="text-[#10B981] mt-0.5 shrink-0" /> };
    }
    if (lower.includes('weak') || lower.includes('limitation') || lower.includes('poor')) {
      return { border: 'border-l-[#EF4444]', icon: <XCircle size={14} className="text-[#EF4444] mt-0.5 shrink-0" /> };
    }
    return { border: 'border-l-[#F59E0B]', icon: <AlertTriangle size={14} className="text-[#F59E0B] mt-0.5 shrink-0" /> };
  };

  const recommendationMapping = [
    { key: 'bestOverallPaper', label: 'Best Overall', icon: Award, color: 'text-accent', bg: 'bg-accent/10' },
    { key: 'bestPaperForResearch', label: 'Best for Research', icon: BookOpen, color: 'text-[#10B981]', bg: 'bg-[#10B981]/10' },
    { key: 'bestPaperForIndustry', label: 'Best for Industry', icon: Hexagon, color: 'text-[#3B82F6]', bg: 'bg-[#3B82F6]/10' },
    { key: 'bestPaperForImplementation', label: 'Best Implementation', icon: Zap, color: 'text-[#F59E0B]', bg: 'bg-[#F59E0B]/10' },
    { key: 'bestPaperForBeginners', label: 'Best for Beginners', icon: FileText, color: 'text-[#8B5CF6]', bg: 'bg-[#8B5CF6]/10' },
  ];

  return (
    <div className="max-w-[1600px] mx-auto w-full flex flex-col gap-10 pb-16">
      
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-4">
            <BarChart2 size={14} /> Matrix Comparison
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-2">
            AI Paper Comparison
          </h1>
          <p className="text-lg text-muted">Comparing {papers.length} selected research papers side-by-side.</p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <button className="flex items-center gap-2 px-4 py-2 bg-surface hover:bg-surface-hover border border-border text-text rounded-lg font-medium transition-colors text-sm"><Copy size={16} /> Copy</button>
          <button className="flex items-center gap-2 px-4 py-2 bg-surface hover:bg-surface-hover border border-border text-text rounded-lg font-medium transition-colors text-sm"><FileText size={16} /> Markdown</button>
          <button className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-lg font-semibold transition-colors shadow-lg shadow-accent/20 text-sm"><Download size={16} /> Export</button>
          <button className="flex items-center gap-2 px-4 py-2 bg-surface hover:bg-surface-hover border border-border text-text rounded-lg font-medium transition-colors text-sm" onClick={() => window.print()}><Printer size={16} /> Print</button>
        </div>
      </motion.div>

      {/* Recommendations Panel */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <h2 className="text-2xl font-bold mb-4">AI Recommendations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
          {recommendationMapping.map((rec) => {
            const data = overallRecommendation[rec.key];
            if (!data) return null;
            const targetPaper = papers.find(p => p.id === data.id);
            const paperTitle = targetPaper ? targetPaper.title : 'Unknown Paper';
            
            return (
              <div key={rec.key} className="glass-card p-5 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300">
                <div>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${rec.bg}`}>
                    <rec.icon size={20} className={rec.color} />
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-muted mb-2">{rec.label}</h3>
                  <div className="font-bold text-[15px] leading-snug line-clamp-2 mb-3" title={paperTitle}>{paperTitle}</div>
                </div>
                <p className="text-sm text-text/80 leading-relaxed bg-surface/50 p-3 rounded-lg border border-border">
                  {data.reason}
                </p>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Comparison Matrix */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="overflow-x-auto pb-4">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="sticky left-0 z-20 bg-background/95 backdrop-blur border-b border-border p-4 min-w-[200px] w-[200px]">
                <span className="text-sm font-bold uppercase tracking-wider text-muted">Criteria</span>
              </th>
              {papers.map((p, i) => (
                <th key={p.id} className="border-b border-border p-4 min-w-[300px] w-[300px] align-top bg-surface/30">
                  <div className="font-bold text-lg text-accent mb-2">Paper {String.fromCharCode(65 + i)}</div>
                  <div className="text-[13px] font-semibold text-text line-clamp-2" title={p.title}>{p.title}</div>
                  <div className="text-xs text-muted mt-2">{(p.authors || []).slice(0, 2).join(', ')} et al.</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.entries(comparison).map(([criteria, paperDataMap], idx) => (
              <tr key={criteria} className="hover:bg-surface-hover/30 transition-colors">
                <td className="sticky left-0 z-10 bg-background/95 backdrop-blur border-b border-border p-4 align-top border-r border-r-border/50 shadow-[4px_0_12px_rgba(0,0,0,0.1)]">
                  <span className="font-semibold text-text">{formatKey(criteria)}</span>
                </td>
                {papers.map((p) => {
                  const text = paperDataMap[p.id] || 'N/A';
                  const styles = getCellStyles(text);
                  return (
                    <td key={p.id} className="border-b border-border p-4 align-top">
                      <div className={`pl-3 border-l-[3px] ${styles.border} flex gap-2`}>
                        {styles.icon}
                        <span className="text-sm leading-relaxed text-text/90 whitespace-pre-wrap">{text}</span>
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Analytics JSON Dump (Hidden / Ready for Chart.js) */}
      <div className="hidden" id="analytics-data">
        {JSON.stringify(radarChartData)}
      </div>

    </div>
  );
}
