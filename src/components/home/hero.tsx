import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, var(--brand-accent-subtle) 0%, transparent 70%)",
        }}
      />
      <div className="container-app relative grid gap-12 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
        <div className="flex flex-col gap-6">
          <span className="w-fit rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            For founders, agencies &amp; operators
          </span>
          <h1 className="font-display text-4xl leading-[1.1] font-medium tracking-tight text-balance text-foreground sm:text-5xl lg:text-[3.5rem]">
            Professional documents.
            <br />
            Ready for business.
          </h1>
          <p className="max-w-lg text-lg text-muted-foreground">
            Pitch decks, financial models, contracts, and HR kits — reviewed, editable,
            and structured the way serious investors, lawyers, and operators already
            expect. No lorem ipsum, no rebuilding from scratch.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button size="lg" render={<Link href="/catalog" />}>
              Browse templates
              <ArrowRight aria-hidden className="size-4" />
            </Button>
            <Button size="lg" variant="secondary" render={<Link href="/category/startup-toolkits" />}>
              See bundles
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <HeroDocumentStack />
        </div>
      </div>
    </section>
  );
}

function HeroDocumentStack() {
  return (
    <div className="relative flex h-80 items-center justify-center sm:h-96">
      <div className="absolute h-64 w-48 -rotate-6 rounded-md border border-border bg-surface shadow-sm sm:h-72 sm:w-56" />
      <div className="absolute h-64 w-48 rotate-3 rounded-md border border-border bg-surface shadow-sm sm:h-72 sm:w-56" />
      <div className="relative flex h-72 w-52 flex-col gap-3 rounded-md border border-border bg-card p-5 shadow-md sm:h-80 sm:w-60">
        <div className="h-2 w-2/3 rounded-full bg-brand-accent" />
        <div className="mt-2 flex flex-col gap-2">
          <div className="h-1.5 w-full rounded-full bg-muted" />
          <div className="h-1.5 w-5/6 rounded-full bg-muted" />
          <div className="h-1.5 w-4/6 rounded-full bg-muted" />
        </div>
        <div className="mt-4 h-20 rounded-sm border border-dashed border-border" />
        <div className="mt-auto flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-wide text-muted-foreground uppercase">
            v2.3 · .pptx
          </span>
          <span className="font-heading text-sm font-semibold text-positive">$49</span>
        </div>
      </div>
    </div>
  );
}
