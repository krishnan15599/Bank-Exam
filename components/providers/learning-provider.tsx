"use client";

import React, { createContext, useContext, useEffect } from "react";
import { useLearningStorage } from "@/hooks/use-learning-storage";
import type { AppProgress, DashboardAnalytics, LearningSnapshot, UserProfile, Activity } from "@/types/bank-exam";

type ProgressPayload = { subjectKey: string; topicSlug: string; title: string };

type LearningContextValue = {
  progress: AppProgress;
  analytics: DashboardAnalytics;
  profile: UserProfile | null;
  hydrated: boolean;
  toggleComplete: (topicId: string, payload: ProgressPayload) => void;
  toggleBookmark: (topicId: string, payload: ProgressPayload) => void;
  toggleRevision: (topicId: string, payload: ProgressPayload) => void;
  updateReadingProgress: (topicId: string, value: number, payload: ProgressPayload) => void;
  saveNote: (topicId: string, note: string, payload: ProgressPayload) => void;
  clearNote: (topicId: string) => void;
  recordAttempt: (payload: { questionId: string; selectedAnswer: string; isCorrect: boolean }) => Promise<void>;
};

const LearningContext = createContext<LearningContextValue | null>(null);

function createActivity(
  topicId: string,
  message: string,
  payload: ProgressPayload,
): Activity {
  return {
    id: `${topicId}-${Date.now()}`,
    message,
    topicSlug: payload.topicSlug,
    subjectKey: payload.subjectKey as Activity["subjectKey"],
    createdAt: new Date().toISOString(),
  };
}

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const { progress, setProgress, snapshot, setSnapshot, hydrated, lastSyncedRef } = useLearningStorage();

  useEffect(() => {
    if (!hydrated) return;

    const serializedProgress = JSON.stringify(progress);
    if (serializedProgress === lastSyncedRef.current) return;
    lastSyncedRef.current = serializedProgress;

    let cancelled = false;

    async function sync() {
      try {
        const response = await fetch("/api/me/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ progress }),
        });

        if (!response.ok || cancelled) return;

        const data = (await response.json()) as { snapshot: LearningSnapshot };
        if (data.snapshot) {
          setSnapshot(data.snapshot);
        }
      } catch {
        // Keep the local cache as the fallback source of truth.
      }
    }

    void sync();

    return () => {
      cancelled = true;
    };
  }, [hydrated, progress, setSnapshot, lastSyncedRef]);

  const updateState = (updater: (current: AppProgress) => AppProgress) => {
    setProgress((current) => {
      const next = updater(current);
      return next;
    });
  };

  const toggleComplete: LearningContextValue["toggleComplete"] = (topicId, payload) => {
    updateState((current) => {
      const completedTopicIds = current.completedTopicIds.includes(topicId)
        ? current.completedTopicIds.filter((id) => id !== topicId)
        : [...current.completedTopicIds, topicId];

      const next = { ...current, completedTopicIds };
      return {
        ...next,
        activities: [
          createActivity(
            topicId,
            completedTopicIds.includes(topicId) ? `Marked ${payload.title} as completed` : `Marked ${payload.title} as incomplete`,
            payload,
          ),
          ...current.activities,
        ].slice(0, 12),
      };
    });
  };

  const toggleBookmark: LearningContextValue["toggleBookmark"] = (topicId, payload) => {
    updateState((current) => {
      const bookmarkedTopicIds = current.bookmarkedTopicIds.includes(topicId)
        ? current.bookmarkedTopicIds.filter((id) => id !== topicId)
        : [...current.bookmarkedTopicIds, topicId];

      const next = { ...current, bookmarkedTopicIds };
      return {
        ...next,
        activities: [
          createActivity(
            topicId,
            bookmarkedTopicIds.includes(topicId) ? `Bookmarked ${payload.title}` : `Removed bookmark for ${payload.title}`,
            payload,
          ),
          ...current.activities,
        ].slice(0, 12),
      };
    });
  };

  const toggleRevision: LearningContextValue["toggleRevision"] = (topicId, payload) => {
    updateState((current) => {
      const revisionTopicIds = current.revisionTopicIds.includes(topicId)
        ? current.revisionTopicIds.filter((id) => id !== topicId)
        : [...current.revisionTopicIds, topicId];

      const next = { ...current, revisionTopicIds };
      return {
        ...next,
        activities: [
          createActivity(
            topicId,
            revisionTopicIds.includes(topicId) ? `Added ${payload.title} to revision list` : `Removed ${payload.title} from revision list`,
            payload,
          ),
          ...current.activities,
        ].slice(0, 12),
      };
    });
  };

  const updateReadingProgress: LearningContextValue["updateReadingProgress"] = (topicId, value, payload) => {
    updateState((current) => ({
      ...current,
      readingProgressByTopic: { ...current.readingProgressByTopic, [topicId]: value },
      activities: [
        createActivity(topicId, `Updated reading progress for ${payload.title}`, payload),
        ...current.activities,
      ].slice(0, 12),
    }));
  };

  const saveNote: LearningContextValue["saveNote"] = (topicId, note, payload) => {
    updateState((current) => ({
      ...current,
      notesByTopic: { ...current.notesByTopic, [topicId]: note },
      activities: [
        createActivity(topicId, `Updated notes for ${payload.title}`, payload),
        ...current.activities,
      ].slice(0, 12),
    }));
  };

  const clearNote: LearningContextValue["clearNote"] = (topicId) => {
    updateState((current) => {
      const notesByTopic = { ...current.notesByTopic };
      delete notesByTopic[topicId];
      return { ...current, notesByTopic };
    });
  };

  const recordAttempt: LearningContextValue["recordAttempt"] = async (payload) => {
    const response = await fetch("/api/me/attempts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      const data = (await response.json()) as { snapshot?: LearningSnapshot };
      if (data.snapshot) {
        setSnapshot(data.snapshot);
      }
    }
  };

  return (
    <LearningContext.Provider
      value={{
        progress,
        analytics: snapshot.analytics,
        profile: snapshot.profile,
        hydrated,
        toggleComplete,
        toggleBookmark,
        toggleRevision,
        updateReadingProgress,
        saveNote,
        clearNote,
        recordAttempt,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const context = useContext(LearningContext);
  if (!context) {
    throw new Error("useLearning must be used inside LearningProvider");
  }

  return context;
}
