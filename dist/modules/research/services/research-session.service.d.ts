import { SummarizedPaper } from './paper-summary.service.js';
import { LiteratureReview } from './literature-review.service.js';
import { ResearchGapReport } from './research-gap.service.js';
import { ComparisonReport } from './paper-comparison.service.js';
export interface SavedPaper {
    id: string;
    title: string;
    arxivUrl: string;
}
export interface ResearchSession {
    currentTopic?: string;
    currentPaper?: SummarizedPaper;
    recentSummaries: SummarizedPaper[];
    generatedLiteratureReviews: LiteratureReview[];
    researchGaps: ResearchGapReport[];
    recentComparisons: ComparisonReport[];
    savedPapers: SavedPaper[];
    notes: string[];
}
export declare class ResearchSessionService {
    private static session;
    static getCurrentSession(): ResearchSession;
    static clearSession(): void;
    static setCurrentTopic(topic: string): void;
    static addSummary(paper: SummarizedPaper): void;
    static addLiteratureReview(review: LiteratureReview): void;
    static addResearchGap(gap: ResearchGapReport): void;
    static addComparison(report: ComparisonReport): void;
    static savePaper(paper: SavedPaper): void;
    static removePaper(id: string): void;
    static addNote(note: string): void;
}
//# sourceMappingURL=research-session.service.d.ts.map