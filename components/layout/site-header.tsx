import Link from "next/link";
import { BookOpenText, LayoutDashboard, NotebookPen, RefreshCcw, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createSupabaseServerClient } from "@/supabase/server";
import { logoutAction } from "@/features/auth/actions";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/revision", label: "Revision", icon: RefreshCcw },
  { href: "/notes", label: "Notes", icon: NotebookPen },
];

export async function SiteHeader() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="border-b border-border/60 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <Link href="/" className="flex items-center gap-3 self-start">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
            <BookOpenText className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Bank Exam Prep
            </span>
            <span className="block text-sm text-muted-foreground">
              IndiaBix-inspired study portal
            </span>
          </span>
        </Link>

        <nav className="flex w-full items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible lg:w-auto lg:justify-end">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Button key={item.href} variant="outline" size="sm" className="shrink-0 rounded-full px-4" asChild>
                <Link href={item.href} className="flex items-center gap-2">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              </Button>
            );
          })} 
          {user ? (
            <form action={logoutAction}>
              <Button variant="outline" size="sm" className="shrink-0 rounded-full px-4" type="submit">
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </form>
          ) : (
            <Button variant="outline" size="sm" className="shrink-0 rounded-full px-4" asChild>
              <Link href="/login">Login</Link>
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}
