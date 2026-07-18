'use client';

import { BookOpen, FileText, Bookmark, Target, CheckSquare, Search, Sparkles, TrendingUp, GitCompare } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWorkspace } from '../hooks/useWorkspace';

export const dynamic = 'force-dynamic';

interface SavedPaper {
  id: string;
  title: string;
  arxivUrl: string;
}

interface ResearchSession {
  currentTopic?: string;
  currentPaper?: any;
  recentSummaries: any[];
  generatedLiteratureReviews: any[];
  researchGaps: any[];
  recentComparisons: any[];
  savedPapers: SavedPaper[];
  notes: string[];
}

export default function Page() {
  const { data: session, loading, error } = useWorkspace();

  if (loading || (!session && !error)) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-muted space-y-4">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        <p className="animate-pulse">Loading Workspace…</p>
      </div>
    );
  }

  if (error || !session) {
    return <div className="text-red-500 p-6 text-center">Failed to load workspace session: {error}</div>;
  }

  const SectionTitle = ({ title, icon: Icon }: any) => (
    <h2 className="text-lg font-bold flex items-center gap-2 mb-4 text-text">
      <Icon size={18} className="text-accent" /> {title}
    </h2>
  );

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const item: any = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <div className="max-w-[1400px] mx-auto w-full">
      
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 p-10 glass-card bg-gradient-to-br from-surface to-background border-l-4 border-l-accent relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-4">
              <Sparkles size={14} /> Active Session
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight mb-2">Research Dashboard</h1>
            <p className="text-muted text-lg">
              Currently exploring: <strong className="text-accent">{session.currentTopic || 'No Active Topic'}</strong>
            </p>
          </div>
          
          <div className="flex bg-surface border border-border rounded-xl overflow-hidden w-full md:w-96 shadow-inner">
            <div className="pl-4 flex items-center text-muted">
              <Search size={18} />
            </div>
            <input 
              type="text" 
              placeholder="Ask Scholar Relay..." 
              className="w-full bg-transparent border-none outline-none py-3 px-3 text-sm text-text placeholder-muted"
            />
          </div>
        </div>
      </motion.div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 xl:grid-cols-3 gap-6"
      >
        {/* Main Column */}
        <div className="xl:col-span-2 space-y-6">
          
          <motion.div variants={item} className="glass-card p-6">
            <SectionTitle title="Current Paper Focus" icon={BookOpen} />
            {session.currentPaper ? (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold">{session.currentPaper.title}</h3>
                  <p className="text-sm text-muted mt-1">{(session.currentPaper.authors || []).join(', ')}</p>
                </div>
                <div className="bg-surface/50 p-5 rounded-xl border border-border text-sm leading-relaxed text-text/90">
                  {session.currentPaper.summary?.executiveSummary || 'No summary available.'}
                </div>
              </div>
            ) : (
              <div className="py-8 text-center text-muted border border-dashed border-border rounded-xl bg-surface/30">
                No paper currently selected.
              </div>
            )}
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div variants={item} className="glass-card p-6">
              <SectionTitle title="Literature Reviews" icon={FileText} />
              {session.generatedLiteratureReviews.length > 0 ? (
                <div className="space-y-3">
                  {session.generatedLiteratureReviews.map((rev, i) => (
                    <div key={i} className="bg-surface hover:bg-surface-hover transition-colors p-4 rounded-xl border border-border cursor-pointer">
                      <div className="font-semibold text-accent mb-1">{rev.topic}</div>
                      <div className="text-sm text-muted line-clamp-2">{rev.executiveSummary}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-6 text-center text-sm text-muted bg-surface/30 rounded-xl border border-dashed border-border">No reviews generated.</div>
              )}
            </motion.div>

            <motion.div variants={item} className="glass-card p-6">
              <SectionTitle title="Identified Research Gaps" icon={Target} />
              {session.researchGaps.length > 0 ? (
                <div className="space-y-3">
                  {session.researchGaps.map((gap, i) => (
                    <div key={i} className="bg-surface hover:bg-surface-hover transition-colors p-4 rounded-xl border border-border cursor-pointer flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-accent mb-1">{gap.topic}</div>
                        <div className="text-sm text-muted">{gap.novelProjectIdeas?.length || 0} novel ideas identified</div>
                      </div>
                      <TrendingUp size={18} className="text-muted" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-6 text-center text-sm text-muted bg-surface/30 rounded-xl border border-dashed border-border">No gaps identified.</div>
              )}
            </motion.div>
          </div>

          <motion.div variants={item} className="glass-card p-6">
            <SectionTitle title="Recent Paper Comparisons" icon={GitCompare} />
            {session.recentComparisons && session.recentComparisons.length > 0 ? (
              <div className="space-y-3">
                {session.recentComparisons.map((comp, i) => (
                  <div key={i} className="bg-surface hover:bg-surface-hover transition-colors p-4 rounded-xl border border-border cursor-pointer flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-accent mb-1">Comparison Matrix</div>
                      <div className="text-sm text-muted flex gap-2 items-center">
                        <span className="font-medium text-text">{comp.papers.length} Papers Compared</span>
                        <span>•</span>
                        <span className="line-clamp-1">{comp.papers.map((p:any) => p.title).join(', ')}</span>
                      </div>
                    </div>
                    <GitCompare size={18} className="text-muted shrink-0 ml-4" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-6 text-center text-sm text-muted bg-surface/30 rounded-xl border border-dashed border-border">No comparisons generated.</div>
            )}
          </motion.div>

        </div>

        {/* Sidebar */}
        <div className="space-y-6 xl:col-span-1">
          
          <motion.div variants={item} className="glass-card p-6">
            <SectionTitle title="Saved Papers" icon={Bookmark} />
            {session.savedPapers.length > 0 ? (
              <div className="space-y-3">
                {session.savedPapers.map((p, i) => (
                  <a key={i} href={p.arxivUrl} target="_blank" rel="noopener noreferrer" className="group block bg-surface hover:bg-surface-hover transition-colors p-4 rounded-xl border border-border">
                    <div className="font-medium text-sm mb-2 group-hover:text-accent transition-colors">{p.title}</div>
                    <div className="text-xs font-semibold text-accent">View on arXiv &rarr;</div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="py-6 text-center text-sm text-muted bg-surface/30 rounded-xl border border-dashed border-border">No saved papers.</div>
            )}
          </motion.div>

          <motion.div variants={item} className="glass-card p-6">
            <SectionTitle title="Session Notes" icon={CheckSquare} />
            {session.notes.length > 0 ? (
              <div className="space-y-3">
                {session.notes.map((n, i) => (
                  <div key={i} className="bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/20 p-4 rounded-xl text-sm leading-relaxed">
                    {n}
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-6 text-center text-sm text-muted bg-surface/30 rounded-xl border border-dashed border-border">No notes added.</div>
            )}
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
}
