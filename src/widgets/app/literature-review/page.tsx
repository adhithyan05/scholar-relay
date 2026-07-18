'use client';

import { useState, useEffect } from 'react';
import { BookOpen, Copy, Download, FileText, ChevronDown, ChevronRight, Activity, TrendingUp, AlertTriangle, Lightbulb, Calendar, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLiteratureReview } from '../hooks/useLiteratureReview';
import { useSearchParams } from 'next/navigation';

export const dynamic = 'force-dynamic';

interface LiteratureReview {
  topic: string;
  executiveSummary: string;
  introduction: string;
  historicalBackground: string;
  recentAdvances: string;
  methodComparison: string;
  strengths: string;
  weaknesses: string;
  researchGaps: string;
  futureDirections: string;
  recommendedReading: { id: string; title: string; arxivUrl: string }[];
  references: { id: string; citation: string; pdfUrl: string }[];
}

export default function Page() {
  const searchParams = useSearchParams();
  const topicParam = searchParams.get('topic');
  const { data: review, loading, error, generate } = useLiteratureReview();
  
  const [topicInput, setTopicInput] = useState(topicParam || '');

  useEffect(() => {
    if (topicParam && !review && !loading && !error) {
      generate(topicParam);
    }
  }, [topicParam, review, loading, error, generate]);

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    'executive': true,
    'intro': true,
    'history': false,
    'recent': true,
    'methods': true,
    'sw': false,
    'gaps': true,
    'future': false,
    'recommended': true,
    'refs': true
  });

  if (!review && !loading && !error) {
    return (
      <div className="max-w-2xl mx-auto mt-20 p-10 glass-card text-center">
        <h2 className="text-3xl font-bold mb-4">Generate Literature Review</h2>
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
            Generate
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-muted space-y-4">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        <p className="animate-pulse">Generating Literature Review for "{topicInput}"…</p>
      </div>
    );
  }

  if (error || !review) {
    return <div className="text-red-500 p-6 text-center">Error: {error || 'Failed to load literature review.'}</div>;
  }

  const toggleSection = (id: string) => {
    setOpenSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const Section = ({ id, title, icon: Icon, content }: any) => {
    const open = openSections[id];
    return (
      <motion.div layout className="glass-card overflow-hidden">
        <div 
          onClick={() => toggleSection(id)}
          className={`px-6 py-4 flex items-center justify-between cursor-pointer transition-colors ${open ? 'bg-accent/5 border-b border-border' : 'hover:bg-surface-hover'}`}
        >
          <h3 className="m-0 text-base font-bold flex items-center gap-2 text-accent">
            <Icon size={18} /> {title}
          </h3>
          <div className="text-muted">
            {open ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="px-6 py-5 text-[15px] leading-relaxed text-text/90 whitespace-pre-wrap"
            >
              {content}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  };

  return (
    <div className="max-w-[1400px] mx-auto w-full flex flex-col lg:flex-row gap-8 pb-12">
      
      {/* Sidebar TOC */}
      <div className="lg:w-64 flex-shrink-0 flex flex-col gap-6 lg:sticky lg:top-8 h-fit">
        <div className="glass-card p-5">
          <h3 className="text-xs font-bold text-muted/60 uppercase tracking-wider mb-4">Table of Contents</h3>
          <div className="flex flex-col gap-1.5">
            {[
              ['executive', 'Executive Summary'],
              ['intro', 'Introduction'],
              ['history', 'Historical Background'],
              ['recent', 'Recent Advances'],
              ['methods', 'Methodology Comparison'],
              ['sw', 'Strengths & Weaknesses'],
              ['gaps', 'Research Gaps'],
              ['future', 'Future Directions'],
              ['recommended', 'Recommended Reading'],
              ['refs', 'References']
            ].map(([id, title]) => (
              <div 
                key={id} 
                onClick={() => toggleSection(id)}
                className={`text-[13px] px-3 py-2 rounded-lg cursor-pointer transition-all ${openSections[id] ? 'bg-accent/10 text-accent font-semibold' : 'text-muted hover:bg-surface-hover hover:text-text'}`}
              >
                {title}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-surface hover:bg-surface-hover text-text font-medium text-sm transition-colors">
            <Copy size={16} /> Copy Markdown
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-surface hover:bg-surface-hover text-text font-medium text-sm transition-colors">
            <FileText size={16} /> Export .md
          </button>
          <button className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white font-semibold text-sm transition-colors shadow-lg shadow-accent/20">
            <Download size={16} /> Export PDF
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col gap-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-4">
            <Sparkles size={14} /> Comprehensive Survey
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
            Literature Review:<br/>
            <span className="text-accent">{review.topic}</span>
          </h1>
        </motion.div>

        <Section id="executive" title="Executive Summary" icon={Activity} content={review.executiveSummary} />
        <Section id="intro" title="Introduction" icon={BookOpen} content={review.introduction} />
        <Section id="history" title="Historical Background" icon={Calendar} content={review.historicalBackground} />
        <Section id="recent" title="Recent Advances" icon={TrendingUp} content={review.recentAdvances} />
        <Section id="methods" title="Methodology Comparison" icon={Activity} content={review.methodComparison} />
        
        <Section id="sw" title="Strengths & Weaknesses" icon={AlertTriangle} content={
          <div className="space-y-4">
            <div>
              <div className="font-bold text-accent mb-2">Strengths</div>
              <div>{review.strengths}</div>
            </div>
            <div className="pt-4 border-t border-border">
              <div className="font-bold text-accent mb-2">Weaknesses</div>
              <div>{review.weaknesses}</div>
            </div>
          </div>
        } />
        
        <Section id="gaps" title="Research Gaps" icon={AlertTriangle} content={review.researchGaps} />
        <Section id="future" title="Future Directions" icon={Lightbulb} content={review.futureDirections} />
        
        <Section id="recommended" title="Recommended Reading" icon={BookOpen} content={
          <div className="flex flex-col gap-3">
            {review.recommendedReading.map((r: any) => (
              <a key={r.id} href={r.arxivUrl} target="_blank" rel="noopener noreferrer" className="block p-4 rounded-xl bg-surface border border-border hover:border-accent/50 hover:bg-surface-hover transition-all">
                <div className="font-semibold text-text mb-1">{r.title}</div>
                <div className="text-xs font-semibold text-accent flex items-center gap-1">Read on arXiv <ChevronRight size={14}/></div>
              </a>
            ))}
          </div>
        } />

        <Section id="refs" title="References" icon={FileText} content={
          <div className="flex flex-col gap-3">
            {review.references.map((r: any, i: number) => (
              <div key={r.id} className="flex gap-4 p-4 rounded-xl bg-surface border border-border">
                <div className="font-bold text-accent">[{i + 1}]</div>
                <div>
                  <div className="text-sm font-medium mb-1">{r.citation}</div>
                  <a href={r.pdfUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-muted hover:text-text transition-colors">[PDF Download]</a>
                </div>
              </div>
            ))}
          </div>
        } />
      </div>
    </div>
  );
}
