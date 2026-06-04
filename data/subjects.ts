import { slugify } from "@/lib/slugify";
import type { Subject, SubjectKey, TopicContent } from "@/types/bank-exam";

const createQuestions = (subjectTitle: string, topicTitle: string) => [
  {
    id: slugify(`${subjectTitle}-${topicTitle}-q1`),
    question: `Which study habit helps most with ${topicTitle.toLowerCase()} in ${subjectTitle}?`,
    options: [
      "Reading passively once",
      "Practicing a few questions daily",
      "Skipping revision until exams",
      "Memorizing answers without understanding",
    ],
    answerIndex: 1,
    explanation:
      "Regular practice builds speed, accuracy, and confidence far better than passive reading.",
  },
  {
    id: slugify(`${subjectTitle}-${topicTitle}-q2`),
    question: `What should a beginner focus on first while learning ${topicTitle.toLowerCase()}?`,
    options: [
      "Core concept and method",
      "Only difficult questions",
      "Speed without accuracy",
      "Random shortcuts only",
    ],
    answerIndex: 0,
    explanation:
      "Understanding the core concept first makes shortcuts and advanced questions much easier later.",
  },
];

const createTopic = (
  subjectKey: SubjectKey,
  subjectTitle: string,
  topicTitle: string,
  overview: string,
  formulaBox: string[],
  importantPoints: string[],
  examTricks: string[],
  revisionNotes: string[],
): TopicContent => ({
  id: `${subjectKey}:${slugify(topicTitle)}`,
  slug: slugify(topicTitle),
  title: topicTitle,
  overview,
  theoryNotes: [
    `${topicTitle} is one of the core preparation areas in ${subjectTitle}. Build clarity on definitions, common patterns, and exam-level shortcuts.`,
    `A good approach is to read the concept once, solve a few guided examples, and then move to timed practice.`,
  ],
  importantPoints,
  examTricks,
  formulaBox,
  previousYearQuestions: [
    `${topicTitle} based questions are commonly asked in prelims and mains, especially to test speed, accuracy, and conceptual clarity.`,
    `Bank exams often mix ${topicTitle.toLowerCase()} with other topics, so pay attention to question framing and not just the formula.`,
  ],
  practiceQuestions: createQuestions(subjectTitle, topicTitle),
  detailedSolutions: [
    `Step 1: Identify the concept involved in ${topicTitle}.`,
    `Step 2: Match the question with the fastest standard method.`,
    `Step 3: Verify the result before finalizing the answer.`,
  ],
  revisionNotes,
  quickNotes: [
    `Keep a one-page revision sheet for ${topicTitle}.`,
    `Revisit the key pattern after every practice set.`,
  ],
});

const subjectData = [
  {
    key: "quantitative-aptitude",
    title: "Quantitative Aptitude",
    description: "Build calculation speed, arithmetic accuracy, and shortcut-based problem solving.",
    accent: "from-blue-600 to-cyan-500",
    topics: [
      ["Number System", "Master divisibility, factors, and place value rules."],
      ["Simplification", "Use BODMAS and quick arithmetic reduction."],
      ["Approximation", "Round smartly and preserve expected accuracy."],
      ["Percentage", "Convert ratios, fractions, and percent changes quickly."],
      ["Profit and Loss", "Focus on CP, SP, profit, loss, and mark-up patterns."],
      ["Ratio and Proportion", "Understand comparison, scaling, and mixture logic."],
      ["Average", "Use weighted thinking and replacement-based approaches."],
      ["Simple Interest", "Learn principal, rate, and time relationships."],
      ["Compound Interest", "Focus on compounding and growth patterns."],
      ["Time and Work", "Use efficiency and work-rate methods."],
      ["Time Speed Distance", "Relate motion, average speed, and relative speed."],
      ["Partnership", "Track capital share, time, and profit sharing."],
      ["Mixture and Allegation", "Balance quantities using weighted averages."],
      ["Data Interpretation", "Read tables, charts, and graphs accurately."],
    ],
  },
  {
    key: "reasoning",
    title: "Reasoning Ability",
    description: "Sharpen logical thinking, patterns, and exam-style puzzle solving.",
    accent: "from-slate-700 to-blue-600",
    topics: [
      ["Alphabet Series", "Find letter patterns, shifts, and position changes."],
      ["Number Series", "Detect the rule behind the sequence."],
      ["Coding Decoding", "Identify symbol, number, and word substitutions."],
      ["Blood Relation", "Trace family links with accuracy."],
      ["Direction Sense", "Track turns, distances, and orientation."],
      ["Syllogism", "Apply set logic with statements and conclusions."],
      ["Seating Arrangement", "Manage position, order, and constraints."],
      ["Puzzle", "Solve multi-condition arrangement problems."],
      ["Ranking", "Understand order, rank, and comparative position."],
      ["Inequality", "Work with greater than, less than, and equality chains."],
    ],
  },
  {
    key: "english",
    title: "English Language",
    description: "Improve grammar, comprehension, vocabulary, and sentence accuracy.",
    accent: "from-indigo-600 to-blue-500",
    topics: [
      ["Grammar", "Strengthen rules for sentence correctness."],
      ["Parts of Speech", "Recognize function-based word categories."],
      ["Tenses", "Identify time reference and correct verb forms."],
      ["Subject Verb Agreement", "Match subject number with verb form."],
      ["Articles", "Use a, an, and the with precision."],
      ["Prepositions", "Choose the right relationship words."],
      ["Error Detection", "Spot grammatical mistakes quickly."],
      ["Reading Comprehension", "Extract meaning from passages efficiently."],
      ["Cloze Test", "Use context to fill blanks correctly."],
      ["Vocabulary", "Build synonyms, antonyms, and usage strength."],
    ],
  },
  {
    key: "banking-awareness",
    title: "Banking Awareness",
    description: "Learn banking terms, RBI policies, and financial system basics.",
    accent: "from-sky-700 to-blue-500",
    topics: [
      ["RBI", "Understand the role and functions of the central bank."],
      ["Repo Rate", "Know how RBI lends to banks against securities."],
      ["Reverse Repo Rate", "Understand liquidity absorption by RBI."],
      ["CRR", "Track the cash banks keep with RBI."],
      ["SLR", "Learn the statutory liquidity ratio requirements."],
      ["Bank Accounts", "Study account types and common features."],
      ["NPA", "Know what makes an asset non-performing."],
      ["UPI", "Understand instant payment architecture."],
      ["NEFT", "Learn batch-based fund transfer mechanics."],
      ["RTGS", "Know real-time gross settlement basics."],
      ["IMPS", "Study instant mobile payment transfer flows."],
      ["Financial Inclusion", "Focus on access, awareness, and adoption."],
    ],
  },
  {
    key: "computer-knowledge",
    title: "Computer Knowledge",
    description: "Cover computer basics, software, hardware, networking, and internet terms.",
    accent: "from-cyan-700 to-blue-600",
    topics: [
      ["Computer Fundamentals", "Learn system basics and terminology."],
      ["Hardware", "Identify physical input, processing, and storage parts."],
      ["Software", "Understand system and application programs."],
      ["Memory", "Compare primary and secondary memory."],
      ["Input Devices", "Know tools used to enter data."],
      ["Output Devices", "Recognize devices used to display results."],
      ["Operating System", "Study process, file, and device management."],
      ["MS Office", "Review word, sheet, and presentation tools."],
      ["Networking", "Understand LAN, WAN, and network components."],
      ["Internet", "Know web services, browsers, and protocols."],
    ],
  },
  {
    key: "current-affairs",
    title: "Current Affairs",
    description: "Stay updated with recent banking, economic, and national developments.",
    accent: "from-blue-500 to-sky-400",
    topics: [
      ["National News", "Track major India-related developments."],
      ["Banking News", "Watch policy and institutional updates."],
      ["Economic News", "Focus on reforms and indicators."],
      ["Awards and Honours", "Memorize major recognitions."],
      ["Appointments", "Remember important leadership changes."],
      ["Government Schemes", "Study objectives and beneficiaries."],
      ["Summits and Meetings", "Note key forums and outcomes."],
      ["Sports Highlights", "Review major event winners."],
      ["Books and Authors", "Connect authors with latest titles."],
      ["Static GK", "Revise evergreen facts alongside current events."],
    ],
  },
] as const;

export const subjects: Subject[] = subjectData.map((subject) => ({
  key: subject.key,
  title: subject.title,
  description: subject.description,
  accent: subject.accent,
  route: `/${subject.key}`,
  topics: subject.topics.map(([topicTitle, overview]) =>
    createTopic(
      subject.key,
      subject.title,
      topicTitle,
      overview,
      [
        `Key formula/relationship for ${topicTitle}: keep the standard rule at the top of your notes.`,
        `If a question is time-based or calculation-heavy, rewrite it in smaller steps before solving.`,
      ],
      [
        `Cover the basic definition and the common bank exam pattern for ${topicTitle}.`,
        `Practice both direct and mixed questions to avoid surprises in the exam.`,
      ],
      [
        `Eliminate obviously wrong choices before calculating when possible.`,
        `For ${topicTitle}, many questions can be solved faster by choosing the standard method instead of the longest one.`,
      ],
      [
        `Revise ${topicTitle} every few days for short intervals.`,
        `Keep one formula or rule card for quick recall before mocks.`,
      ],
    ),
  ),
}));

export const subjectMap = Object.fromEntries(subjects.map((subject) => [subject.key, subject])) as Record<
  SubjectKey,
  Subject
>;

export function getSubjectByKey(subjectKey: string) {
  return subjectMap[subjectKey as SubjectKey];
}

export function getTopicBySlug(subjectKey: string, topicSlug: string) {
  const subject = getSubjectByKey(subjectKey);
  return subject?.topics.find((topic) => topic.slug === topicSlug) ?? subject?.topics[0];
}
