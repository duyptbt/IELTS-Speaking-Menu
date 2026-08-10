export interface IeltsPart {
  id: 'part-1' | 'part-2' | 'part-3';
  partNumber: 1 | 2 | 3;
  title: string;
  subtitle: string;
  duration: string;
  url: string;
  badge: string;
  badgeColor: string;
  summary: string;
  formatOverview: string[];
  keyObjectives: string[];
  skillsEvaluated: string[];
  proTips: string[];
  sampleQuestions: string[];
  commonTopics: string[];
  preparationStrategy: string;
}

export interface BandCriterion {
  title: string;
  shortCode: string;
  description: string;
  highBandTips: string[];
}
