import { ExecutionContext } from '@nitrostack/core';
export declare class ResearchTools {
    discoverPapers(input: {
        topic: string;
        limit?: number;
    }, ctx: ExecutionContext): Promise<{
        topic: string;
        count: number;
        papers: {
            id: string;
            title: string;
            authors: string[];
            abstract: string;
            published: string;
            categories: string[];
            pdfUrl: string;
            arxivUrl: string;
        }[];
    }>;
    summarizePaper(input: {
        paperId: string;
    }, ctx: ExecutionContext): Promise<{
        id: string;
        title: string;
        authors: string[];
        published: string;
        categories: string[];
        pdfUrl: string;
        arxivUrl: string;
        summary: import("./services/paper-summary.service.js").PaperSummary;
    }>;
    generateLiteratureReview(input: {
        topic: string;
    }, ctx: ExecutionContext): Promise<import("./services/literature-review.service.js").LiteratureReview>;
    findResearchGaps(input: {
        topic: string;
    }, ctx: ExecutionContext): Promise<import("./services/research-gap.service.js").ResearchGapReport>;
    getCurrentSession(input: {}, ctx: ExecutionContext): Promise<import("./services/research-session.service.js").ResearchSession>;
    comparePapers(input: {
        paperIds: string[];
    }, ctx: ExecutionContext): Promise<import("./services/paper-comparison.service.js").ComparisonReport>;
    clearSession(input: {}, ctx: ExecutionContext): Promise<{
        success: boolean;
        message: string;
    }>;
    savePaper(input: {
        id: string;
        title: string;
        arxivUrl: string;
    }, ctx: ExecutionContext): Promise<{
        success: boolean;
        message: string;
    }>;
    addNote(input: {
        note: string;
    }, ctx: ExecutionContext): Promise<{
        success: boolean;
        message: string;
    }>;
}
//# sourceMappingURL=research.tools.d.ts.map