import { ForgotPasswordForm } from "@/features/auth/auth-forms";

export default function Page() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      <ForgotPasswordForm />
    </main>
  );
}
