import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/supabase/server";
import { prisma } from "@/lib/prisma";
import { buildProgressFromRows, buildSnapshot } from "@/services/learning";
import type { AttemptRow, ProfileRow, TopicProgressRow } from "@/services/learning";

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as {
    questionId: string;
    selectedAnswer: string;
    isCorrect: boolean;
  };

  await prisma.userQuestionAttempt.create({
    data: {
      userId: user.id,
      questionId: body.questionId,
      selectedAnswer: body.selectedAnswer,
      isCorrect: body.isCorrect,
      attemptedAt: new Date(),
    },
  });

  const [profile, progressRows, attempts] = await Promise.all([
    prisma.user.upsert({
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
    }),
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

  const progress = buildProgressFromRows(normalizedProgressRows);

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

  return NextResponse.json({ ok: true, snapshot });
}
