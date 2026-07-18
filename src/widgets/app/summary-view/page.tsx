'use client';

import { BookOpen, Users, Calendar, ExternalLink, ArrowRight, Activity, Target, Zap, TrendingUp, AlertTriangle, Lightbulb, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSummary } from '../hooks/useSummary';
import { useSearchParams } from 'next/navigation';

export const dynamic = 'force-dynamic';

interface PaperSummary {
  executiveSummary: string;
  researchProblem: string;
  methodology: string;
  keyContributions: string;
  experimentalResults: string | null;
  strengths: string;
  limitations: string;
  futureWork: string;
  suggestedReading: string;
}

interface SummarizedPaper {
  id: string;
  title: string;
  authors: string[];
  published: string;
  categories: string[];
  pdfUrl: string;
  arxivUrl: string;
  summary: PaperSummary;
}

export default function Page() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const { data: paper, loading, error } = useSummary(id);

  if (!id) {
    return <div className="text-muted p-6 text-center">No paper ID provided. Please select a paper from the search results.</div>;
  }

  if (loading || (!paper && !error)) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-muted space-y-4">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        <p className="animate-pulse">Generating Summary for {id}…</p>
      </div>
    );
  }

  if (error || !paper) {
    return <div className="text-red-500 p-6 text-center">Failed to generate summary: {error || 'Paper not found'}</div>;
  }

  const year = new Date(paper.published).getFullYear() || 'N/A';

  const Section = ({ title, icon: Icon, content, delay = 0 }: any) => {
    if (!content) return null;
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.5, ease: 'easeOut' }}
        className="glass-card p-6 border-l-4 hover:border-l-accent transition-colors"
      >
        <h3 className="flex items-center gap-2 text-lg font-bold text-accent mb-3">
          <Icon size={18} /> {title}
        </h3>
        <p className="text-[15px] leading-relaxed text-text/90 whitespace-pre-wrap">{content}</p>
      </motion.div>
    );
  };

  return (
    <div className="max-w-[900px] mx-auto w-full pb-12">
      
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-4">
          <Sparkles size={14} /> AI Paper Summary
        </div>
        
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-snug mb-4">
          {paper.title}
        </h1>
        
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted font-medium mb-6">
          <div className="flex items-center gap-1.5"><Users size={16} className="text-accent/70" /> {(paper.authors ?? []).join(', ')}</div>
          <div className="flex items-center gap-1.5"><Calendar size={16} className="text-accent/70" /> {year}</div>
          <div className="flex items-center gap-1.5"><BookOpen size={16} className="text-accent/70" /> {paper.categories.join(', ')}</div>
        </div>

        <div className="flex flex-wrap gap-3">
          {paper.pdfUrl && (
            <a href={paper.pdfUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-accent-hover text-white rounded-lg font-semibold transition-colors shadow-lg shadow-accent/20">
              <ExternalLink size={16} /> View Original PDF
            </a>
          )}
          {paper.arxivUrl && (
            <a href={paper.arxivUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-surface hover:bg-surface-hover border border-border text-text rounded-lg font-medium transition-colors">
              <ExternalLink size={16} /> arXiv Page
            </a>
          )}
        </div>
      </motion.div>

      {/* Content grid */}
      <div className="space-y-6">
        <Section title="Executive Summary" icon={Activity} content={paper.summary.executiveSummary} delay={0.1} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Section title="Research Problem" icon={Target} content={paper.summary.researchProblem} delay={0.2} />
          <Section title="Methodology" icon={Zap} content={paper.summary.methodology} delay={0.3} />
        </div>

        <Section title="Key Contributions" icon={TrendingUp} content={paper.summary.keyContributions} delay={0.4} />
        <Section title="Experimental Results" icon={Activity} content={paper.summary.experimentalResults} delay={0.5} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Section title="Strengths" icon={ArrowRight} content={paper.summary.strengths} delay={0.6} />
          <Section title="Limitations" icon={AlertTriangle} content={paper.summary.limitations} delay={0.7} />
        </div>

        <Section title="Future Work" icon={Lightbulb} content={paper.summary.futureWork} delay={0.8} />
        <Section title="Suggested Reading" icon={BookOpen} content={paper.summary.suggestedReading} delay={0.9} />
      </div>

    </div>
  );
}
