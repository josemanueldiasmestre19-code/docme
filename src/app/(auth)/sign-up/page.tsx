import type { Metadata } from "next";
import { SignUpForm } from "@/components/auth/sign-up-form";

export const metadata: Metadata = {
  title: "Create an account",
  description: "Create a DocForge account to purchase and download business document templates.",
  alternates: { canonical: "/sign-up" },
};

export default function SignUpPage() {
  return (
    <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
      <h1 className="mb-6 text-center font-display text-2xl font-medium text-foreground">
        Create your account
      </h1>
      <SignUpForm />
    </div>
  );
}
