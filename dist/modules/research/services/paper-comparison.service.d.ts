import { SummarizedPaper } from './paper-summary.service.js';
export interface ComparisonReport {
    papers: SummarizedPaper[];
    comparison: {
        researchProblem: Record<string, string>;
        methodology: Record<string, string>;
        datasets: Record<string, string>;
        models: Record<string, string>;
        trainingStrategy: Record<string, string>;
        evaluationMetrics: Record<string, string>;
        results: Record<string, string>;
        strengths: Record<string, string>;
        weaknesses: Record<string, string>;
        limitations: Record<string, string>;
        futureWork: Record<string, string>;
        computationalCost: Record<string, string>;
        realWorldApplications: Record<string, string>;
        novelty: Record<string, string>;
        reproducibility: Record<string, string>;
    };
    overallRecommendation: {
        bestPaperForResearch: {
            id: string;
            reason: string;
        };
        bestPaperForIndustry: {
            id: string;
            reason: string;
        };
        bestPaperForImplementation: {
            id: string;
            reason: string;
        };
        bestPaperForBeginners: {
            id: string;
            reason: string;
        };
        bestOverallPaper: {
            id: string;
            reason: string;
        };
    };
    radarChartData: Record<string, Record<string, number>>;
}
export declare class PaperComparisonService {
    /**
     * Compare 2-5 papers.
     */
    static comparePapers(paperIds: string[], logger?: any, mode?: 'extractive' | 'ai'): Promise<ComparisonReport>;
    private static generateExtractiveComparison;
    private static generateAiComparison;
}
//# sourceMappingURL=paper-comparison.service.d.ts.map