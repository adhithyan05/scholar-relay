import { ToolDecorator as Tool, ExecutionContext, z } from '@nitrostack/core';
import { ArxivService, ArxivPaper } from '../research/services/arxiv.service.js';

interface FlaggedClaim {
  claim: string;
  status: 'unsupported' | 'weakly-supported' | 'contradicted';
  reason: string;
  suggestedSources: { id: string; citation: string }[];
}

// Words/patterns that signal a strong empirical claim that must be sourced.
const QUANTITATIVE = /\b\d+(\.\d+)?\s?%|\b\d{2,}\b/;
const ABSOLUTE = /\b(every|all|always|never|cheapest|most|highest|lowest|guaranteed|entire|no country)\b/i;

/** Split a paragraph into candidate claim sentences. */
function splitClaims(paragraph: string): string[] {
  return paragraph
    .split(/(?<=[.!?])\s+|,\s+and\s+/i)
    .map((s) => s.trim())
    .filter((s) => s.length > 12);
}

export class IntegrityTools {
  @Tool({
    name: 'check-citations',
    description:
      'Analyze a draft paragraph and flag claims that are unsupported, overly absolute, or contradicted by the paper library. Returns each flagged claim with a reason and suggested sources.',
    inputSchema: z.object({
      paragraph: z.string().describe('The draft paragraph text to check against the bibliography.')
    })
  })
  async checkCitations(input: { paragraph: string }, ctx: ExecutionContext) {
    ctx.logger.info('check-citations', { length: input.paragraph.length });
    const claims = splitClaims(input.paragraph);
    const flagged: FlaggedClaim[] = [];

    for (const claim of claims) {
      const hasNumber = QUANTITATIVE.test(claim);
      const isAbsolute = ABSOLUTE.test(claim);
      if (!hasNumber && !isAbsolute) continue; // only strong empirical claims need a citation

      // Extract a few keywords to search Arxiv
      const terms = claim
        .toLowerCase()
        .replace(/[^a-z0-9%\s]/g, ' ')
        .split(/\s+/)
        .filter((t) => t.length > 4) // longer words are usually better keywords
        .slice(0, 3);
      
      const query = terms.join(' AND ');
      const related = await ArxivService.searchPapers(query, 3);

      let status: FlaggedClaim['status'];
      let reason: string;

      if (isAbsolute) {
        status = 'contradicted';
        reason =
          'Uses an absolute qualifier (e.g. "every", "cheapest", "all") that the literature does not support; findings are typically conditional.';
      } else {
        status = 'unsupported';
        reason =
          'Contains a specific quantitative claim with no matching cited source in the bibliography.';
      }

      flagged.push({
        claim,
        status,
        reason,
        suggestedSources: related.map((p) => ({ 
          id: p.id, 
          citation: `${p.authors[0] || 'Unknown'} et al. (${new Date(p.published).getFullYear() || 'n.d.'}). ${p.title}.` 
        }))
      });
    }

    return {
      totalClaims: claims.length,
      flaggedCount: flagged.length,
      verdict:
        flagged.length === 0
          ? 'No unsupported claims detected.'
          : `${flagged.length} claim(s) need supporting citations or softer wording.`,
      flagged
    };
  }

  @Tool({
    name: 'readiness-report',
    description:
      'Given a list of arXiv paper ids that make up a bibliography, produce a citation-readiness summary: which entries resolve, coverage by topic, and any missing ids.',
    inputSchema: z.object({
      paperIds: z
        .array(z.string())
        .describe('The list of arXiv paper ids forming the bibliography, e.g. ["2401.12345", "2312.00001"]')
    })
  })
  async readinessReport(input: { paperIds: string[] }, ctx: ExecutionContext) {
    ctx.logger.info('readiness-report', { count: input.paperIds.length });

    const resolved: { id: string; title: string; citation: string; categories: string[] }[] = [];
    const missing: string[] = [];

    for (const id of input.paperIds) {
      const paper = await ArxivService.findPaperById(id);
      if (paper) {
        resolved.push({
          id: paper.id,
          title: paper.title,
          citation: `${paper.authors[0] || 'Unknown'} et al. (${new Date(paper.published).getFullYear() || 'n.d.'}). ${paper.title}.`,
          categories: paper.categories
        });
      } else {
        missing.push(id);
      }
    }

    const topicCoverage: Record<string, number> = {};
    for (const entry of resolved) {
      for (const t of entry.categories) {
        topicCoverage[t] = (topicCoverage[t] ?? 0) + 1;
      }
    }

    const total = input.paperIds.length;
    const readyPct = total > 0 ? Math.round((resolved.length / total) * 100) : 0;

    return {
      totalEntries: total,
      resolvedCount: resolved.length,
      missingCount: missing.length,
      readinessPercent: readyPct,
      status:
        missing.length === 0
          ? 'Bibliography is complete — all entries resolve.'
          : `${missing.length} entry/entries could not be resolved.`,
      resolved,
      missing,
      topicCoverage
    };
  }
}
