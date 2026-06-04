import Link from "next/link";
import { SignUpForm } from "@/features/auth/auth-forms";

export default function Page() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid w-full items-center gap-10 lg:grid-cols-[1fr_420px]">
        <section className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Join the portal</p>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Create a study workspace that remembers your progress.
          </h1>
          <p className="max-w-xl text-lg leading-8 text-slate-600">
            Your profile, progress, revisions, and attempts are stored in Supabase PostgreSQL and protected by auth.
          </p>
          <Link href="/login" className="inline-flex rounded-full border border-border bg-white px-5 py-3 text-sm font-medium text-slate-900 shadow-sm">
            I already have an account
          </Link>
        </section>
        <SignUpForm />
      </div>
    </main>
  );
}
