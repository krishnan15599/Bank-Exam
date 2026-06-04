import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/supabase/server";
import { prisma } from "@/lib/prisma";
import { buildSnapshot, buildProgressFromRows, defaultProgressRows } from "@/services/learning";
import type { AttemptRow, ProfileRow, TopicProgressRow } from "@/services/learning";
import type { AppProgress } from "@/types/bank-exam";

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const profile = await prisma.user.upsert({
    where: { id: user.id },
    create: {
      id: user.id,
      name: user.user_metadata?.name ?? user.email?.split("@")[0] ?? "Learner",
      email: user.email ?? `${user.id}@example.com`,
    },
    update: {
      name: user.user_metadata?.name ?? user.email?.split("@")[0] ?? "Learner",
      email: user.email ?? `${user.id}@example.com`,
    },
  });

  const [progressRows, attempts] = await Promise.all([
    prisma.userTopicProgress.findMany({
      where: { userId: user.id },
      orderBy: { updatedAt: "desc" },
    }),
    prisma.userQuestionAttempt.findMany({
      where: { userId: user.id },
      orderBy: { attemptedAt: "desc" },
    }),
  ]);

  const normalizedProgressRows = progressRows.map<TopicProgressRow>((row) => ({
    topic_id: row.topicId,
    completed: row.completed,
    revision_required: row.revisionRequired,
    bookmarked: row.bookmarked,
    completed_at: row.completedAt ? row.completedAt.toISOString() : null,
    revision_completed_at: row.revisionCompletedAt ? row.revisionCompletedAt.toISOString() : null,
    reading_progress: row.readingProgress,
    notes: row.notes,
    updated_at: row.updatedAt.toISOString(),
  }));

  const progress = buildProgressFromRows(
    normalizedProgressRows.length
      ? normalizedProgressRows
      : defaultProgressRows({
          completedTopicIds: [],
          bookmarkedTopicIds: [],
          revisionTopicIds: [],
          notesByTopic: {},
          readingProgressByTopic: {},
          activities: [],
        }),
  );
  const snapshot = buildSnapshot(
    {
      id: profile.id,
      name: profile.name,
      email: profile.email,
      created_at: profile.createdAt.toISOString(),
    } as ProfileRow,
    progress,
    attempts.map<AttemptRow>((row) => ({
      question_id: row.questionId,
      selected_answer: row.selectedAnswer,
      is_correct: row.isCorrect,
      attempted_at: row.attemptedAt.toISOString(),
    })),
  );

  return NextResponse.json({ profile, progress, snapshot });
}

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as { progress: AppProgress };

  const existingRows = await prisma.userTopicProgress.findMany({
    where: { userId: user.id },
  });
  const existingMap = new Map(existingRows.map((row) => [row.topicId, row]));
  const rows = defaultProgressRows(body.progress).map((row) => {
    const existing = existingMap.get(row.topic_id);
    return {
      ...row,
      completed_at: row.completed ? existing?.completedAt?.toISOString() ?? row.completed_at : null,
      revision_completed_at: row.revision_required ? existing?.revisionCompletedAt?.toISOString() ?? null : null,
      updated_at: new Date().toISOString(),
    };
  });

  await Promise.all(
    rows.map((row) =>
      prisma.userTopicProgress.upsert({
        where: {
          userId_topicId: {
            userId: user.id,
            topicId: row.topic_id,
          },
        },
        create: {
          userId: user.id,
          topicId: row.topic_id,
          completed: row.completed,
          revisionRequired: row.revision_required,
          bookmarked: row.bookmarked,
          completedAt: row.completed_at ? new Date(row.completed_at) : null,
          revisionCompletedAt: row.revision_completed_at ? new Date(row.revision_completed_at) : null,
          readingProgress: row.reading_progress,
          notes: row.notes,
          updatedAt: new Date(row.updated_at),
        },
        update: {
          completed: row.completed,
          revisionRequired: row.revision_required,
          bookmarked: row.bookmarked,
          completedAt: row.completed_at ? new Date(row.completed_at) : null,
          revisionCompletedAt: row.revision_completed_at ? new Date(row.revision_completed_at) : null,
          readingProgress: row.reading_progress,
          notes: row.notes,
        },
      }),
    ),
  );

  const attempts = await prisma.userQuestionAttempt.findMany({
    where: { userId: user.id },
    orderBy: { attemptedAt: "desc" },
  });

  const refreshedProfile = await prisma.user.upsert({
    where: { id: user.id },
    create: {
      id: user.id,
      name: user.user_metadata?.name ?? user.email?.split("@")[0] ?? "Learner",
      email: user.email ?? `${user.id}@example.com`,
    },
    update: {
      name: user.user_metadata?.name ?? user.email?.split("@")[0] ?? "Learner",
      email: user.email ?? `${user.id}@example.com`,
    },
  });

  const snapshot = buildSnapshot(
    {
      id: refreshedProfile.id,
      name: refreshedProfile.name,
      email: refreshedProfile.email,
      created_at: refreshedProfile.createdAt.toISOString(),
    } as ProfileRow,
    body.progress,
    attempts.map<AttemptRow>((row) => ({
      question_id: row.questionId,
      selected_answer: row.selectedAnswer,
      is_correct: row.isCorrect,
      attempted_at: row.attemptedAt.toISOString(),
    })),
  );

  return NextResponse.json({ ok: true, snapshot });
}
