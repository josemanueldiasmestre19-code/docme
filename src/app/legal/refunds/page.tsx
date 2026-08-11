import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Refund policy",
  description: "DocForge's refund policy for digital template purchases.",
  alternates: { canonical: "/legal/refunds" },
};

export default function RefundsPage() {
  return (
    <LegalPage title="Refund policy" updated="January 6, 2026">
      <p>
        Because DocForge sells downloadable digital files, refunds are handled differently than
        physical goods. This page explains when a refund applies.
      </p>

      <h2>1. Standard purchases</h2>
      <p>
        Once a file has been downloaded, the sale is generally final — the template has been
        delivered as described. If you haven&apos;t downloaded the file yet and purchased it in
        error, contact us within 14 days for a full refund.
      </p>

      <h2>2. Defective or misdescribed files</h2>
      <p>
        If a template is materially different from its product page, missing files listed in its
        formats, or fails to open in the stated software, we&apos;ll fix it or refund the purchase
        — whichever you prefer.
      </p>

      <h2>3. Bundles</h2>
      <p>
        Refunds on bundles are evaluated per bundle, not per individual template inside it, unless
        only one component was defective.
      </p>

      <h2>4. How to request one</h2>
      <p>
        Email support@docforge.example with your order ID from your dashboard. Most requests are
        resolved within two business days.
      </p>

      <h2>5. Chargebacks</h2>
      <p>
        Please contact us before filing a chargeback with your bank — it&apos;s almost always
        faster to resolve directly, and chargebacks can result in account suspension while under
        review.
      </p>
    </LegalPage>
  );
}
