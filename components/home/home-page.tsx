"use client";

import Link from "next/link";
import { ArrowRight, Search, Sparkles, Target, BookCheck, CalendarDays, TrendingUp } from "lucide-react";
import type { ComponentType } from "react";
import { useState } from "react";
import { subjects } from "@/data/subjects";
import { useLearning } from "@/components/providers/learning-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

function topicId(subjectKey: string, topicSlug: string) {
  return `${subjectKey}:${topicSlug}`;
}

export function HomePage() {
  const { progress, analytics, profile, hydrated } = useLearning();
  const [search, setSearch] = useState("");

  const totalTopics = subjects.reduce((count, subject) => count + subject.topics.length, 0);
  const completedCount = analytics.completedTopicsCount;
  const bookmarkedCount = progress.bookmarkedTopicIds.length;
  const revisionCount = analytics.revisionTopicsCount;
  const practiceQuestionsPracticed = analytics.questionsAttempted;
  const progressPercent = analytics.overallProgressPercent;

  const activityItems = progress.activities.slice(0, 5);
  const results = search.trim()
    ? subjects.flatMap((subject) =>
        subject.topics
          .filter((topic) => {
            const haystack = `${subject.title} ${topic.title} ${topic.overview}`.toLowerCase();
            return haystack.includes(search.toLowerCase());
          })
          .map((topic) => ({
            subject,
            topic,
          })),
      )
    : [];

  return (
    <main className="bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.08),_transparent_30%),linear-gradient(to_bottom,_#f8fbff,_#ffffff_40%)]">
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <Card className="overflow-hidden border-blue-100 shadow-soft">
            <CardContent className="relative p-8 sm:p-10">
              <div className="absolute inset-0 bg-hero-grid bg-[size:28px_28px] opacity-50" />
              <div className="relative space-y-6">
                <Badge variant="secondary" className="w-fit gap-2 rounded-full px-3 py-1.5">
                  <Sparkles className="h-3.5 w-3.5" />
                  Clean, fast, beginner-friendly
                </Badge>
                <div className="space-y-3">
                  {profile ? <p className="text-sm font-medium text-primary">Welcome, {profile.name}</p> : null}
                  <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                    Bank Exam Preparation Portal
                  </h1>
                  <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                    A professional study workspace for Quantitative Aptitude, Reasoning, English, Banking Awareness, Computer Knowledge, and Current Affairs.
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <StatCard icon={Target} label="Topics completed" value={`${completedCount}/${totalTopics}`} note={`${progressPercent}% done`} />
                  <StatCard icon={BookCheck} label="Questions practiced" value={`${practiceQuestionsPracticed}`} note="From completed topics" />
                  <StatCard icon={TrendingUp} label="Bookmarks" value={`${bookmarkedCount}`} note="Saved for revision" />
                  <StatCard icon={CalendarDays} label="Revision topics" value={`${revisionCount}`} note="Topics to revisit" />
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button asChild className="w-full sm:w-auto">
                    <Link href="/quantitative-aptitude?topic=number-system" className="inline-flex items-center gap-2">
                      Start with Quant
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" asChild className="w-full sm:w-auto">
                    <Link href="/revision">View revision list</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            {profile ? (
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Profile</CardTitle>
                  <CardDescription>Your account details from Supabase.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Name</span>
                    <span className="font-medium text-slate-900">{profile.name}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Email</span>
                    <span className="font-medium text-slate-900">{profile.email}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Join date</span>
                    <span className="font-medium text-slate-900">{new Date(profile.joinDate).toLocaleDateString()}</span>
                  </div>
                </CardContent>
              </Card>
            ) : null}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Overall progress</CardTitle>
                <CardDescription>Track your journey across all subjects.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-3xl font-semibold text-slate-900">{progressPercent}%</div>
                    <p className="text-sm text-muted-foreground">Topic completion rate</p>
                  </div>
                  <Badge variant="success">{hydrated ? "Synced locally" : "Loading..."}</Badge>
                </div>
                <Progress value={progressPercent} />
                <div className="grid grid-cols-2 gap-3">
                  <MiniMetric label="Subjects" value="6" />
                  <MiniMetric label="Total topics" value={`${totalTopics}`} />
                  <MiniMetric label="Accuracy" value={`${analytics.accuracyPercent}%`} />
                  <MiniMetric label="Study streak" value={`${analytics.studyStreak}d`} />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Search topics</CardTitle>
                <CardDescription>Find any subject or topic instantly.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search topics across all subjects"
                    className="pl-10"
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  Try "percentage", "blood relation", "repo rate", or "operating system".
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {subjects.map((subject) => {
            const completed = subject.topics.filter((topic) => progress.completedTopicIds.includes(topicId(subject.key, topic.slug))).length;
            const percent = Math.round((completed / subject.topics.length) * 100);

            return (
              <Card key={subject.key} className="border-slate-200 shadow-sm transition-transform hover:-translate-y-0.5">
                <CardHeader>
                  <Badge className="w-fit bg-blue-50 text-blue-700">{subject.title}</Badge>
                  <CardTitle className="text-xl">{subject.title}</CardTitle>
                  <CardDescription>{subject.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Progress value={percent} />
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <span>{completed} of {subject.topics.length} completed</span>
                    <span>{percent}%</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {subject.topics.slice(0, 4).map((topic) => (
                      <Badge key={topic.slug} variant="outline" className="rounded-full">
                        {topic.title}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full" asChild>
                    <Link href={`${subject.route}?topic=${subject.topics[0].slug}`}>Open subject</Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-10 sm:px-6 lg:grid-cols-[1.45fr_1fr] lg:px-8">
        <Card>
          <CardHeader>
            <CardTitle>Search results</CardTitle>
            <CardDescription>Instant matches from all subjects and topics.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!search.trim() ? (
              <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-6 text-sm text-muted-foreground">
                Start typing to surface matching topics and jump directly into study mode.
              </div>
            ) : results.length ? (
              results.slice(0, 10).map(({ subject, topic }) => (
                <Link
                  key={`${subject.key}:${topic.slug}`}
                  href={`${subject.route}?topic=${topic.slug}`}
                  className="flex items-center justify-between rounded-2xl border border-border bg-white p-4 transition-colors hover:bg-blue-50/60"
                >
                  <div>
                    <p className="font-medium text-slate-900">{topic.title}</p>
                    <p className="text-sm text-muted-foreground">{subject.title}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-primary" />
                </Link>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-border p-6 text-sm text-muted-foreground">
                No topic found for "{search}".
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent study activity</CardTitle>
            <CardDescription>Your latest bookmarks, completion updates, and notes.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {activityItems.length ? (
              activityItems.map((activity) => (
                <div key={activity.id} className="rounded-2xl border border-border bg-white p-4">
                  <p className="font-medium text-slate-900">{activity.message}</p>
                  <p className="text-xs text-muted-foreground">
                    {activity.createdAt ? new Date(activity.createdAt).toLocaleString() : "Just now"}
                  </p>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-border p-6 text-sm text-muted-foreground">
                Your recent actions will appear here after you start marking topics and saving notes.
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weekly study activity</CardTitle>
            <CardDescription>Activity from the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {analytics.weeklyStudyActivity.map((item) => (
              <div key={item.label} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-700">{item.label}</span>
                  <span className="text-muted-foreground">{item.count}</span>
                </div>
                <Progress value={Math.min(item.count * 20, 100)} />
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
      <Separator />
    </main>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  note,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
  note: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-sm">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-sm font-medium text-slate-700">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-slate-900">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{note}</p>
    </div>
  );
}

function MiniMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-3">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 text-lg font-semibold text-slate-900">{value}</p>
    </div>
  );
}
