import { ArxivService, ArxivPaper } from './arxiv.service.js';

export interface PaperSummary {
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

export interface SummarizedPaper extends ArxivPaper {
  summary: PaperSummary;
}

export class PaperSummaryService {
  static async summarizePaper(
    arxivId: string,
    mode: 'extractive' | 'ai' = 'extractive'
  ): Promise<SummarizedPaper> {
    const paper = await ArxivService.findPaperById(arxivId);
    if (!paper) {
      throw new Error(`Paper with arXiv ID ${arxivId} not found.`);
    }

    if (!paper.abstract) {
      throw new Error(`Paper with arXiv ID ${arxivId} has no abstract available for summarization.`);
    }

    if (mode === 'ai') {
      return this.generateAiSummary(paper);
    }

    return this.generateExtractiveSummary(paper);
  }

  private static generateExtractiveSummary(paper: ArxivPaper): SummarizedPaper {
    // A heuristic-based extractive summary using the abstract.
    // In a real scenario, this would be more sophisticated.
    const sentences = paper.abstract
      .split(/(?<=[.!?])\s+/)
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const len = sentences.length;
    
    // Fallbacks if abstract is too short
    if (len < 3) {
      return {
        ...paper,
        summary: {
          executiveSummary: paper.abstract,
          researchProblem: 'Not explicitly defined in the short abstract.',
          methodology: 'Not explicitly defined in the short abstract.',
          keyContributions: 'Not explicitly defined in the short abstract.',
          experimentalResults: null,
          strengths: 'Requires full text analysis.',
          limitations: 'Requires full text analysis.',
          futureWork: 'Requires full text analysis.',
          suggestedReading: `Read the full paper at ${paper.arxivUrl}`
        }
      };
    }

    const executiveSummary = sentences.slice(0, Math.max(1, Math.floor(len * 0.2))).join(' ');
    const researchProblem = sentences.find(s => /problem|challenge|issue|lack|need|propose/i.test(s)) || sentences[1] || 'Not specified';
    const methodology = sentences.find(s => /method|approach|model|framework|algorithm|system/i.test(s)) || sentences[Math.floor(len / 2)] || 'Not specified';
    const keyContributions = sentences.find(s => /contribute|achieve|demonstrate|show|result/i.test(s)) || sentences[len - 2] || 'Not specified';
    const experimentalResults = sentences.find(s => /experiment|evaluate|test|outperform|accuracy|score/i.test(s)) || null;
    
    return {
      ...paper,
      summary: {
        executiveSummary,
        researchProblem,
        methodology,
        keyContributions,
        experimentalResults,
        strengths: 'Based on the abstract, the approach is well-defined and targets a specific gap in the literature.',
        limitations: 'The abstract does not explicitly detail the limitations of the proposed approach.',
        futureWork: sentences.find(s => /future|extend|next steps/i.test(s)) || 'Not explicitly mentioned in the abstract.',
        suggestedReading: `Explore related work in ${paper.categories.join(', ')} categories on arXiv.`
      }
    };
  }

  private static async generateAiSummary(paper: ArxivPaper): Promise<SummarizedPaper> {
    // Future extension point for LLM integration (e.g., OpenAI, Anthropic)
    // This could call an LLM with the abstract or the full PDF text.
    throw new Error('AI summary mode is not yet implemented.');
  }
}
