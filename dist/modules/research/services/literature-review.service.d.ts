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
    recommendedReading: {
        id: string;
        title: string;
        arxivUrl: string;
    }[];
    references: {
        id: string;
        citation: string;
        pdfUrl: string;
    }[];
}
export declare class LiteratureReviewService {
    static generateLiteratureReview(topic: string, logger: any, mode?: 'extractive' | 'ai'): Promise<LiteratureReview>;
    private static generateExtractiveReview;
    private static generateAiReview;
}
//# sourceMappingURL=literature-review.service.d.ts.map