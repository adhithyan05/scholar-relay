'use client';

import { BookOpen, Users, Calendar, ExternalLink, Sparkles, Bookmark, GitCompare } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSearch } from '../hooks/useSearch';
import { useSearchParams, useRouter } from 'next/navigation';

export const dynamic = 'force-dynamic';

interface Paper {
  id: string;
  title: string;
  authors: string[];
  abstract: string;
  published: string;
  categories: string[];
  pdfUrl: string;
  arxivUrl: string;
}

interface DiscoverData {
  topic: string;
  count: number;
  papers: Paper[];
}

function initials(title: string): string {
  return title.split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('');
}

export default function Page() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const topic = searchParams.get('topic') || 'Agentic AI'; // Default topic if none provided
  const { data, loading, error } = useSearch(topic);

  if (loading || (!data && !error)) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-muted space-y-4">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        <p className="animate-pulse">Searching arXiv for "{topic}"…</p>
      </div>
    );
  }

  if (error) {
    return <div className="text-red-500 p-6">Error: {error}</div>;
  }

  const papers: Paper[] = data?.papers ?? [];

  if (papers.length === 0) {
    return (
      <div className="glass-card p-12 flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-surface flex items-center justify-center">
          <BookOpen size={32} className="text-muted" />
        </div>
        <h3 className="text-xl font-bold text-text">No results found</h3>
        <p className="text-muted">We couldn't find any papers matching "{topic}". Try different keywords.</p>
      </div>
    );
  }

  const handleSummarize = (paper: Paper) => {
    router.push(`/summary-view?id=${encodeURIComponent(paper.id)}`);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item: any = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <div className="max-w-[1400px] mx-auto w-full">
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-4">
          <Sparkles size={14} /> Search Results
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-3">
          Papers on <span className="text-accent">"{topic}"</span>
        </h1>
        <p className="text-muted text-lg">
          Found {data?.count || 0} result{data?.count === 1 ? '' : 's'} · Select a paper to generate an AI summary
        </p>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {papers.map((paper) => {
          const year = new Date(paper.published).getFullYear() || 'N/A';
          return (
            <motion.div
              variants={item}
              key={paper.id}
              className="group relative flex flex-col glass-card overflow-hidden hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/5 transition-all duration-300"
            >
              {/* Card Banner */}
              <div 
                onClick={() => handleSummarize(paper)}
                className="relative h-40 bg-surface flex items-center justify-center cursor-pointer overflow-hidden group-hover:bg-surface-hover transition-colors"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent" />
                <span className="text-5xl font-black text-accent/20 group-hover:scale-110 group-hover:text-accent/30 transition-all duration-500">
                  {initials(paper.title)}
                </span>
                
                {/* Floating Action Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-sm">
                  <div className="flex items-center gap-2 bg-accent text-white px-5 py-2.5 rounded-full font-semibold shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <Sparkles size={16} /> Summarize
                  </div>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-5 flex flex-col flex-1 gap-4">
                
                {/* Categories */}
                <div className="flex flex-wrap gap-2">
                  {paper.categories.slice(0, 3).map(cat => (
                    <span key={cat} className="px-2 py-0.5 rounded-md bg-surface text-muted text-xs font-medium border border-border">
                      {cat}
                    </span>
                  ))}
                </div>

                <h3 
                  onClick={() => handleSummarize(paper)}
                  className="font-bold text-[15px] leading-snug cursor-pointer group-hover:text-accent transition-colors line-clamp-3"
                  title={paper.title}
                >
                  {paper.title}
                </h3>

                <div className="flex-1 space-y-3 mt-1">
                  <div className="flex items-start gap-2.5 text-sm text-muted">
                    <Users size={16} className="shrink-0 mt-0.5 text-accent/70" />
                    <span className="line-clamp-2 leading-relaxed">
                      {(paper.authors ?? []).join(', ')}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 text-sm text-muted">
                    <Calendar size={16} className="shrink-0 text-accent/70" />
                    <span>Published {year}</span>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="pt-4 mt-2 border-t border-border flex items-center justify-between">
                  <div className="flex gap-3">
                    {paper.pdfUrl && (
                      <a href={paper.pdfUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-hover transition-colors" onClick={(e) => e.stopPropagation()}>
                        <ExternalLink size={14} /> PDF
                      </a>
                    )}
                    {paper.arxivUrl && (
                      <a href={paper.arxivUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-medium text-muted hover:text-text transition-colors" onClick={(e) => e.stopPropagation()}>
                        <ExternalLink size={14} /> arXiv
                      </a>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="p-2 rounded-lg hover:bg-surface text-muted hover:text-accent transition-colors" title="Save Paper" onClick={(e) => e.stopPropagation()}>
                      <Bookmark size={16} />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-surface text-muted hover:text-accent transition-colors" title="Compare" onClick={(e) => e.stopPropagation()}>
                      <GitCompare size={16} />
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
