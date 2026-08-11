import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How DocForge collects, uses, and protects your information.",
  alternates: { canonical: "/legal/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="January 6, 2026">
      <p>
        This policy explains what information DocForge collects, why, and how it&apos;s used. It
        applies to everyone who browses or buys from the site.
      </p>

      <h2>1. Information we collect</h2>
      <ul>
        <li>Account details: name, email address, and a hashed password.</li>
        <li>Order information: items purchased, order totals, and download activity.</li>
        <li>
          Payment information: handled entirely by Stripe. DocForge never sees or stores your full
          card number.
        </li>
        <li>Basic usage data such as pages visited, for reliability and product improvement.</li>
      </ul>

      <h2>2. How we use it</h2>
      <ul>
        <li>To create and secure your account and deliver purchased files.</li>
        <li>To send order confirmations and, if you opt in, product updates.</li>
        <li>To detect fraud and keep the marketplace secure.</li>
      </ul>

      <h2>3. What we don&apos;t do</h2>
      <p>We don&apos;t sell your personal information, and we don&apos;t share it with third parties for their own marketing purposes.</p>

      <h2>4. Data retention</h2>
      <p>
        We keep account and order records for as long as your account is active, and as needed to
        meet legal and accounting obligations afterward.
      </p>

      <h2>5. Your choices</h2>
      <p>
        You can update your profile information from your dashboard at any time, and unsubscribe
        from marketing email using the link in any newsletter message.
      </p>

      <h2>6. Contact</h2>
      <p>Privacy questions can be sent to privacy@docforge.example.</p>
    </LegalPage>
  );
}
