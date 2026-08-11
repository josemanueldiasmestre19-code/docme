import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms that govern use of DocForge and the templates purchased on it.",
  alternates: { canonical: "/legal/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of service" updated="January 6, 2026">
      <p>
        These terms govern your use of DocForge and any documents you purchase through it. By
        creating an account or completing a purchase, you agree to them.
      </p>

      <h2>1. What you&apos;re buying</h2>
      <p>
        Each product on DocForge is a digital document template delivered as a download. You are
        purchasing a license to use the template as described on its product page — not the
        copyright to the underlying design or drafting.
      </p>

      <h2>2. License scope</h2>
      <p>
        Unless a product page states otherwise, purchases include a single-business commercial
        license: you may use, adapt, and reuse the template within one company, including for
        client-facing work produced by that company. Reselling, redistributing, or sublicensing
        the source template itself is not permitted.
      </p>

      <h2>3. Accounts</h2>
      <p>
        You&apos;re responsible for keeping your account credentials secure and for activity that
        happens under your account. Entitlements to purchased templates are tied to your account.
      </p>

      <h2>4. Payments</h2>
      <p>
        Payments are processed by Stripe. DocForge does not store your card details. Prices are
        listed in US dollars and may change at any time for future purchases.
      </p>

      <h2>5. Availability</h2>
      <p>
        We aim to keep the catalog and your download history available at all times but don&apos;t
        guarantee uninterrupted access. Purchased entitlements persist independently of any
        temporary downtime.
      </p>

      <h2>6. Limitation of liability</h2>
      <p>
        Templates are provided as a starting point, not as legal, financial, or professional
        advice. You&apos;re responsible for reviewing and adapting any document — particularly
        contracts and legal templates — for your specific situation, including with qualified
        counsel where appropriate.
      </p>

      <h2>7. Changes</h2>
      <p>
        We may update these terms from time to time. Continued use of DocForge after changes take
        effect constitutes acceptance of the revised terms.
      </p>

      <h2>8. Contact</h2>
      <p>Questions about these terms can be sent to legal@docforge.example.</p>
    </LegalPage>
  );
}
