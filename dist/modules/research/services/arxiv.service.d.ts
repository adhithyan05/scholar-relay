export interface ArxivPaper {
    id: string;
    title: string;
    authors: string[];
    abstract: string;
    published: string;
    categories: string[];
    pdfUrl: string;
    arxivUrl: string;
}
export declare class ArxivService {
    static searchPapers(topic: string, limit?: number): Promise<ArxivPaper[]>;
    static findPaperById(id: string): Promise<ArxivPaper | null>;
    private static fetchAndParse;
    private static parseXml;
}
//# sourceMappingURL=arxiv.service.d.ts.map