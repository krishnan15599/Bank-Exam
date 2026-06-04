import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/supabase/server";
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

  const profile = profileResult.data as ProfileRow | null;
  const progressRows = (progressResult.data ?? []) as TopicProgressRow[];
  const attempts = (attemptsResult.data ?? []) as AttemptRow[];
  const progress = buildProgressFromRows(
    progressRows.length
      ? progressRows
      : defaultProgressRows({
          completedTopicIds: [],
          bookmarkedTopicIds: [],
          revisionTopicIds: [],
          notesByTopic: {},
          readingProgressByTopic: {},
          activities: [],
        }),
  );
  const snapshot = buildSnapshot(profile, progress, attempts);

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
  const existingResult = await supabase
    .from("user_topic_progress")
    .select("topic_id,completed,revision_required,bookmarked,completed_at,revision_completed_at,reading_progress,notes,updated_at")
    .eq("user_id", user.id);
  const existingRows = (existingResult.data ?? []) as TopicProgressRow[];
  const existingMap = new Map(existingRows.map((row) => [row.topic_id, row]));
  const rows = defaultProgressRows(body.progress).map((row) => {
    const existing = existingMap.get(row.topic_id);
    return {
      ...row,
      completed_at: row.completed ? existing?.completed_at ?? row.completed_at : null,
      revision_completed_at: row.revision_required ? existing?.revision_completed_at ?? null : null,
      updated_at: new Date().toISOString(),
    };
  });

  const { error } = await supabase.from("user_topic_progress").upsert(
    rows.map((row) => ({
      user_id: user.id,
      topic_id: row.topic_id,
      completed: row.completed,
      revision_required: row.revision_required,
      bookmarked: row.bookmarked,
      completed_at: row.completed_at,
      revision_completed_at: row.revision_completed_at,
      reading_progress: row.reading_progress,
      notes: row.notes,
      updated_at: row.updated_at,
    })),
    { onConflict: "user_id,topic_id" },
  );

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const attemptsResult = await supabase
    .from("user_question_attempts")
    .select("question_id,selected_answer,is_correct,attempted_at")
    .eq("user_id", user.id)
    .order("attempted_at", { ascending: false });

  const profileResult = await supabase.from("users").select("id,name,email,created_at").eq("id", user.id).maybeSingle();
  const snapshot = buildSnapshot(profileResult.data as ProfileRow | null, body.progress, (attemptsResult.data ?? []) as AttemptRow[]);

  return NextResponse.json({ ok: true, snapshot });
}
