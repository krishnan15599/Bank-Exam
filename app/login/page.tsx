import Link from "next/link";
import { SignInForm } from "@/features/auth/auth-forms";

export default function Page() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid w-full items-center gap-10 lg:grid-cols-[1fr_420px]">
        <section className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Bank Exam Preparation</p>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Login to continue your study streak and revision plan.
          </h1>
          <p className="max-w-xl text-lg leading-8 text-slate-600">
            Track progress, save answers, and revisit bookmarked topics from anywhere with Supabase-powered sync.
          </p>
          <Link href="/sign-up" className="inline-flex rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-sm">
            Create a new account
          </Link>
        </section>
        <SignInForm />
      </div>
    </main>
  );
}
