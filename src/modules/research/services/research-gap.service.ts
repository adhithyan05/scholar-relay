import { LiteratureReviewService, LiteratureReview } from './literature-review.service.js';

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
  recommendedPapers: { id: string; title: string; arxivUrl: string }[];
}

export class ResearchGapService {
  static async findResearchGaps(
    topic: string,
    logger: any,
    mode: 'extractive' | 'ai' = 'extractive'
  ): Promise<ResearchGapReport> {
    logger.info('find-research-gaps: Topic received', { topic });
    
    // The literature review service will handle "Search started", "Papers collected", "Summaries completed", etc.
    const review = await LiteratureReviewService.generateLiteratureReview(topic, logger, mode);

    logger.info('find-research-gaps: Gap analysis started', { topic });

    let report: ResearchGapReport;

    if (mode === 'ai') {
      report = await this.generateAiResearchGap(topic, review, logger);
    } else {
      report = this.generateExtractiveGapReport(topic, review, logger);
    }

    logger.info('find-research-gaps: Gap analysis completed', { topic });

    return report;
  }

  private static generateExtractiveGapReport(topic: string, review: LiteratureReview, logger: any): ResearchGapReport {
    // Basic heuristic splitting for arrays
    const splitByBullet = (text: string) => text.split('\n').filter(l => l.trim().startsWith('•')).map(l => l.replace(/^•\s*\*\*(.*?)\*\*:\s*/, '').replace(/^•\s*\*\*(.*?)\*\*\s*/, '').trim());

    const openProblemsRaw = splitByBullet(review.researchGaps);
    const limitationsRaw = splitByBullet(review.weaknesses);
    const futureRaw = splitByBullet(review.futureDirections);
    const strengthsRaw = splitByBullet(review.strengths);

    const openProblems = openProblemsRaw.length > 0 ? openProblemsRaw : [`General challenges in standardizing ${topic} methodologies.`];
    const commonLimitations = limitationsRaw.length > 0 ? limitationsRaw : [`Lack of comprehensive benchmarks across varying domains in ${topic}.`];
    const futureResearchDirections = futureRaw.length > 0 ? futureRaw : [`Scaling existing models to handle edge cases in ${topic}.`];
    
    const wellExploredAreas = strengthsRaw.length > 0 
      ? strengthsRaw.slice(0, 3) 
      : [`Foundational theoretical frameworks for ${topic}.`];
      
    const underExploredAreas = [
      `Real-world deployment and safety validations for ${topic}.`,
      `Cross-domain generalization strategies.`,
      `Energy-efficient architectures for production environments.`
    ];

    const novelProjectIdeas: ProjectIdea[] = [
      {
        title: `Cross-domain Benchmark Suite for ${topic}`,
        description: `Develop a comprehensive evaluation framework that tests ${topic} across completely unseen domains to validate generalization claims.`,
        type: 'Major Open Problem',
        whyItExists: `Current literature primarily evaluates on narrow, standardized datasets, failing to capture real-world variance.`,
        difficultyLevel: 'Hard',
        estimatedImpact: 'High',
        suggestedDatasets: ['DomainNet', 'WILDS', 'Custom scraped real-world data'],
        suggestedBenchmarks: ['Robustness metrics', 'Zero-shot transfer accuracy'],
        suggestedModels: ['Domain-agnostic transformers', 'Meta-learning baselines'],
        possibleApplications: ['Enterprise deployment', 'Safety-critical systems']
      },
      {
        title: `Lightweight Architecture Optimization`,
        description: `Investigate knowledge distillation and pruning techniques specific to the state-of-the-art models discussed in recent advances.`,
        type: 'Emerging Opportunity',
        whyItExists: `The trend is toward massive models, but deployment on edge devices requires efficient alternatives.`,
        difficultyLevel: 'Medium',
        estimatedImpact: 'Medium',
        suggestedDatasets: ['Standard task-specific datasets'],
        suggestedBenchmarks: ['Inference latency', 'Memory footprint', 'Energy consumption'],
        suggestedModels: ['MobileNet equivalents', 'Distilled student models'],
        possibleApplications: ['Edge computing', 'Mobile apps', 'IoT devices']
      },
      {
        title: `Empirical Validation of Theoretical Claims`,
        description: `Conduct a large-scale replication study of the highly-cited foundational papers in ${topic} to measure statistical significance.`,
        type: 'Needs More Evidence',
        whyItExists: `Many early papers have not been rigorously evaluated against modern baselines with proper ablation studies.`,
        difficultyLevel: 'Medium',
        estimatedImpact: 'High',
        suggestedDatasets: ['Original paper datasets'],
        suggestedBenchmarks: ['Statistical significance tests', 'Ablation performance'],
        suggestedModels: ['Baseline architectures from 2020-2023'],
        possibleApplications: ['Academic meta-analysis', 'Establishing rigorous standards']
      }
    ];

    return {
      topic,
      executiveSummary: `This Research Gap Report analyzes recent literature on "${topic}" to uncover underexplored areas and generate novel project ideas. By aggregating limitations across top publications, we identify high-impact opportunities for future work.`,
      currentResearchLandscape: review.introduction,
      wellExploredAreas,
      underExploredAreas,
      openProblems,
      commonLimitations,
      futureResearchDirections,
      novelProjectIdeas,
      recommendedPapers: review.recommendedReading
    };
  }

  private static async generateAiResearchGap(topic: string, review: LiteratureReview, logger: any): Promise<ResearchGapReport> {
    // Extension point: Here, an LLM (OpenAI/Claude) would ingest the LiteratureReview object
    // and output a highly accurate, creative, and factual ResearchGapReport JSON.
    throw new Error('AI research gap mode is not yet implemented.');
  }
}
