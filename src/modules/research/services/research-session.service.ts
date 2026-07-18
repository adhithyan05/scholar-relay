import { SummarizedPaper } from './paper-summary.service.js';
import { LiteratureReview } from './literature-review.service.js';
import { ResearchGapReport } from './research-gap.service.js';
import { ComparisonReport } from './paper-comparison.service.js';

export interface SavedPaper {
  id: string;
  title: string;
  arxivUrl: string;
}

export interface ResearchSession {
  currentTopic?: string;
  currentPaper?: SummarizedPaper;
  recentSummaries: SummarizedPaper[];
  generatedLiteratureReviews: LiteratureReview[];
  researchGaps: ResearchGapReport[];
  recentComparisons: ComparisonReport[];
  savedPapers: SavedPaper[];
  notes: string[];
}

export class ResearchSessionService {
  private static session: ResearchSession = {
    recentSummaries: [],
    generatedLiteratureReviews: [],
    researchGaps: [],
    recentComparisons: [],
    savedPapers: [],
    notes: []
  };

  static getCurrentSession(): ResearchSession {
    return this.session;
  }

  static clearSession(): void {
    this.session = {
      recentSummaries: [],
      generatedLiteratureReviews: [],
      researchGaps: [],
      recentComparisons: [],
      savedPapers: [],
      notes: []
    };
  }

  static setCurrentTopic(topic: string): void {
    this.session.currentTopic = topic;
  }

  static addSummary(paper: SummarizedPaper): void {
    this.session.currentPaper = paper;
    // Keep last 10 summaries
    this.session.recentSummaries = [paper, ...this.session.recentSummaries.filter(p => p.id !== paper.id)].slice(0, 10);
  }

  static addLiteratureReview(review: LiteratureReview): void {
    this.session.generatedLiteratureReviews = [review, ...this.session.generatedLiteratureReviews].slice(0, 5);
  }

  static addResearchGap(gap: ResearchGapReport): void {
    this.session.researchGaps = [gap, ...this.session.researchGaps].slice(0, 5);
  }

  static addComparison(report: ComparisonReport): void {
    this.session.recentComparisons = [report, ...this.session.recentComparisons].slice(0, 5);
  }

  static savePaper(paper: SavedPaper): void {
    if (!this.session.savedPapers.find(p => p.id === paper.id)) {
      this.session.savedPapers.push(paper);
    }
  }

  static removePaper(id: string): void {
    this.session.savedPapers = this.session.savedPapers.filter(p => p.id !== id);
  }

  static addNote(note: string): void {
    this.session.notes.push(note);
  }
}
