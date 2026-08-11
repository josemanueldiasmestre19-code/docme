import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-app flex min-h-[calc(100vh-4rem)] items-center justify-center py-16">
      <div className="w-full max-w-sm">
        <Link
          href="/"
          className="mb-8 flex justify-center font-display text-xl font-medium tracking-tight text-foreground"
        >
          DocForge
        </Link>
        {children}
      </div>
    </div>
  );
}
