import { ArxivService } from './arxiv.service.js';
import { PaperSummaryService, SummarizedPaper } from './paper-summary.service.js';

export interface LiteratureReview {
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

export class LiteratureReviewService {
  static async generateLiteratureReview(
    topic: string,
    logger: any,
    mode: 'extractive' | 'ai' = 'extractive'
  ): Promise<LiteratureReview> {
    logger.info('generate-literature-review: Search started', { topic });
    const papers = await ArxivService.searchPapers(topic, 5);
    
    if (papers.length === 0) {
      throw new Error(`No papers found for topic "${topic}".`);
    }
    logger.info('generate-literature-review: Papers collected', { count: papers.length });

    const summaries: SummarizedPaper[] = [];
    for (const p of papers) {
      try {
        const summary = await PaperSummaryService.summarizePaper(p.id, mode);
        summaries.push(summary);
      } catch (err: any) {
        logger.warn(`generate-literature-review: Failed to summarize ${p.id}`, { error: err.message });
      }
    }

    if (summaries.length === 0) {
      throw new Error('Failed to generate summaries for the collected papers.');
    }
    logger.info('generate-literature-review: Summaries completed', { count: summaries.length });

    if (mode === 'ai') {
      return this.generateAiReview(topic, summaries, logger);
    }

    return this.generateExtractiveReview(topic, summaries, logger);
  }

  private static generateExtractiveReview(topic: string, summaries: SummarizedPaper[], logger: any): LiteratureReview {
    // Sort papers chronologically
    const sorted = [...summaries].sort((a, b) => new Date(a.published).getTime() - new Date(b.published).getTime());
    
    // Split into history vs recent
    const splitIndex = Math.max(1, Math.floor(sorted.length / 2));
    const historical = sorted.slice(0, splitIndex);
    const recent = sorted.slice(splitIndex);

    const formatBullet = (s: SummarizedPaper, text: string) => `• **${s.title}**\n  ${text}`;

    // Synthesize sections
    const executiveSummary = `This literature review surveys the current landscape of research concerning "${topic}". We analyzed ${summaries.length} key papers to identify primary methodologies, historical progression, and future research gaps.`;
    
    const introduction = `Research in "${topic}" has grown significantly. The fundamental challenge lies in addressing the core problems identified across multiple foundational works. This review compares recent methodologies and highlights strengths and limitations of current approaches in the field.`;

    const historicalBackground = historical.map(s => formatBullet(s, s.summary.executiveSummary)).join('\n\n');
    const recentAdvances = recent.length > 0 
      ? recent.map(s => formatBullet(s, s.summary.executiveSummary)).join('\n\n')
      : 'No recent advances collected.';

    const methodComparison = summaries.map(s => formatBullet(s, s.summary.methodology)).join('\n\n');
    logger.info('generate-literature-review: Comparison completed');

    const strengths = summaries.map(s => formatBullet(s, s.summary.strengths)).join('\n\n');
    const weaknesses = summaries.map(s => formatBullet(s, s.summary.limitations)).join('\n\n');
    
    const researchGaps = summaries.map(s => formatBullet(s, s.summary.researchProblem)).join('\n\n');
    logger.info('generate-literature-review: Research gaps found');

    const futureDirections = summaries.map(s => formatBullet(s, s.summary.futureWork)).join('\n\n');

    const recommendedReading = sorted.slice(-2).map(s => ({
      id: s.id,
      title: s.title,
      arxivUrl: s.arxivUrl
    }));

    const references = sorted.map(s => ({
      id: s.id,
      citation: `${s.authors[0] || 'Unknown'} et al. (${new Date(s.published).getFullYear() || 'n.d.'}). ${s.title}.`,
      pdfUrl: s.pdfUrl
    }));

    logger.info('generate-literature-review: Review generated');

    return {
      topic,
      executiveSummary,
      introduction,
      historicalBackground,
      recentAdvances,
      methodComparison,
      strengths,
      weaknesses,
      researchGaps,
      futureDirections,
      recommendedReading,
      references
    };
  }

  private static async generateAiReview(topic: string, summaries: SummarizedPaper[], logger: any): Promise<LiteratureReview> {
    // Future extension point for OpenAI / Claude
    throw new Error('AI review mode is not yet implemented.');
  }
}
