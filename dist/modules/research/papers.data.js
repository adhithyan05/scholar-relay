import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
let cache = null;
/**
 * Resolve the fixtures/papers.json path robustly whether running from
 * src (ts) or dist (js) — walk up until we find a fixtures directory.
 */
function resolveFixturePath() {
    let dir = __dirname;
    for (let i = 0; i < 6; i++) {
        const candidate = path.join(dir, 'fixtures', 'papers.json');
        if (fs.existsSync(candidate))
            return candidate;
        dir = path.dirname(dir);
    }
    // Fall back to cwd
    return path.join(process.cwd(), 'fixtures', 'papers.json');
}
export function loadPapers() {
    if (cache)
        return cache;
    const filePath = resolveFixturePath();
    const raw = fs.readFileSync(filePath, 'utf-8');
    cache = JSON.parse(raw);
    return cache;
}
export function findPaperById(id) {
    return loadPapers().find((p) => p.id === id);
}
/**
 * Score papers by how well they match a free-text topic query.
 * Matches against title, topics, abstract, and authors (case-insensitive).
 */
export function searchPapers(topic, limit = 12) {
    const papers = loadPapers();
    const q = topic.trim().toLowerCase();
    if (!q)
        return papers.slice(0, limit);
    const terms = q.split(/[\s,]+/).filter((t) => t.length > 2);
    const scored = papers.map((p) => {
        const haystack = [
            p.title,
            p.abstract,
            p.topics.join(' '),
            p.authors.join(' '),
            p.venue
        ]
            .join(' ')
            .toLowerCase();
        let score = 0;
        // Whole-phrase match is strongest.
        if (haystack.includes(q))
            score += 10;
        // Topic tag exact match.
        for (const tag of p.topics) {
            if (tag.toLowerCase() === q)
                score += 8;
            if (q.includes(tag.toLowerCase()))
                score += 4;
        }
        // Per-term matches.
        for (const term of terms) {
            if (haystack.includes(term))
                score += 1;
        }
        return { paper: p, score };
    });
    const matches = scored
        .filter((s) => s.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((s) => s.paper);
    // If nothing matched, return a general slice so the grid is never empty.
    const result = matches.length > 0 ? matches : papers;
    return result.slice(0, limit);
}
//# sourceMappingURL=papers.data.js.map