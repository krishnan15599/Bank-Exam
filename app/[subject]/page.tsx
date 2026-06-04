import { notFound } from "next/navigation";
import { SubjectPage } from "@/components/subject/subject-page";
import { subjects } from "@/data/subjects";
import type { SubjectKey } from "@/types/bank-exam";

export function generateStaticParams() {
  return subjects.map((subject) => ({ subject: subject.key }));
}

export default async function SubjectRoute({
  params,
  searchParams,
}: {
  params: Promise<{ subject: string }>;
  searchParams?: Promise<{ topic?: string }>;
}) {
  const { subject } = await params;
  const subjectKey = subject as SubjectKey;
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const subjectExists = subjects.some((subject) => subject.key === subjectKey);

  if (!subjectExists) {
    notFound();
  }

  return <SubjectPage subjectKey={subjectKey} initialTopicSlug={resolvedSearchParams?.topic} />;
}
