export type HobbyCategory = 'all' | 'tvorba' | 'odpocinek' | 'objevovani';

export interface PersonalFact {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface HobbyItem {
  id: string;
  title: string;
  category: Exclude<HobbyCategory, 'all'>;
  categoryLabel: string;
  frequency: string;
  summary: string;
  story: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface SchoolStage {
  id: string;
  order: string;
  level: 'základní' | 'střední' | 'vysoká';
  levelTitle: string;
  schoolName: string;
  period: string;
  status: string;
  location: string;
  focus: string;
  description: string;
  highlights: string[];
  isCurrent?: boolean;
}

export interface KiskSubject {
  id: string;
  name: string;
  type: string;
  note?: string;
  learningOutcome?: string;
}

export interface KiskSemester {
  id: string;
  number: number;
  label: string;
  statusLabel: string;
  subjects: KiskSubject[];
}

export interface VisionGoal {
  id: string;
  order: string;
  title: string;
  horizon: string;
  description: string;
}

export interface PortfolioData {
  name: string;
  heroKicker: string;
  heroHeadline: string;
  aboutLead: string;
  aboutParagraph: string;
  portraitImage: string;
  portraitAlt: string;
  facts: PersonalFact[];
  hobbiesIntro: string;
  hobbies: HobbyItem[];
  schoolsIntro: string;
  schools: SchoolStage[];
  kiskIntro: string;
  kiskDescription: string;
  kiskSemesters: KiskSemester[];
  visionIntro: string;
  visionStatement: string;
  visionGoals: VisionGoal[];
  contactEmail: string;
}
