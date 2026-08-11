import Link from "next/link";
import { getCategories } from "@/lib/data/categories";
import { NewsletterForm } from "@/components/newsletter-form";

export async function SiteFooter() {
  const categories = await getCategories();
  const featuredCategories = categories.slice(0, 6);

  return (
    <footer className="border-t border-border bg-surface-2/40">
      <div className="container-app grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="flex flex-col gap-4">
          <Link href="/" className="font-display text-xl font-medium tracking-tight text-foreground">
            DocForge
          </Link>
          <p className="max-w-xs text-sm text-muted-foreground">
            Professional documents. Ready for business. Pitch decks, financial models,
            contracts, and HR kits built the way top teams expect.
          </p>
          <div className="mt-2">
            <p className="mb-2 text-sm font-medium text-foreground">Get new templates first</p>
            <NewsletterForm />
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Shop
          </p>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Link href="/catalog" className="text-foreground/80 transition-colors hover:text-brand-accent">
                Browse all templates
              </Link>
            </li>
            {featuredCategories.map((category) => (
              <li key={category.id}>
                <Link
                  href={`/category/${category.slug}`}
                  className="text-foreground/80 transition-colors hover:text-brand-accent"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Resources
          </p>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Link href="/blog" className="text-foreground/80 transition-colors hover:text-brand-accent">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/dashboard" className="text-foreground/80 transition-colors hover:text-brand-accent">
                Your dashboard
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Legal
          </p>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Link href="/legal/terms" className="text-foreground/80 transition-colors hover:text-brand-accent">
                Terms of service
              </Link>
            </li>
            <li>
              <Link href="/legal/privacy" className="text-foreground/80 transition-colors hover:text-brand-accent">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/legal/refunds" className="text-foreground/80 transition-colors hover:text-brand-accent">
                Refund policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-app flex flex-col items-center justify-between gap-2 py-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} DocForge. All rights reserved.</p>
          <p>Built for businesses worldwide. Prices in USD.</p>
        </div>
      </div>
    </footer>
  );
}
