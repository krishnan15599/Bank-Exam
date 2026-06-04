"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Bookmark, BookmarkCheck, CheckCircle2, Eye, PencilLine, Search, Sparkles } from "lucide-react";
import { subjects } from "@/data/subjects";
import { useLearning } from "@/components/providers/learning-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { PracticeQuestion, SubjectKey } from "@/types/bank-exam";

type SubjectPageProps = {
  subjectKey: SubjectKey;
  initialTopicSlug?: string;
};

function topicId(subjectKey: string, topicSlug: string) {
  return `${subjectKey}:${topicSlug}`;
}

export function SubjectPage({ subjectKey, initialTopicSlug }: SubjectPageProps) {
  const subject = subjects.find((entry) => entry.key === subjectKey) ?? subjects[0];
  const defaultTopic = subject.topics.find((topic) => topic.slug === initialTopicSlug) ?? subject.topics[0];
  const { progress, hydrated, toggleBookmark, toggleComplete, toggleRevision, updateReadingProgress, saveNote, recordAttempt } =
    useLearning();
  const [search, setSearch] = useState("");
  const [activeTopicSlug, setActiveTopicSlug] = useState(defaultTopic.slug);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [revealedQuestions, setRevealedQuestions] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveTopicSlug(defaultTopic.slug);
  }, [defaultTopic.slug]);

  const filteredTopics = useMemo(() => {
    const value = search.trim().toLowerCase();
    if (!value) return subject.topics;
    return subject.topics.filter((topic) => `${topic.title} ${topic.overview}`.toLowerCase().includes(value));
  }, [search, subject.topics]);

  const activeTopic = subject.topics.find((topic) => topic.slug === activeTopicSlug) ?? defaultTopic;
  const id = topicId(subject.key, activeTopic.slug);
  const isCompleted = progress.completedTopicIds.includes(id);
  const isBookmarked = progress.bookmarkedTopicIds.includes(id);
  const isRevision = progress.revisionTopicIds.includes(id);
  const noteValue = progress.notesByTopic[id] ?? "";
  const readingProgress = progress.readingProgressByTopic[id] ?? 0;
  const completedCount = subject.topics.filter((topic) => progress.completedTopicIds.includes(topicId(subject.key, topic.slug))).length;
  const percent = Math.round((completedCount / subject.topics.length) * 100);

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="gap-2">
            <Sparkles className="h-3.5 w-3.5" />
            {subject.title}
          </Badge>
          <Badge variant="outline">{subject.topics.length} topics</Badge>
          <Badge variant="success">{hydrated ? "Progress saved locally" : "Loading progress..."}</Badge>
        </div>
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{subject.title}</h1>
          <p className="mt-2 max-w-3xl text-slate-600">{subject.description}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)_280px]">
        <aside className="h-fit rounded-3xl border border-border bg-white p-4 shadow-sm lg:sticky lg:top-24">
          <div className="mb-4 space-y-3">
            <div>
              <p className="text-sm font-medium text-slate-900">Subtopics</p>
              <p className="text-xs text-muted-foreground">Search and jump instantly.</p>
            </div>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search subtopics" className="pl-10" />
            </div>
          </div>

          <div className="topic-scroll max-h-[42vh] space-y-2 overflow-auto pr-1 lg:max-h-[calc(100vh-15rem)]">
            {filteredTopics.map((topic) => {
              const itemId = topicId(subject.key, topic.slug);
              const active = activeTopic.slug === topic.slug;
              const completed = progress.completedTopicIds.includes(itemId);

              return (
                <Link
                  key={topic.slug}
                  href={`/${subject.key}?topic=${topic.slug}`}
                  onClick={() => setActiveTopicSlug(topic.slug)}
                  className={cn(
                    "flex items-center justify-between rounded-2xl border px-3 py-3 text-sm transition-colors",
                    active ? "border-primary bg-blue-50 text-slate-900" : "border-border bg-white hover:bg-slate-50",
                  )}
                >
                  <span className="pr-2">{topic.title}</span>
                  {completed ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" /> : <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />}
                </Link>
              );
            })}
          </div>
        </aside>

        <section className="space-y-6">
          <Card className="border-blue-100 shadow-soft">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-2xl sm:text-2xl">{activeTopic.title}</CardTitle>
                  <CardDescription className="mt-1">{activeTopic.overview}</CardDescription>
                </div>
                <div className="grid w-full gap-2 sm:flex sm:w-auto sm:flex-wrap">
                  <Button
                    variant={isBookmarked ? "secondary" : "outline"}
                    className="w-full sm:w-auto"
                    onClick={() =>
                      toggleBookmark(id, {
                        subjectKey: subject.key,
                        topicSlug: activeTopic.slug,
                        title: activeTopic.title,
                      })
                    }
                  >
                    {isBookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                    {isBookmarked ? "Bookmarked" : "Bookmark"}
                  </Button>
                  <Button
                    variant={isRevision ? "secondary" : "outline"}
                    className="w-full sm:w-auto"
                    onClick={() =>
                      toggleRevision(id, {
                        subjectKey: subject.key,
                        topicSlug: activeTopic.slug,
                        title: activeTopic.title,
                      })
                    }
                  >
                    <Eye className="h-4 w-4" />
                    {isRevision ? "In revision list" : "Add to revision"}
                  </Button>
                  <Button
                    className="w-full sm:w-auto"
                    onClick={() =>
                      toggleComplete(id, {
                        subjectKey: subject.key,
                        topicSlug: activeTopic.slug,
                        title: activeTopic.title,
                      })
                    }
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {isCompleted ? "Mark incomplete" : "Mark completed"}
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subject progress</span>
                <span className="font-medium text-slate-900">
                  {completedCount}/{subject.topics.length} topics
                </span>
              </div>
              <Progress value={percent} />
              <p className="text-sm text-muted-foreground">{percent}% of this subject is completed.</p>
            </CardContent>
          </Card>

          <ContentBlock title="Theory Notes" items={activeTopic.theoryNotes} />
          <ContentBlock title="Important Points" items={activeTopic.importantPoints} variant="accent" />
          <ContentBlock title="Shortcut Tricks" items={activeTopic.examTricks} variant="tricks" />

          <Card>
            <CardHeader>
              <CardTitle>Formula Box</CardTitle>
              <CardDescription>Keep the quick rules at hand for revision.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-2">
              {activeTopic.formulaBox.map((formula, index) => (
                <div key={index} className="rounded-2xl border border-blue-100 bg-blue-50 p-4 text-sm text-slate-700">
                  {formula}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Previous Year Questions</CardTitle>
              <CardDescription>Common exam patterns to keep in mind while revising.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {activeTopic.previousYearQuestions.map((question, index) => (
                <div key={index} className="rounded-2xl border border-border bg-white p-4 text-sm text-slate-700">
                  {question}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Practice Questions</CardTitle>
              <CardDescription>Solve these before looking at the explanations.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeTopic.practiceQuestions.map((question, index) => (
                <PracticeQuestionCard
                  key={question.id}
                  index={index}
                  question={question}
                  selectedAnswer={selectedAnswers[question.id] ?? ""}
                  revealed={Boolean(revealedQuestions[question.id])}
                  onSelect={(value) => setSelectedAnswers((current) => ({ ...current, [question.id]: value }))}
                  onSubmit={async () => {
                    if (!(question.id in selectedAnswers)) return;
                    const answerIndex = Number(selectedAnswers[question.id]);
                    const isCorrect = answerIndex === question.answerIndex;
                    await recordAttempt({
                      questionId: question.id,
                      selectedAnswer: selectedAnswers[question.id] ?? "",
                      isCorrect,
                    });
                    setRevealedQuestions((current) => ({ ...current, [question.id]: true }));
                  }}
                />
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Detailed Solutions</CardTitle>
              <CardDescription>Follow the step-by-step approach for revision.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {activeTopic.detailedSolutions.map((solution, index) => (
                <div key={index} className="rounded-2xl border border-border bg-white p-4 text-sm text-slate-700">
                  {solution}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Revision Notes</CardTitle>
              <CardDescription>Short points to revisit before mock tests.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {activeTopic.revisionNotes.map((note, index) => (
                <div key={index} className="rounded-2xl border border-border bg-white p-4 text-sm text-slate-700">
                  {note}
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        <aside className="h-fit space-y-4 lg:sticky lg:top-24">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Topic progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Progress value={isCompleted ? 100 : 35} />
              <p className="text-sm text-muted-foreground">
                {isCompleted ? "Completed" : "In progress"} for this topic.
              </p>
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <CheckCircle2 className={cn("h-4 w-4", isCompleted ? "text-emerald-600" : "text-slate-400")} />
                {isCompleted ? "Saved to your study log" : "Tap complete when you finish"}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Revision status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Badge variant={isRevision ? "success" : "outline"}>{isRevision ? "In revision list" : "Not flagged yet"}</Badge>
              <p className="text-sm text-muted-foreground">
                Bookmarked topics and revision topics help you return to the right material quickly.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick notes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Textarea
                value={noteValue}
                onChange={(event) =>
                  saveNote(id, event.target.value, {
                    subjectKey: subject.key,
                    topicSlug: activeTopic.slug,
                    title: activeTopic.title,
                  })
                }
                placeholder="Write short revision notes..."
              />
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() =>
                    saveNote(id, "", {
                      subjectKey: subject.key,
                      topicSlug: activeTopic.slug,
                      title: activeTopic.title,
                    })
                  }
                >
                  <PencilLine className="h-4 w-4" />
                  Clear
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Reading progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <input
                type="range"
                min={0}
                max={100}
                value={readingProgress}
                onChange={(event) =>
                  updateReadingProgress(id, Number(event.target.value), {
                    subjectKey: subject.key,
                    topicSlug: activeTopic.slug,
                    title: activeTopic.title,
                  })
                }
                className="w-full accent-blue-600"
              />
              <div className="flex items-center justify-between text-sm text-slate-700">
                <span>Reading progress</span>
                <span>{readingProgress}%</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Use this slider to capture how far through the lesson you have read.
              </p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </main>
  );
}

function ContentBlock({
  title,
  items,
  variant = "default",
}: {
  title: string;
  items: string[];
  variant?: "default" | "accent" | "tricks";
}) {
  const styles =
    variant === "accent"
      ? "border-blue-100 bg-blue-50"
      : variant === "tricks"
        ? "border-amber-100 bg-amber-50"
        : "border-border bg-white";

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>Beginner-friendly notes arranged for quick revision.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((item, index) => (
          <div key={index} className={cn("rounded-2xl border p-4 text-sm text-slate-700", styles)}>
            {item}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function PracticeQuestionCard({
  index,
  question,
  selectedAnswer,
  revealed,
  onSelect,
  onSubmit,
}: {
  index: number;
  question: PracticeQuestion;
  selectedAnswer: string;
  revealed: boolean;
  onSelect: (value: string) => void;
  onSubmit: () => Promise<void>;
}) {
  return (
    <div className="rounded-3xl border border-border bg-slate-50 p-5">
      <div className="flex items-start justify-between gap-4">
        <p className="font-medium text-slate-900">
          {index + 1}. {question.question}
        </p>
        <Badge variant="outline">MCQ</Badge>
      </div>
      <div className="mt-4 grid gap-2 md:grid-cols-2">
        {question.options.map((option, optionIndex) => {
          const optionValue = String(optionIndex);
          const isSelected = selectedAnswer === optionValue;
          const correct = revealed && optionIndex === question.answerIndex;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onSelect(optionValue)}
              className={cn(
                "rounded-2xl border px-4 py-3 text-left text-sm transition-colors",
                isSelected ? "border-primary bg-blue-50 text-slate-900" : "border-border bg-white text-slate-700",
                correct ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "",
              )}
            >
              {String.fromCharCode(65 + optionIndex)}. {option}
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">Choose an option, then submit to reveal the explanation.</p>
        <Button type="button" onClick={onSubmit}>
          Submit
        </Button>
      </div>
      {revealed ? (
        <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50 p-4 text-sm text-slate-700">
          <p className="font-medium text-slate-900">Answer: {String.fromCharCode(65 + question.answerIndex)}</p>
          <p className="mt-1">{question.explanation}</p>
        </div>
      ) : null}
    </div>
  );
}
