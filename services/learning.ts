import { subjects } from "@/data/subjects";
import { slugify } from "@/lib/slugify";
import type { AppProgress, DashboardAnalytics, LearningSnapshot, PracticeQuestion, UserProfile } from "@/types/bank-exam";

export type TopicProgressRow = {
  topic_id: string;
  completed: boolean;
  revision_required: boolean;
  bookmarked: boolean;
  completed_at: string | null;
  revision_completed_at: string | null;
  reading_progress: number;
  notes: string | null;
  updated_at: string | null;
};

export type AttemptRow = {
  question_id: string;
  selected_answer: string | null;
  is_correct: boolean;
  attempted_at: string;
};

export type ProfileRow = {
  id: string;
  name: string | null;
  email: string;
  created_at: string;
};

const totalTopics = subjects.reduce((count, subject) => count + subject.topics.length, 0);

function topicTitleFromId(topicId: string) {
  return subjects.flatMap((subject) => subject.topics).find((topic) => topic.id === topicId)?.title ?? topicId;
}

function subjectKeyFromTopicId(topicId: string) {
  return topicId.split(":")[0] as (typeof subjects)[number]["key"];
}

export function buildProgressFromRows(rows: TopicProgressRow[]): AppProgress {
  const completedTopicIds = rows.filter((row) => row.completed).map((row) => row.topic_id);
  const revisionTopicIds = rows.filter((row) => row.revision_required).map((row) => row.topic_id);
  const bookmarkedTopicIds = rows.filter((row) => row.bookmarked).map((row) => row.topic_id);
  const notesByTopic = Object.fromEntries(rows.filter((row) => row.notes).map((row) => [row.topic_id, row.notes ?? ""]));
  const readingProgressByTopic = Object.fromEntries(rows.map((row) => [row.topic_id, row.reading_progress]));

  const activities = rows
    .flatMap((row) => {
      const items = [];
      if (row.completed_at) {
        items.push({
          id: `${row.topic_id}-completed`,
          message: `Marked ${topicTitleFromId(row.topic_id)} as completed`,
          topicSlug: row.topic_id.split(":")[1] ?? row.topic_id,
          subjectKey: subjectKeyFromTopicId(row.topic_id),
          createdAt: row.completed_at,
        });
      }
      if (row.revision_completed_at) {
        items.push({
          id: `${row.topic_id}-revision`,
          message: `Revision updated for ${topicTitleFromId(row.topic_id)}`,
          topicSlug: row.topic_id.split(":")[1] ?? row.topic_id,
          subjectKey: subjectKeyFromTopicId(row.topic_id),
          createdAt: row.revision_completed_at,
        });
      }
      if (row.notes) {
        items.push({
          id: `${row.topic_id}-note`,
          message: `Updated notes for ${topicTitleFromId(row.topic_id)}`,
          topicSlug: row.topic_id.split(":")[1] ?? row.topic_id,
          subjectKey: subjectKeyFromTopicId(row.topic_id),
          createdAt: row.updated_at ?? new Date().toISOString(),
        });
      }
      return items;
    })
    .sort((left, right) => new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime())
    .slice(0, 12);

  return {
    completedTopicIds,
    bookmarkedTopicIds,
    revisionTopicIds,
    notesByTopic,
    readingProgressByTopic,
    activities,
  };
}

function uniqueDays(values: string[]) {
  return new Set(values.map((value) => value.slice(0, 10)));
}

function countStreak(days: Set<string>) {
  let streak = 0;
  const cursor = new Date();
  while (true) {
    const day = cursor.toISOString().slice(0, 10);
    if (!days.has(day)) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function countByDay(rows: { attempted_at: string }[], days: number) {
  const items = Array.from({ length: days }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (days - 1 - index));
    const label = date.toLocaleDateString("en-IN", { weekday: "short" });
    const key = date.toISOString().slice(0, 10);
    const count = rows.filter((row) => row.attempted_at.slice(0, 10) === key).length;
    return { label, count };
  });

  return items;
}

function countByMonth(rows: { attempted_at: string }[]) {
  return Array.from({ length: 4 }, (_, index) => {
    const start = new Date();
    start.setDate(start.getDate() - (27 - index * 7));
    const key = start.toISOString().slice(0, 10);
    const label = `W${index + 1}`;
    const count = rows.filter((row) => row.attempted_at >= key).length;
    return { label, count };
  });
}

export function buildAnalytics(progress: AppProgress, attempts: AttemptRow[]): DashboardAnalytics {
  const completedTopicsCount = progress.completedTopicIds.length;
  const pendingTopicsCount = Math.max(totalTopics - completedTopicsCount, 0);
  const revisionTopicsCount = progress.revisionTopicIds.length;
  const questionsAttempted = attempts.length;
  const questionsSolved = attempts.filter((attempt) => attempt.is_correct).length;
  const accuracyPercent = questionsAttempted ? Math.round((questionsSolved / questionsAttempted) * 100) : 0;
  const revisionCompletionPercent = revisionTopicsCount
    ? Math.round(
        (progress.revisionTopicIds.filter((topicId) => !progress.completedTopicIds.includes(topicId)).length / revisionTopicsCount) *
          100,
      )
    : 0;

  const completedRows = progress.completedTopicIds.map((topicId) => ({
    topicId,
    completedAt: progress.activities.find((activity) => activity.topicSlug === topicId.split(":")[1])?.createdAt ?? null,
  }));

  const subjectProgress = Object.fromEntries(
    subjects.map((subject) => [
      subject.key,
      Math.round((progress.completedTopicIds.filter((id) => id.startsWith(`${subject.key}:`)).length / subject.topics.length) * 100) || 0,
    ]),
  );

  const activityDates = uniqueDays([
    ...progress.activities.map((activity) => activity.createdAt),
    ...attempts.map((attempt) => attempt.attempted_at),
  ]);

  return {
    overallProgressPercent: totalTopics ? Math.round((completedTopicsCount / totalTopics) * 100) : 0,
    completedTopicsCount,
    pendingTopicsCount,
    revisionTopicsCount,
    questionsAttempted,
    questionsSolved,
    accuracyPercent,
    studyStreak: countStreak(activityDates),
    revisionCompletionPercent,
    subjectProgress,
    weeklyStudyActivity: countByDay(attempts, 7),
    monthlyStudyActivity: countByMonth(attempts),
    recentTopics: completedRows
      .map((item) => ({
        id: item.topicId,
        title: topicTitleFromId(item.topicId),
        subjectKey: subjectKeyFromTopicId(item.topicId),
        completedAt: item.completedAt,
      }))
      .slice(0, 5),
  };
}

export function buildSnapshot(profileRow: ProfileRow | null, progress: AppProgress, attempts: AttemptRow[]): LearningSnapshot {
  return {
    profile: profileRow
      ? {
          id: profileRow.id,
          name: profileRow.name ?? profileRow.email.split("@")[0],
          email: profileRow.email,
          createdAt: profileRow.created_at,
          joinDate: profileRow.created_at,
        }
      : null,
    analytics: buildAnalytics(progress, attempts),
  };
}

export function defaultProgressRows(progress: AppProgress): TopicProgressRow[] {
  const allTopics = subjects.flatMap((subject) => subject.topics);
  return allTopics.map((topic) => ({
    topic_id: topic.id,
    completed: progress.completedTopicIds.includes(topic.id),
    revision_required: progress.revisionTopicIds.includes(topic.id),
    bookmarked: progress.bookmarkedTopicIds.includes(topic.id),
    completed_at: progress.completedTopicIds.includes(topic.id) ? new Date().toISOString() : null,
    revision_completed_at: null,
    reading_progress: progress.readingProgressByTopic[topic.id] ?? 0,
    notes: progress.notesByTopic[topic.id] ?? null,
    updated_at: new Date().toISOString(),
  }));
}

export function questionIdFromTopicAndIndex(topicId: string, index: number) {
  return slugify(`${topicId}-q${index + 1}`);
}
