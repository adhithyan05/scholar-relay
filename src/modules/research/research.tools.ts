import { ToolDecorator as Tool, Widget, ExecutionContext, z } from '@nitrostack/core';
import { ArxivService } from './services/arxiv.service.js';
import { PaperSummaryService } from './services/paper-summary.service.js';
import { LiteratureReviewService } from './services/literature-review.service.js';
import { ResearchGapService } from './services/research-gap.service.js';
import { ResearchSessionService } from './services/research-session.service.js';
import { PaperComparisonService } from './services/paper-comparison.service.js';

export class ResearchTools {
  @Tool({
    name: 'discover-papers',
    description:
      'Search the arXiv library for a research topic and return matching paper cards. Renders a browsable grid.',
    inputSchema: z.object({
      topic: z
        .string()
        .describe('The research topic or keywords to search for, e.g. "agentic AI"'),
      limit: z
        .number()
        .int()
        .min(1)
        .max(30)
        .optional()
        .describe('Maximum number of papers to return (default 12)')
    })
  })
  @Widget('paper-grid')
  async discoverPapers(input: { topic: string; limit?: number }, ctx: ExecutionContext) {
    ctx.logger.info('discover-papers', { topic: input.topic, limit: input.limit });
    const matches = await ArxivService.searchPapers(input.topic, input.limit ?? 12);
    ResearchSessionService.setCurrentTopic(input.topic);

    return {
      topic: input.topic,
      count: matches.length,
      papers: matches.map((p) => ({
        id: p.id,
        title: p.title,
        authors: p.authors,
        abstract: p.abstract,
        published: p.published,
        categories: p.categories,
        pdfUrl: p.pdfUrl,
        arxivUrl: p.arxivUrl
      }))
    };
  }

  @Tool({
    name: 'summarize-paper',
    description:
      'Summarize a single paper by its arXiv id into a structured summary. Use the id returned by discover-papers.',
    inputSchema: z.object({
      paperId: z
        .string()
        .describe('The arXiv id of the paper to summarize, e.g. "2401.12345"')
    })
  })
  @Widget('summary-view')
  async summarizePaper(input: { paperId: string }, ctx: ExecutionContext) {
    ctx.logger.info('summarize-paper: Paper selected', { paperId: input.paperId });
    
    try {
      ctx.logger.info('summarize-paper: Summary generation started', { paperId: input.paperId });
      const summarizedPaper = await PaperSummaryService.summarizePaper(input.paperId);
      ResearchSessionService.addSummary(summarizedPaper);
      ctx.logger.info('summarize-paper: Summary completed', { paperId: input.paperId });

      return {
        id: summarizedPaper.id,
        title: summarizedPaper.title,
        authors: summarizedPaper.authors,
        published: summarizedPaper.published,
        categories: summarizedPaper.categories,
        pdfUrl: summarizedPaper.pdfUrl,
        arxivUrl: summarizedPaper.arxivUrl,
        summary: summarizedPaper.summary
      };
    } catch (error: any) {
      ctx.logger.error('summarize-paper: Error', { paperId: input.paperId, error: error.message });
      throw new Error(`Failed to summarize paper "${input.paperId}": ${error.message}`);
    }
  }

  @Tool({
    name: 'generate-literature-review',
    description:
      'Generate a comprehensive AI literature review on a given topic by searching arXiv, summarizing top papers, and comparing them.',
    inputSchema: z.object({
      topic: z
        .string()
        .describe('The research topic for the literature review, e.g. "Agentic AI"')
    })
  })
  @Widget('literature-review')
  async generateLiteratureReview(input: { topic: string }, ctx: ExecutionContext) {
    try {
      const review = await LiteratureReviewService.generateLiteratureReview(input.topic, ctx.logger);
      ResearchSessionService.addLiteratureReview(review);
      return review;
    } catch (error: any) {
      ctx.logger.error('generate-literature-review: Error', { topic: input.topic, error: error.message });
      throw new Error(`Failed to generate literature review for "${input.topic}": ${error.message}`);
    }
  }

  @Tool({
    name: 'find-research-gaps',
    description:
      'Analyze the latest arXiv papers on a topic to identify under-explored areas, open problems, and novel project ideas.',
    inputSchema: z.object({
      topic: z
        .string()
        .describe('The research topic to analyze for gaps, e.g. "Reinforcement Learning"')
    })
  })
  @Widget('research-gap')
  async findResearchGaps(input: { topic: string }, ctx: ExecutionContext) {
    try {
      const report = await ResearchGapService.findResearchGaps(input.topic, ctx.logger);
      ResearchSessionService.addResearchGap(report);
      return report;
    } catch (error: any) {
      ctx.logger.error('find-research-gaps: Error', { topic: input.topic, error: error.message });
      throw new Error(`Failed to find research gaps for "${input.topic}": ${error.message}`);
    }
  }

  @Tool({
    name: 'get-current-session',
    description: 'Retrieve the entire persistent research session, including the current topic, summarized papers, literature reviews, gaps, notes, and saved papers. This opens the Research Workspace widget.',
    inputSchema: z.object({})
  })
  @Widget('workspace')
  async getCurrentSession(input: {}, ctx: ExecutionContext) {
    return ResearchSessionService.getCurrentSession();
  }

  @Tool({
    name: 'compare-papers',
    description: 'Compare 2-5 research papers side-by-side. Returns a structured JSON comparison matrix.',
    inputSchema: z.object({
      paperIds: z.array(z.string()).min(2).max(5).describe('Array of arXiv paper IDs to compare (min 2, max 5).')
    })
  })
  @Widget('paper-comparison')
  async comparePapers(input: { paperIds: string[] }, ctx: ExecutionContext) {
    const report = await PaperComparisonService.comparePapers(input.paperIds, ctx.logger);
    
    // Auto-sync with workspace
    ResearchSessionService.addComparison(report);
    
    return report;
  }

  @Tool({
    name: 'clear-session',
    description: 'Clear all data in the current research session, resetting it completely.',
    inputSchema: z.object({})
  })
  async clearSession(input: {}, ctx: ExecutionContext) {
    ResearchSessionService.clearSession();
    ctx.logger.info('clear-session: Session cleared');
    return { success: true, message: 'Research session cleared.' };
  }

  @Tool({
    name: 'save-paper',
    description: 'Save a paper to your persistent research session for later reading or reference.',
    inputSchema: z.object({
      id: z.string().describe('The arXiv id of the paper to save, e.g. "2401.12345"'),
      title: z.string().describe('The title of the paper'),
      arxivUrl: z.string().describe('The arXiv URL of the paper')
    })
  })
  async savePaper(input: { id: string; title: string; arxivUrl: string }, ctx: ExecutionContext) {
    ResearchSessionService.savePaper(input);
    ctx.logger.info('save-paper: Paper saved', { paperId: input.id });
    return { success: true, message: `Paper "${input.title}" saved successfully.` };
  }

  @Tool({
    name: 'add-note',
    description: 'Add a textual note to your persistent research session.',
    inputSchema: z.object({
      note: z.string().describe('The note content to save')
    })
  })
  async addNote(input: { note: string }, ctx: ExecutionContext) {
    ResearchSessionService.addNote(input.note);
    ctx.logger.info('add-note: Note added');
    return { success: true, message: 'Note added to session.' };
  }
}
