"use client";

import Link from "next/link";
import { subjects, subjectMap } from "@/data/subjects";
import { useLearning } from "@/components/providers/learning-provider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function NotesPage() {
  const { progress } = useLearning();

  const notes = Object.entries(progress.notesByTopic)
    .map(([topicId, note]) => {
      const [subjectKey, topicSlug] = topicId.split(":");
      const subject = subjectMap[subjectKey as keyof typeof subjectMap];
      const topic = subject?.topics.find((item) => item.slug === topicSlug);
      return subject && topic && note
        ? { topicId, subjectTitle: subject.title, topicTitle: topic.title, href: `${subject.route}?topic=${topic.slug}`, note }
        : null;
    })
    .filter(
      (
        item,
      ): item is {
        topicId: string;
        subjectTitle: string;
        topicTitle: string;
        href: string;
        note: string;
      } => item !== null,
    );

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Notes</h1>
        <p className="mt-2 max-w-3xl text-slate-600">
          Quick personal revisions, stored locally on this device and linked to each topic.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card>
          <CardHeader>
            <CardTitle>Saved Notes</CardTitle>
            <CardDescription>Your recent topic notes and revision reminders.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {notes.length ? (
              notes.map((item) => (
                <Link
                  key={item.topicId}
                  href={item.href}
                  className="block rounded-2xl border border-border bg-white p-4 transition-colors hover:bg-blue-50/60"
                >
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium text-slate-900">{item.topicTitle}</p>
                      <p className="text-sm text-muted-foreground">{item.subjectTitle}</p>
                    </div>
                    <Badge variant="outline">Open topic</Badge>
                  </div>
                  <p className="text-sm leading-6 text-slate-700">{item.note}</p>
                </Link>
              ))
            ) : (
              <EmptyState />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Study map</CardTitle>
            <CardDescription>Jump to any subject and add fresh notes.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {subjects.map((subject) => (
              <Link
                key={subject.key}
                href={`${subject.route}?topic=${subject.topics[0].slug}`}
                className="block rounded-2xl border border-border bg-white p-4 text-sm transition-colors hover:bg-slate-50"
              >
                <p className="font-medium text-slate-900">{subject.title}</p>
                <p className="text-muted-foreground">{subject.topics.length} topics</p>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

function EmptyState() {
  return <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-6 text-sm text-muted-foreground">No notes yet. Add a quick note from any topic page.</div>;
}
