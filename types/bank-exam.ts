export type SubjectKey =
  | "quantitative-aptitude"
  | "reasoning"
  | "english"
  | "banking-awareness"
  | "computer-knowledge"
  | "current-affairs";

export type PracticeQuestion = {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};

export type TopicContent = {
  id: string;
  slug: string;
  title: string;
  overview: string;
  theoryNotes: string[];
  importantPoints: string[];
  examTricks: string[];
  formulaBox: string[];
  previousYearQuestions: string[];
  practiceQuestions: PracticeQuestion[];
  detailedSolutions: string[];
  revisionNotes: string[];
  quickNotes: string[];
};

export type Subject = {
  key: SubjectKey;
  title: string;
  description: string;
  accent: string;
  route: `/${SubjectKey}`;
  topics: TopicContent[];
};

export type Activity = {
  id: string;
  message: string;
  topicSlug: string;
  subjectKey: SubjectKey;
  createdAt: string;
};

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  joinDate: string;
};

export type DashboardAnalytics = {
  overallProgressPercent: number;
  completedTopicsCount: number;
  pendingTopicsCount: number;
  revisionTopicsCount: number;
  questionsAttempted: number;
  questionsSolved: number;
  accuracyPercent: number;
  studyStreak: number;
  revisionCompletionPercent: number;
  subjectProgress: Record<string, number>;
  weeklyStudyActivity: Array<{ label: string; count: number }>;
  monthlyStudyActivity: Array<{ label: string; count: number }>;
  recentTopics: Array<{ id: string; title: string; subjectKey: SubjectKey; completedAt: string | null }>;
};

export type LearningSnapshot = {
  profile: UserProfile | null;
  analytics: DashboardAnalytics;
};

export type AppProgress = {
  completedTopicIds: string[];
  bookmarkedTopicIds: string[];
  revisionTopicIds: string[];
  notesByTopic: Record<string, string>;
  readingProgressByTopic: Record<string, number>;
  activities: Activity[];
};
