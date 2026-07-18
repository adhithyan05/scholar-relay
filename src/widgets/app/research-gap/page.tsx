'use client';

import { useState, useEffect } from 'react';
import { Lightbulb, AlertTriangle, TrendingUp, Copy, FileText, Download, Activity, Target, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useResearchGap } from '../hooks/useResearchGap';
import { useSearchParams } from 'next/navigation';

export const dynamic = 'force-dynamic';

interface ProjectIdea {
  title: string;
  description: string;
  type: 'Emerging Opportunity' | 'Needs More Evidence' | 'Major Open Problem';
  whyItExists: string;
  difficultyLevel: 'Easy' | 'Medium' | 'Hard';
  estimatedImpact: 'Low' | 'Medium' | 'High';
  suggestedDatasets: string[];
  suggestedBenchmarks: string[];
  suggestedModels: string[];
  possibleApplications: string[];
}

interface ResearchGapReport {
  topic: string;
  executiveSummary: string;
  currentResearchLandscape: string;
  wellExploredAreas: string[];
  underExploredAreas: string[];
  openProblems: string[];
  commonLimitations: string[];
  futureResearchDirections: string[];
  novelProjectIdeas: ProjectIdea[];
}

const colors = {
  'Emerging Opportunity': 'border-[#10B981] text-[#10B981]', // Green
  'Needs More Evidence': 'border-[#F59E0B] text-[#F59E0B]',  // Yellow
  'Major Open Problem': 'border-[#EF4444] text-[#EF4444]'    // Red
};

const bgColors = {
  'Emerging Opportunity': 'bg-[#10B981]/10',
  'Needs More Evidence': 'bg-[#F59E0B]/10',
  'Major Open Problem': 'bg-[#EF4444]/10'
};

const barColors = {
  'Emerging Opportunity': 'bg-[#10B981]',
  'Needs More Evidence': 'bg-[#F59E0B]',
  'Major Open Problem': 'bg-[#EF4444]'
};

export default function Page() {
  const searchParams = useSearchParams();
  const topicParam = searchParams.get('topic');
  const { data: report, loading, error, generate } = useResearchGap();
  
  const [topicInput, setTopicInput] = useState(topicParam || '');

  useEffect(() => {
    if (topicParam && !report && !loading && !error) {
      generate(topicParam);
    }
  }, [topicParam, report, loading, error, generate]);

  if (!report && !loading && !error) {
    return (
      <div className="max-w-2xl mx-auto mt-20 p-10 glass-card text-center">
        <h2 className="text-3xl font-bold mb-4">Find Research Gaps</h2>
        <div className="flex gap-4 mt-6">
          <input 
            className="flex-1 bg-surface border border-border rounded-xl px-4 py-3 text-text outline-none" 
            placeholder="Enter research topic..." 
            value={topicInput}
            onChange={(e) => setTopicInput(e.target.value)}
          />
          <button 
            onClick={() => generate(topicInput)}
            className="px-6 py-3 bg-accent text-white rounded-xl font-bold hover:bg-accent-hover transition-colors"
          >
            Analyze Gaps
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-muted space-y-4">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        <p className="animate-pulse">Analyzing Research Gaps for "{topicInput}"…</p>
      </div>
    );
  }

  if (error || !report) {
    return <div className="text-red-500 p-6 text-center">Error: {error || 'Failed to load research gaps.'}</div>;
  }

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const item: any = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  const ListSection = ({ title, items, icon: Icon }: any) => (
    <motion.div variants={item} className="glass-card p-6 border-t-4 border-t-accent hover:shadow-2xl transition-all">
      <h3 className="text-lg font-bold flex items-center gap-2 text-accent mb-4">
        <Icon size={20} /> {title}
      </h3>
      <ul className="space-y-3 text-[15px] text-text/90 list-none pl-0">
        {items.map((it: string, i: number) => (
          <li key={i} className="flex gap-3">
            <span className="text-accent shrink-0 mt-1">▹</span>
            <span className="leading-relaxed">{it}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );

  return (
    <div className="max-w-[1200px] mx-auto w-full flex flex-col gap-10 pb-16">
      
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-4">
            <Sparkles size={14} /> Intelligence Report
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4">
            Research Gaps:<br/>
            <span className="text-accent">{report.topic}</span>
          </h1>
          <p className="text-lg text-muted leading-relaxed">{report.executiveSummary}</p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <button className="flex items-center gap-2 px-4 py-2 bg-surface hover:bg-surface-hover border border-border text-text rounded-lg font-medium transition-colors text-sm"><Copy size={16} /> Copy</button>
          <button className="flex items-center gap-2 px-4 py-2 bg-surface hover:bg-surface-hover border border-border text-text rounded-lg font-medium transition-colors text-sm"><FileText size={16} /> Markdown</button>
          <button className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-lg font-semibold transition-colors shadow-lg shadow-accent/20 text-sm"><Download size={16} /> PDF</button>
        </div>
      </motion.div>

      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ListSection title="Well Explored Areas" icon={Activity} items={report.wellExploredAreas} />
        <ListSection title="Under-explored Areas" icon={Target} items={report.underExploredAreas} />
        <ListSection title="Open Problems" icon={AlertTriangle} items={report.openProblems} />
        <ListSection title="Common Limitations" icon={TrendingUp} items={report.commonLimitations} />
      </motion.div>

      {/* Novel Project Ideas */}
      <motion.div variants={container} initial="hidden" animate="show" className="mt-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
            <Lightbulb size={24} className="text-accent" />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight">Novel Project Ideas</h2>
        </div>
        
        <div className="flex flex-col gap-8">
          {report.novelProjectIdeas.map((idea, idx) => {
            const colorClass = colors[idea.type];
            const bgClass = bgColors[idea.type];
            const barClass = barColors[idea.type];
            
            const difficultyWidth = idea.difficultyLevel === 'Hard' ? '100%' : idea.difficultyLevel === 'Medium' ? '66%' : '33%';
            const impactWidth = idea.estimatedImpact === 'High' ? '100%' : idea.estimatedImpact === 'Medium' ? '66%' : '33%';

            return (
              <motion.div variants={item} key={idx} className={`glass-card p-8 border-l-[6px] relative overflow-hidden`} style={{ borderLeftColor: barClass.replace('bg-[', '').replace(']', '') }}>
                
                <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/3 pointer-events-none" style={{ backgroundColor: barClass.replace('bg-[', '').replace(']', '') }} />
                
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
                  <h3 className="text-2xl font-bold">{idea.title}</h3>
                  <span className={`px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider border ${colorClass} ${bgClass}`}>
                    {idea.type}
                  </span>
                </div>
                
                <p className="text-[15px] leading-relaxed text-text/90 mb-8">{idea.description}</p>
                
                <div className="bg-surface/50 p-5 rounded-xl border border-border mb-8">
                  <div className="text-xs font-bold uppercase tracking-wider text-muted mb-2">Why this gap exists</div>
                  <div className="text-sm leading-relaxed">{idea.whyItExists}</div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 bg-background rounded-xl p-6 border border-border">
                  
                  {/* Metrics */}
                  <div className="space-y-4">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-muted mb-1.5 flex justify-between">
                        <span>Difficulty</span>
                        <span className="text-text">{idea.difficultyLevel}</span>
                      </div>
                      <div className="h-1.5 w-full bg-surface rounded-full overflow-hidden">
                        <div className={`h-full ${barClass}`} style={{ width: difficultyWidth }} />
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-muted mb-1.5 flex justify-between">
                        <span>Impact</span>
                        <span className="text-text">{idea.estimatedImpact}</span>
                      </div>
                      <div className="h-1.5 w-full bg-surface rounded-full overflow-hidden">
                        <div className={`h-full ${barClass}`} style={{ width: impactWidth }} />
                      </div>
                    </div>
                  </div>

                  {/* Suggestion Lists */}
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-muted mb-3 flex items-center gap-1"><Database size={12}/> Datasets</div>
                    <div className="flex flex-wrap gap-2">
                      {idea.suggestedDatasets.map(d => <span key={d} className="text-xs font-medium bg-surface px-2 py-1 rounded-md border border-border">{d}</span>)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-muted mb-3 flex items-center gap-1"><Target size={12}/> Benchmarks</div>
                    <div className="flex flex-wrap gap-2">
                      {idea.suggestedBenchmarks.map(b => <span key={b} className="text-xs font-medium bg-surface px-2 py-1 rounded-md border border-border">{b}</span>)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-muted mb-3 flex items-center gap-1"><Activity size={12}/> Models</div>
                    <div className="flex flex-wrap gap-2">
                      {idea.suggestedModels.map(m => <span key={m} className="text-xs font-medium bg-surface px-2 py-1 rounded-md border border-border">{m}</span>)}
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

// Inline Lucide icon for Database since it was missing from imports
const Database = ({ size, className }: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
  </svg>
);
