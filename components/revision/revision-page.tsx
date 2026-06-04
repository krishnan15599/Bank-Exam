"use client";

import Link from "next/link";
import { subjectMap } from "@/data/subjects";
import { useLearning } from "@/components/providers/learning-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

function topicId(subjectKey: string, topicSlug: string) {
  return `${subjectKey}:${topicSlug}`;
}

export function RevisionPage() {
  const { progress } = useLearning();

  const revisionTopics = progress.revisionTopicIds
    .map((id) => {
      const [subjectKey, topicSlug] = id.split(":");
      const subject = subjectMap[subjectKey as keyof typeof subjectMap];
      const topic = subject?.topics.find((item) => item.slug === topicSlug);
      return subject && topic ? { subject, topic, id } : null;
    })
    .filter((item): item is { subject: (typeof subjectMap)[keyof typeof subjectMap]; topic: (typeof subjectMap)[keyof typeof subjectMap]["topics"][number]; id: string } => item !== null);

  const bookmarkedTopics = progress.bookmarkedTopicIds
    .map((id) => {
      const [subjectKey, topicSlug] = id.split(":");
      const subject = subjectMap[subjectKey as keyof typeof subjectMap];
      const topic = subject?.topics.find((item) => item.slug === topicSlug);
      return subject && topic ? { subject, topic, id } : null;
    })
    .filter((item): item is { subject: (typeof subjectMap)[keyof typeof subjectMap]; topic: (typeof subjectMap)[keyof typeof subjectMap]["topics"][number]; id: string } => item !== null);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Revision List</h1>
        <p className="mt-2 max-w-3xl text-slate-600">
          Keep the topics you want to revisit in one place. Bookmarks and revision flags stay saved in your browser.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revision Topics</CardTitle>
            <CardDescription>Topics you marked for revision.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {revisionTopics.length ? (
              revisionTopics.map(({ subject, topic, id }) => (
                <RevisionItem key={id} subjectTitle={subject.title} topicTitle={topic.title} href={`${subject.route}?topic=${topic.slug}`} />
              ))
            ) : (
              <EmptyState text="No topics in revision list yet. Mark one from any subject page." />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Bookmarks</CardTitle>
            <CardDescription>Important topics you saved for quick access.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {bookmarkedTopics.length ? (
              bookmarkedTopics.map(({ subject, topic, id }) => (
                <RevisionItem key={id} subjectTitle={subject.title} topicTitle={topic.title} href={`${subject.route}?topic=${topic.slug}`} />
              ))
            ) : (
              <EmptyState text="No bookmarks yet. Use the bookmark button on any topic page." />
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

function RevisionItem({
  subjectTitle,
  topicTitle,
  href,
}: {
  subjectTitle: string;
  topicTitle: string;
  href: string;
}) {
  return (
    <Link href={href} className="flex items-center justify-between rounded-2xl border border-border bg-white p-4 transition-colors hover:bg-blue-50/60">
      <div>
        <p className="font-medium text-slate-900">{topicTitle}</p>
        <p className="text-sm text-muted-foreground">{subjectTitle}</p>
      </div>
      <Badge variant="outline">Open</Badge>
    </Link>
  );
}

function EmptyState({ text }: { text: string }) {
  return <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-6 text-sm text-muted-foreground">{text}</div>;
}
