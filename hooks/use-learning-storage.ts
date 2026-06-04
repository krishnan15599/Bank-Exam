import { useEffect, useRef, useState } from "react";
import type { DashboardAnalytics, LearningSnapshot, AppProgress } from "@/types/bank-exam";

const STORAGE_KEY = "bank-exam-portal-state-v2";

export const initialProgress: AppProgress = {
  completedTopicIds: [],
  bookmarkedTopicIds: [],
  revisionTopicIds: [],
  notesByTopic: {},
  readingProgressByTopic: {},
  activities: [],
};

export const initialAnalytics: DashboardAnalytics = {
  overallProgressPercent: 0,
  completedTopicsCount: 0,
  pendingTopicsCount: 0,
  revisionTopicsCount: 0,
  questionsAttempted: 0,
  questionsSolved: 0,
  accuracyPercent: 0,
  studyStreak: 0,
  revisionCompletionPercent: 0,
  subjectProgress: {},
  weeklyStudyActivity: [],
  monthlyStudyActivity: [],
  recentTopics: [],
};

export const initialSnapshot: LearningSnapshot = {
  profile: null,
  analytics: initialAnalytics,
};

type CachedState = {
  progress: AppProgress;
  snapshot: LearningSnapshot;
};

function readCachedState(): CachedState {
  if (typeof window === "undefined") {
    return { progress: initialProgress, snapshot: initialSnapshot };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { progress: initialProgress, snapshot: initialSnapshot };
    return { progress: initialProgress, snapshot: initialSnapshot, ...JSON.parse(raw) };
  } catch {
    return { progress: initialProgress, snapshot: initialSnapshot };
  }
}

function writeCachedState(state: CachedState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore cache write failures.
  }
}

export function useLearningStorage() {
  const [progress, setProgress] = useState<AppProgress>(initialProgress);
  const [snapshot, setSnapshot] = useState<LearningSnapshot>(initialSnapshot);
  const [hydrated, setHydrated] = useState(false);
  const lastSyncedRef = useRef("");

  useEffect(() => {
    let active = true;

    async function loadState() {
      const cached = readCachedState();

      if (active) {
        setProgress(cached.progress);
        setSnapshot(cached.snapshot);
      }

      try {
        const response = await fetch("/api/me/state", { cache: "no-store" });
        if (!response.ok) throw new Error("Failed to load state");

        const data = (await response.json()) as {
          progress: AppProgress;
          snapshot: LearningSnapshot;
        };

        if (!active) return;

        setProgress(data.progress ?? initialProgress);
        setSnapshot(data.snapshot ?? initialSnapshot);
        lastSyncedRef.current = JSON.stringify(data.progress ?? initialProgress);
        writeCachedState({ progress: data.progress ?? initialProgress, snapshot: data.snapshot ?? initialSnapshot });
      } catch {
        if (!active) return;
        setProgress(cached.progress);
        setSnapshot(cached.snapshot);
        lastSyncedRef.current = JSON.stringify(cached.progress);
      } finally {
        if (active) setHydrated(true);
      }
    }

    void loadState();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    writeCachedState({ progress, snapshot });
  }, [progress, snapshot, hydrated]);

  return {
    progress,
    setProgress,
    snapshot,
    setSnapshot,
    hydrated,
    lastSyncedRef,
  };
}
