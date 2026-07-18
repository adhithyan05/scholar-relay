import { ExecutionContext } from '@nitrostack/core';
interface FlaggedClaim {
    claim: string;
    status: 'unsupported' | 'weakly-supported' | 'contradicted';
    reason: string;
    suggestedSources: {
        id: string;
        citation: string;
    }[];
}
export declare class IntegrityTools {
    checkCitations(input: {
        paragraph: string;
    }, ctx: ExecutionContext): Promise<{
        totalClaims: number;
        flaggedCount: number;
        verdict: string;
        flagged: FlaggedClaim[];
    }>;
    readinessReport(input: {
        paperIds: string[];
    }, ctx: ExecutionContext): Promise<{
        totalEntries: number;
        resolvedCount: number;
        missingCount: number;
        readinessPercent: number;
        status: string;
        resolved: {
            id: string;
            title: string;
            citation: string;
            categories: string[];
        }[];
        missing: string[];
        topicCoverage: Record<string, number>;
    }>;
}
export {};
//# sourceMappingURL=integrity.tools.d.ts.map