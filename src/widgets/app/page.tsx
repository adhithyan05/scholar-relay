'use client';

import { useState } from 'react';
import { Search, FileText, Target, GitCompare, Bookmark, ArrowRight, Sparkles, Network, Fingerprint, Activity, BookOpen, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

export const dynamic = 'force-dynamic';

const features = [
  {
    title: 'Search Papers',
    description: 'Find relevant research papers from arXiv instantly.',
    icon: Search,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
    border: 'hover:border-blue-500/50',
  },
  {
    title: 'Literature Review',
    description: 'Generate comprehensive academic surveys in seconds.',
    icon: FileText,
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
    border: 'hover:border-emerald-500/50',
  },
  {
    title: 'Research Gap Finder',
    description: 'Discover unexplored ideas and novel project concepts.',
    icon: Target,
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
    border: 'hover:border-amber-500/50',
  },
  {
    title: 'Paper Comparison',
    description: 'Compare methodologies, datasets, and results side-by-side.',
    icon: GitCompare,
    color: 'text-rose-500',
    bg: 'bg-rose-500/10',
    border: 'hover:border-rose-500/50',
  },
  {
    title: 'Workspace',
    description: 'Access your saved papers and recent research sessions.',
    icon: Bookmark,
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/10',
    border: 'hover:border-indigo-500/50',
  }
];

const trendingTopics = [
  { name: 'Agentic AI', icon: Network },
  { name: 'Vision Transformers', icon: Layers },
  { name: 'RAG', icon: BookOpen },
  { name: 'Medical AI', icon: Activity },
  { name: 'Cybersecurity', icon: Fingerprint },
];

import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const item: any = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <div className="max-w-[1200px] mx-auto w-full flex flex-col gap-12 pb-16">
      
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.6 }}
        className="relative mt-8"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-accent/20 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface border border-border text-text text-sm font-medium shadow-sm">
            <Sparkles size={16} className="text-accent" /> Scholar Relay v1.0
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight">
            Your Personal <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-rose-400">
              AI Research Assistant
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted leading-relaxed max-w-2xl">
            Discover, summarize, and compare academic papers instantly. 
            Accelerate your literature reviews and uncover hidden research gaps with intelligent automation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full max-w-xl mx-auto">
            <input 
              type="text" 
              placeholder="Enter a research topic..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && router.push(`/paper-grid?topic=${encodeURIComponent(searchQuery)}`)}
              className="flex-1 bg-surface border border-border rounded-xl px-6 py-4 text-text outline-none focus:border-accent transition-colors shadow-sm text-lg"
            />
            <button 
              onClick={() => router.push(`/paper-grid?topic=${encodeURIComponent(searchQuery || 'Agentic AI')}`)}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-accent hover:bg-accent-hover text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-accent/25 hover:scale-105 active:scale-95"
            >
              Search <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Features Grid */}
      <motion.div variants={container} initial="hidden" animate="show" className="mt-8">
        <div className="flex items-center gap-3 mb-6 px-2">
          <h2 className="text-2xl font-bold tracking-tight">Capabilities</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => (
            <motion.div 
              variants={item} 
              key={idx} 
              className={`glass-card p-6 flex flex-col gap-4 border border-border transition-all duration-300 cursor-pointer ${feat.border} hover:-translate-y-1 hover:shadow-xl`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${feat.bg}`}>
                <feat.icon size={24} className={feat.color} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-text">{feat.title}</h3>
                <p className="text-[15px] text-muted leading-relaxed">{feat.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Trending Topics / Quick Start */}
      <motion.div variants={container} initial="hidden" animate="show" className="mt-8">
        <div className="flex items-center justify-between mb-6 px-2">
          <h2 className="text-2xl font-bold tracking-tight">Trending Topics</h2>
        </div>
        
        <div className="flex flex-wrap gap-4">
          {trendingTopics.map((topic, idx) => (
            <motion.div 
              variants={item}
              key={idx}
              className="flex items-center gap-3 px-6 py-4 rounded-xl bg-surface border border-border hover:border-accent hover:bg-surface-hover cursor-pointer transition-all hover:scale-105 group"
            >
              <topic.icon size={20} className="text-muted group-hover:text-accent transition-colors" />
              <span className="font-semibold text-text group-hover:text-accent transition-colors">{topic.name}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

    </div>
  );
}
