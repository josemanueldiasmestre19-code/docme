import { DashboardNav } from "@/components/dashboard/dashboard-nav";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-app section-y">
      <h1 className="mb-8 font-display text-3xl font-medium text-foreground sm:text-4xl">
        Dashboard
      </h1>
      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <DashboardNav />
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
