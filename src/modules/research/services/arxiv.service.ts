export interface ArxivPaper {
  id: string;          // e.g. "2401.12345"
  title: string;
  authors: string[];
  abstract: string;
  published: string;   // ISO date
  categories: string[];
  pdfUrl: string;      // https://arxiv.org/pdf/2401.12345
  arxivUrl: string;    // https://arxiv.org/abs/2401.12345
}

export class ArxivService {
  static async searchPapers(topic: string, limit = 12): Promise<ArxivPaper[]> {
    const url = `http://export.arxiv.org/api/query?search_query=all:${encodeURIComponent(topic)}&max_results=${limit}&sortBy=relevance&sortOrder=descending`;
    return this.fetchAndParse(url);
  }

  static async findPaperById(id: string): Promise<ArxivPaper | null> {
    // Clean ID in case it's a URL
    const cleanId = id.replace(/https?:\/\/arxiv\.org\/(abs|pdf)\//, '').replace(/\.pdf$/, '').split('v')[0];
    const url = `http://export.arxiv.org/api/query?id_list=${encodeURIComponent(cleanId)}`;
    const papers = await this.fetchAndParse(url);
    return papers.length > 0 ? papers[0] : null;
  }

  private static async fetchAndParse(url: string): Promise<ArxivPaper[]> {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Arxiv API error: ${res.status} ${res.statusText}`);
    }
    const xml = await res.text();
    return this.parseXml(xml);
  }

  private static parseXml(xml: string): ArxivPaper[] {
    const papers: ArxivPaper[] = [];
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
      const authors: string[] = [];
      let authorMatch;
      while ((authorMatch = authorRegex.exec(entryXml)) !== null) {
        authors.push(authorMatch[1].trim());
      }

      const catRegex = /<category[^>]*term="(.*?)"/g;
      const categories: string[] = [];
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
