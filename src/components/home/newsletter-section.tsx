import { NewsletterForm } from "@/components/newsletter-form";

export function NewsletterSection() {
  return (
    <section className="section-y">
      <div className="container-app flex flex-col items-center gap-4 rounded-lg border border-border bg-surface-2/60 px-6 py-14 text-center">
        <h2 className="font-display text-2xl font-medium text-foreground sm:text-3xl">
          Get new templates first
        </h2>
        <p className="max-w-md text-muted-foreground">
          One email when we ship something new. No spam, unsubscribe anytime.
        </p>
        <div className="mt-2 flex justify-center">
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
