export class ResearchSessionService {
    static session = {
        recentSummaries: [],
        generatedLiteratureReviews: [],
        researchGaps: [],
        recentComparisons: [],
        savedPapers: [],
        notes: []
    };
    static getCurrentSession() {
        return this.session;
    }
    static clearSession() {
        this.session = {
            recentSummaries: [],
            generatedLiteratureReviews: [],
            researchGaps: [],
            recentComparisons: [],
            savedPapers: [],
            notes: []
        };
    }
    static setCurrentTopic(topic) {
        this.session.currentTopic = topic;
    }
    static addSummary(paper) {
        this.session.currentPaper = paper;
        // Keep last 10 summaries
        this.session.recentSummaries = [paper, ...this.session.recentSummaries.filter(p => p.id !== paper.id)].slice(0, 10);
    }
    static addLiteratureReview(review) {
        this.session.generatedLiteratureReviews = [review, ...this.session.generatedLiteratureReviews].slice(0, 5);
    }
    static addResearchGap(gap) {
        this.session.researchGaps = [gap, ...this.session.researchGaps].slice(0, 5);
    }
    static addComparison(report) {
        this.session.recentComparisons = [report, ...this.session.recentComparisons].slice(0, 5);
    }
    static savePaper(paper) {
        if (!this.session.savedPapers.find(p => p.id === paper.id)) {
            this.session.savedPapers.push(paper);
        }
    }
    static removePaper(id) {
        this.session.savedPapers = this.session.savedPapers.filter(p => p.id !== id);
    }
    static addNote(note) {
        this.session.notes.push(note);
    }
}
//# sourceMappingURL=research-session.service.js.map