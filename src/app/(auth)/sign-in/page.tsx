import type { Metadata } from "next";
import { SignInForm } from "@/components/auth/sign-in-form";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your DocForge account to access your purchases and downloads.",
  alternates: { canonical: "/sign-in" },
};

export default function SignInPage() {
  return (
    <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
      <h1 className="mb-6 text-center font-display text-2xl font-medium text-foreground">
        Sign in
      </h1>
      <SignInForm />
    </div>
  );
}
