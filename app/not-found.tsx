import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">404</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">Topic not found</h1>
      <p className="mt-2 text-slate-600">The page you’re looking for is not available.</p>
      <Button className="mt-6" asChild>
        <Link href="/">Back to dashboard</Link>
      </Button>
    </main>
  );
}
