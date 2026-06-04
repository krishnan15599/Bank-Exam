import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/supabase/server";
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

  const { error } = await supabase.from("user_question_attempts").insert({
    user_id: user.id,
    question_id: body.questionId,
    selected_answer: body.selectedAnswer,
    is_correct: body.isCorrect,
    attempted_at: new Date().toISOString(),
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const [profileResult, progressResult, attemptsResult] = await Promise.all([
    supabase.from("users").select("id,name,email,created_at").eq("id", user.id).maybeSingle(),
    supabase
      .from("user_topic_progress")
      .select("topic_id,completed,revision_required,bookmarked,completed_at,revision_completed_at,reading_progress,notes,updated_at")
      .eq("user_id", user.id),
    supabase
      .from("user_question_attempts")
      .select("question_id,selected_answer,is_correct,attempted_at")
      .eq("user_id", user.id)
      .order("attempted_at", { ascending: false }),
  ]);

  const progressRows = (progressResult.data ?? []) as TopicProgressRow[];
  const attempts = (attemptsResult.data ?? []) as AttemptRow[];
  const progress = buildProgressFromRows(progressRows);

  const snapshot = buildSnapshot(profileResult.data as ProfileRow | null, progress, attempts);

  return NextResponse.json({ ok: true, snapshot });
}
