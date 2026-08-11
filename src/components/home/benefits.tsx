import { FileCheck2, RefreshCcw, ShieldCheck, Zap } from "lucide-react";

const benefits = [
  {
    icon: FileCheck2,
    title: "Reviewed, not generic",
    description: "Every template is structured around what investors, lawyers, and operators actually expect to see.",
  },
  {
    icon: Zap,
    title: "Instant, secure delivery",
    description: "Files unlock in your dashboard the moment payment clears, behind a signed download link.",
  },
  {
    icon: RefreshCcw,
    title: "Updates included",
    description: "When we revise a template, your entitlement covers the new version — no repurchasing.",
  },
  {
    icon: ShieldCheck,
    title: "Clear licensing",
    description: "One license per business, spelled out in plain language on every product page.",
  },
];

export function Benefits() {
  return (
    <section className="section-y border-b border-border">
      <div className="container-app grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit) => (
          <div key={benefit.title} className="flex flex-col gap-3">
            <span className="flex size-10 items-center justify-center rounded-md bg-brand-accent-subtle text-brand-accent">
              <benefit.icon aria-hidden className="size-5" />
            </span>
            <h3 className="font-heading text-sm font-medium text-foreground">{benefit.title}</h3>
            <p className="text-sm text-muted-foreground">{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
