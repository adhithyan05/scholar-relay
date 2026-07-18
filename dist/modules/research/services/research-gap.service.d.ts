export interface ProjectIdea {
    title: string;
    description: string;
    type: 'Emerging Opportunity' | 'Needs More Evidence' | 'Major Open Problem';
    whyItExists: string;
    difficultyLevel: 'Easy' | 'Medium' | 'Hard';
    estimatedImpact: 'Low' | 'Medium' | 'High';
    suggestedDatasets: string[];
    suggestedBenchmarks: string[];
    suggestedModels: string[];
    possibleApplications: string[];
}
export interface ResearchGapReport {
    topic: string;
    executiveSummary: string;
    currentResearchLandscape: string;
    wellExploredAreas: string[];
    underExploredAreas: string[];
    openProblems: string[];
    commonLimitations: string[];
    futureResearchDirections: string[];
    novelProjectIdeas: ProjectIdea[];
    recommendedPapers: {
        id: string;
        title: string;
        arxivUrl: string;
    }[];
}
export declare class ResearchGapService {
    static findResearchGaps(topic: string, logger: any, mode?: 'extractive' | 'ai'): Promise<ResearchGapReport>;
    private static generateExtractiveGapReport;
    private static generateAiResearchGap;
}
//# sourceMappingURL=research-gap.service.d.ts.map