import { ArxivPaper } from './arxiv.service.js';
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
export declare class PaperSummaryService {
    static summarizePaper(arxivId: string, mode?: 'extractive' | 'ai'): Promise<SummarizedPaper>;
    private static generateExtractiveSummary;
    private static generateAiSummary;
}
//# sourceMappingURL=paper-summary.service.d.ts.map