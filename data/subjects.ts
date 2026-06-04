import { slugify } from "@/lib/slugify";
import { getTopicStudyContent } from "@/data/topic-study-registry";
import type { PracticeQuestion, StructuredQuestion, Subject, SubjectKey, TopicContent } from "@/types/bank-exam";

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

const structuredToPracticeQuestion = (
  question: StructuredQuestion,
  index: number,
  subjectTitle: string,
  topicTitle: string,
): PracticeQuestion => ({
  id: slugify(`${subjectTitle}-${topicTitle}-test-${index + 1}-${question.topic}`),
  question: question.question,
  options: question.options,
  answerIndex: Math.max(0, question.options.findIndex((option) => option === question.correctAnswer)),
  explanation: question.detailedExplanation,
});

const createTopic = (
  subjectKey: SubjectKey,
  subjectTitle: string,
  topicTitle: string,
  overview: string,
  formulaBox: string[],
  importantPoints: string[],
  examTricks: string[],
  revisionNotes: string[],
  studyContent?: TopicContent["studyContent"],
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
  studyContent,
});

const createStudyTopic = (
  subjectKey: SubjectKey,
  subjectTitle: string,
  topicTitle: string,
  overview: string,
): TopicContent => {
  const topicSlug = slugify(topicTitle);
  const studyContent = getTopicStudyContent(subjectKey, topicSlug);

  if (!studyContent) {
    return createTopic(
      subjectKey,
      subjectTitle,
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
    );
  }

  return {
    id: `${subjectKey}:${topicSlug}`,
    slug: topicSlug,
    title: topicTitle,
    overview,
    theoryNotes: studyContent.theorySection.map((section) => `${section.heading}: ${section.explanation} Examples: ${section.examples.join(", ")}`),
    importantPoints: studyContent.importantConcepts.map(
      (concept) => `${concept.concept}: ${concept.explanation} Example: ${concept.example}`,
    ),
    examTricks: studyContent.shortcutTricks.map(
      (trick) => `${trick.trick}: ${trick.explanation} Example: ${trick.example} Tip: ${trick.timeSavingTip}`,
    ),
    formulaBox: studyContent.formulaBox,
    previousYearQuestions: studyContent.previousYearQuestions.map(
      (item) => `${item.question} Answer: ${item.correctAnswer}. ${item.detailedExplanation}`,
    ),
    practiceQuestions: studyContent.topicTest.map((item, index) =>
      structuredToPracticeQuestion(item, index, subjectTitle, topicTitle),
    ),
    detailedSolutions: studyContent.topicTest.slice(0, 3).map(
      (item) => `${item.question} -> ${item.detailedExplanation}`,
    ),
    revisionNotes: studyContent.quickRevisionNotes,
    quickNotes: [
      `${topicTitle} is a high-frequency topic in ${subjectTitle}.`,
      "Use the topic card, quick notes, and question mode together for revision.",
    ],
    studyContent,
  };
};

const subjectData = [
  {
    key: "quantitative-aptitude",
    title: "Quantitative Aptitude",
    description: "Build calculation speed, arithmetic accuracy, and shortcut-based problem solving.",
    accent: "from-blue-600 to-cyan-500",
    topics: [
      ["Number System", "Master divisibility, factors, and place value rules."],
      ["Simplification", "Use BODMAS and quick arithmetic reduction."],
      ["BODMAS", "Apply bracket, order, division, multiplication, addition, and subtraction rules correctly."],
      ["Approximation", "Round smartly and preserve expected accuracy."],
      ["Arithmetic", "Build a strong base across the most commonly repeated calculation topics."],
      ["Percentage", "Convert ratios, fractions, and percent changes quickly."],
      ["Ratio and Proportion", "Understand comparison, scaling, and mixture logic."],
      ["Partnership", "Track capital share, time, and profit sharing."],
      ["Average", "Use weighted thinking and replacement-based approaches."],
      ["Profit and Loss", "Focus on CP, SP, profit, loss, and mark-up patterns."],
      ["Simple Interest", "Learn principal, rate, and time relationships."],
      ["Compound Interest", "Focus on compounding and growth patterns."],
      ["Time and Work", "Use efficiency and work-rate methods."],
      ["Pipes and Cisterns", "Convert inlet and outlet flow into work-rate style questions."],
      ["Time Speed Distance", "Relate motion, average speed, and relative speed."],
      ["Boat and Stream", "Handle upstream, downstream, and current-based motion problems."],
      ["Ages", "Use equations and ratio logic to compare present and past ages."],
      ["Mixtures and Allegations", "Balance quantities using weighted averages."],
      ["Data Interpretation", "Read tables, charts, and graphs accurately."],
      ["Quadratic Equations", "Solve second-degree equations using factorization or formula methods."],
      ["Missing Number Series", "Find the hidden pattern in partially incomplete sequences."],
      ["Wrong Number Series", "Identify the term that breaks the series pattern."],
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
      ["Blood Relations", "Trace family links with accuracy."],
      ["Direction Sense", "Track turns, distances, and orientation."],
      ["Syllogism", "Apply set logic with statements and conclusions."],
      ["Input Output", "Track transformations and ordering rules across each stage."],
      ["Data Sufficiency", "Decide whether the given statements are enough to solve."],
      ["Seating Arrangement", "Manage position, order, and constraints."],
      ["Circular Arrangement", "Handle circular seating and directional constraints."],
      ["Floor Based Puzzles", "Map people or objects to floors using clues."],
      ["Box Puzzles", "Place items into boxes while satisfying all conditions."],
      ["Month/Date Puzzles", "Arrange events, people, and dates across a calendar frame."],
      ["Order & Ranking", "Understand order, rank, and comparative position."],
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
      ["Noun", "Recognize naming words and their roles in sentences."],
      ["Pronoun", "Understand words that replace nouns."],
      ["Verb", "Identify action and linking words accurately."],
      ["Tenses", "Identify time reference and correct verb forms."],
      ["Articles", "Use a, an, and the with precision."],
      ["Prepositions", "Choose the right relationship words."],
      ["Reading Comprehension", "Extract meaning from passages efficiently."],
      ["Cloze Test", "Use context to fill blanks correctly."],
      ["Error Detection", "Spot grammatical mistakes quickly."],
      ["Fill in the Blanks", "Use grammar and vocabulary clues to complete sentences."],
      ["Para Jumbles", "Reorder mixed sentences into a logical passage."],
      ["Sentence Improvement", "Choose the best corrected version of a sentence."],
    ],
  },
  {
    key: "banking-awareness",
    title: "Banking Awareness",
    description: "Learn banking terms, RBI policies, and financial system basics.",
    accent: "from-sky-700 to-blue-500",
    topics: [
      ["RBI", "Understand the role and functions of the central bank."],
      ["Monetary Policy", "Learn how RBI uses policy tools to manage money supply."],
      ["Repo Rate", "Know how RBI lends to banks against securities."],
      ["Reverse Repo", "Understand liquidity absorption by RBI."],
      ["CRR", "Track the cash banks keep with RBI."],
      ["SLR", "Learn the statutory liquidity ratio requirements."],
      ["Banking Terms", "Study common banking and finance terminology."],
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
      ["Hardware & Software", "Identify physical components and the programs that run on them."],
      ["Memory", "Compare primary and secondary memory."],
      ["Input Devices", "Know tools used to enter data."],
      ["Output Devices", "Recognize devices used to display results."],
      ["Operating Systems", "Study process, file, and device management."],
      ["MS Word", "Learn document creation, formatting, and editing tools."],
      ["MS Excel", "Practice spreadsheet, formulas, and data handling basics."],
      ["MS PowerPoint", "Understand slide creation and presentation features."],
      ["Networking", "Understand LAN, WAN, and network components."],
      ["Internet", "Know web services, browsers, and protocols."],
      ["Cyber Security Basics", "Recognize common threats, safe practices, and basic protection methods."],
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
    subject.key === "quantitative-aptitude" || subject.key === "reasoning"
      ? createStudyTopic(subject.key, subject.title, topicTitle, overview)
      : createTopic(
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
