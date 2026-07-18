export interface Paper {
    id: string;
    title: string;
    authors: string[];
    year: number;
    venue: string;
    topics: string[];
    abstract: string;
    keyFindings: string[];
    citation: string;
    imageUrl: string;
}
export declare function loadPapers(): Paper[];
export declare function findPaperById(id: string): Paper | undefined;
/**
 * Score papers by how well they match a free-text topic query.
 * Matches against title, topics, abstract, and authors (case-insensitive).
 */
export declare function searchPapers(topic: string, limit?: number): Paper[];
//# sourceMappingURL=papers.data.d.ts.map