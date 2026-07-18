export class ArxivService {
    static async searchPapers(topic, limit = 12) {
        const url = `http://export.arxiv.org/api/query?search_query=all:${encodeURIComponent(topic)}&max_results=${limit}&sortBy=relevance&sortOrder=descending`;
        return this.fetchAndParse(url);
    }
    static async findPaperById(id) {
        // Clean ID in case it's a URL
        const cleanId = id.replace(/https?:\/\/arxiv\.org\/(abs|pdf)\//, '').replace(/\.pdf$/, '').split('v')[0];
        const url = `http://export.arxiv.org/api/query?id_list=${encodeURIComponent(cleanId)}`;
        const papers = await this.fetchAndParse(url);
        return papers.length > 0 ? papers[0] : null;
    }
    static async fetchAndParse(url) {
        const res = await fetch(url);
        if (!res.ok) {
            throw new Error(`Arxiv API error: ${res.status} ${res.statusText}`);
        }
        const xml = await res.text();
        return this.parseXml(xml);
    }
    static parseXml(xml) {
        const papers = [];
        // Basic regex parsing for <entry> blocks since arXiv Atom is simple and we want to avoid extra deps
        const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;
        let match;
        while ((match = entryRegex.exec(xml)) !== null) {
            const entryXml = match[1];
            const idMatch = entryXml.match(/<id>(.*?)<\/id>/);
            const titleMatch = entryXml.match(/<title>([\s\S]*?)<\/title>/);
            const abstractMatch = entryXml.match(/<summary>([\s\S]*?)<\/summary>/);
            const publishedMatch = entryXml.match(/<published>(.*?)<\/published>/);
            const authorRegex = /<author>\s*<name>(.*?)<\/name>\s*<\/author>/g;
            const authors = [];
            let authorMatch;
            while ((authorMatch = authorRegex.exec(entryXml)) !== null) {
                authors.push(authorMatch[1].trim());
            }
            const catRegex = /<category[^>]*term="(.*?)"/g;
            const categories = [];
            let catMatch;
            while ((catMatch = catRegex.exec(entryXml)) !== null) {
                categories.push(catMatch[1]);
            }
            const pdfMatch = entryXml.match(/<link[^>]*title="pdf"[^>]*href="(.*?)"/);
            const linkMatch = entryXml.match(/<link[^>]*href="(.*?)"[^>]*rel="alternate"/);
            if (idMatch && titleMatch) {
                // ID looks like http://arxiv.org/abs/2401.12345v1
                const rawId = idMatch[1].trim();
                const cleanId = rawId.split('/abs/').pop()?.split('v')[0] || rawId;
                papers.push({
                    id: cleanId,
                    title: titleMatch[1].replace(/\n/g, ' ').replace(/\s+/g, ' ').trim(),
                    authors: authors,
                    abstract: abstractMatch ? abstractMatch[1].replace(/\n/g, ' ').replace(/\s+/g, ' ').trim() : '',
                    published: publishedMatch ? publishedMatch[1].trim() : '',
                    categories: categories,
                    pdfUrl: pdfMatch ? pdfMatch[1] : `https://arxiv.org/pdf/${cleanId}.pdf`,
                    arxivUrl: linkMatch ? linkMatch[1] : `https://arxiv.org/abs/${cleanId}`
                });
            }
        }
        return papers;
    }
}
//# sourceMappingURL=arxiv.service.js.map