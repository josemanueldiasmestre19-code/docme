import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

const STORAGE_ROOT = path.join(process.cwd(), "storage", "products");

type CategorySeed = {
  name: string;
  slug: string;
  description: string;
  icon: string;
};

type ReviewSeed = {
  authorName: string;
  authorRole: string;
  rating: number;
  body: string;
};

type VersionSeed = {
  version: string;
  notes: string;
  releasedAt: string;
};

type ProductSeed = {
  slug: string;
  title: string;
  categorySlug: string;
  priceCents: number;
  summary: string;
  description: string;
  features: string[];
  formats: string[];
  license: string;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNew?: boolean;
  versions: VersionSeed[];
  reviews: ReviewSeed[];
};

const STANDARD_LICENSE =
  "Single-business commercial license. Use across one company's internal and client-facing work. Reselling, redistributing, or sublicensing the template itself is not permitted.";

const BUNDLE_LICENSE =
  "Single-business commercial license covering every file in this bundle. Reselling or redistributing the source templates is not permitted.";

const categories: CategorySeed[] = [
  {
    name: "Pitch Decks",
    slug: "pitch-decks",
    description: "Investor-ready deck structures for seed through Series B.",
    icon: "Presentation",
  },
  {
    name: "Financial Models",
    slug: "financial-models",
    description: "Driver-based models for planning, fundraising, and board reporting.",
    icon: "LineChart",
  },
  {
    name: "Legal Templates",
    slug: "legal",
    description: "Reviewed contracts and agreements for common startup and SMB needs.",
    icon: "Scale",
  },
  {
    name: "HR & People Ops",
    slug: "hr",
    description: "Handbooks, onboarding kits, and people-ops paperwork that scales with headcount.",
    icon: "Users",
  },
  {
    name: "SOPs & Playbooks",
    slug: "sops",
    description: "Documented processes so operations don't live only in one person's head.",
    icon: "ListChecks",
  },
  {
    name: "Sales & Marketing",
    slug: "sales-marketing",
    description: "Scripts, plans, and frameworks for teams that need pipeline, not theory.",
    icon: "Megaphone",
  },
  {
    name: "Business Plans",
    slug: "business-plans",
    description: "From one-page canvases to full bank- and grant-ready plans.",
    icon: "Target",
  },
  {
    name: "Board & Investor Reports",
    slug: "investor-reports",
    description: "Recurring reporting formats that keep your board and investors aligned.",
    icon: "BarChart3",
  },
  {
    name: "Proposals & Contracts",
    slug: "proposals-contracts",
    description: "Client-facing paperwork built to move deals forward, not stall them.",
    icon: "FileSignature",
  },
  {
    name: "Brand & Presentation Kits",
    slug: "brand-kits",
    description: "Guidelines and one-pagers that keep every deck and doc on-brand.",
    icon: "Palette",
  },
  {
    name: "Startup Toolkits",
    slug: "startup-toolkits",
    description: "Bundled document sets for the milestones that need more than one file.",
    icon: "Rocket",
  },
  {
    name: "Finance & Accounting Ops",
    slug: "finance-ops",
    description: "The recurring spreadsheets finance teams rebuild every month, already built.",
    icon: "Receipt",
  },
];

const reviewPool: Record<string, ReviewSeed[]> = {
  strong: [
    {
      authorName: "Priya Nair",
      authorRole: "Founder, Kestrel Analytics",
      rating: 5,
      body: "Saved us a lawyer consult and a week of back-and-forth with our first investor. Structure is exactly what our lead VC expected.",
    },
    {
      authorName: "Marcus Webb",
      authorRole: "COO, Fielding Logistics",
      rating: 5,
      body: "We've bought a lot of templates over the years. This is the first one that didn't need a rebuild before we could actually use it.",
    },
    {
      authorName: "Elena Torres",
      authorRole: "Operations Lead, Northbrook Studio",
      rating: 4,
      body: "Genuinely well organized and the guidance notes are useful. Wanted a bit more customization on the layout, but the content holds up.",
    },
    {
      authorName: "Daniel Osei",
      authorRole: "Finance Director, Vantree",
      rating: 5,
      body: "Handed this to our controller and got a 'finally, someone who's done this before' response. That's the whole review.",
    },
    {
      authorName: "Sarah Kim",
      authorRole: "Head of People, Loomstack",
      rating: 4,
      body: "Cut our drafting time from two weeks to an afternoon. Docked one star only because we still needed local counsel to review a clause.",
    },
    {
      authorName: "Tom Bracewell",
      authorRole: "Founder, Bracewell & Co.",
      rating: 5,
      body: "Worth it just for the structure. Our board meeting went from an hour of confusion to twenty minutes of decisions.",
    },
  ],
  solid: [
    {
      authorName: "Rachel Ford",
      authorRole: "Founder, Ford & Bramble",
      rating: 4,
      body: "Clean, professional, and did what it said on the tin. No complaints beyond wanting a couple more format variants.",
    },
    {
      authorName: "Ivan Petrov",
      authorRole: "Ops Manager, Halcyon Freight",
      rating: 5,
      body: "Straightforward to adapt to our business and the notes made it clear where we needed to fill in specifics.",
    },
    {
      authorName: "Grace Liu",
      authorRole: "Founder, Liu Consulting",
      rating: 4,
      body: "Solid starting point. We customized maybe 20% of it and were sending it to clients the same day.",
    },
  ],
};

function pickReviews(seedIndex: number, count: number): ReviewSeed[] {
  const strong = reviewPool.strong;
  const solid = reviewPool.solid;
  const combined = [...strong, ...solid];
  const rotated = [...combined.slice(seedIndex % combined.length), ...combined.slice(0, seedIndex % combined.length)];
  return rotated.slice(0, count);
}

const products: ProductSeed[] = [
  {
    slug: "series-a-pitch-deck",
    title: "Series A Pitch Deck — Investor Template",
    categorySlug: "pitch-decks",
    priceCents: 4900,
    summary:
      "32 editable slides structured the way top-tier VCs expect — problem, wedge, traction, model, ask. Financial-model-ready.",
    description:
      "Built from decks that closed real Series A rounds, this template follows the narrative arc investors already know how to evaluate: problem, wedge, traction, business model, market, team, and a clean ask. Every slide includes placeholder copy and layout notes so you're editing, not designing from scratch. Pairs directly with our SaaS Financial Model — the traction and metrics slides are formatted to accept its outputs.",
    features: [
      "32 slides covering problem through ask, plus an appendix section",
      "Editable in PowerPoint, Keynote, and as a flattened PDF for sharing",
      "Speaker-note prompts on every slide so you know what to say, not just show",
      "Metrics slides pre-formatted for common SaaS and marketplace KPIs",
      "Light and dark deck themes included",
    ],
    formats: [".pptx", ".key", ".pdf"],
    license: STANDARD_LICENSE,
    isFeatured: true,
    isBestSeller: true,
    versions: [
      { version: "1.0", notes: "Initial release.", releasedAt: "2024-02-11" },
      { version: "2.0", notes: "Added appendix section and dark theme.", releasedAt: "2024-11-03" },
      { version: "2.3", notes: "Refreshed traction and metrics slide layouts.", releasedAt: "2025-09-18" },
    ],
    reviews: pickReviews(0, 5),
  },
  {
    slug: "seed-round-pitch-deck",
    title: "Seed Round Pitch Deck Template",
    categorySlug: "pitch-decks",
    priceCents: 3900,
    summary:
      "24 slides built for first checks — problem framing, early traction, wedge, and a clean ask slide, with speaker-note prompts throughout.",
    description:
      "Designed for the earlier, scrappier version of the Series A story. Less emphasis on mature metrics, more emphasis on insight, wedge, and why now. Works equally well for angel meetings and seed-stage fund pitches.",
    features: [
      "24 slides optimized for pre-traction and early-traction narratives",
      "Editable in PowerPoint and Keynote",
      "Built-in 'why now' and market-timing slide framework",
      "Speaker-note prompts for first-time pitchers",
    ],
    formats: [".pptx", ".key"],
    license: STANDARD_LICENSE,
    versions: [
      { version: "1.0", notes: "Initial release.", releasedAt: "2024-05-06" },
      { version: "1.6", notes: "Added 'why now' slide framework.", releasedAt: "2025-06-14" },
    ],
    reviews: pickReviews(1, 3),
  },
  {
    slug: "saas-financial-model",
    title: "SaaS Financial Model (3-Statement, 5-Year)",
    categorySlug: "financial-models",
    priceCents: 7900,
    summary:
      "Driver-based MRR/ARR, cohort churn, hiring plan, and a cap-table tab. Change one assumption, the whole model updates.",
    description:
      "A full 3-statement model (income statement, balance sheet, cash flow) built specifically for subscription businesses. Revenue is driven by cohort-level assumptions rather than a flat growth rate, so it holds up under real investor scrutiny. Includes a hiring plan tab tied to headcount costs and a simplified cap table.",
    features: [
      "Full 3-statement model: income statement, balance sheet, cash flow",
      "Cohort-based MRR/ARR build with churn and expansion assumptions",
      "Headcount-driven hiring plan tied directly to opex",
      "Cap table tab with basic dilution scenarios",
      "Board-ready summary dashboard tab",
    ],
    formats: [".xlsx"],
    license: STANDARD_LICENSE,
    isFeatured: true,
    isBestSeller: true,
    versions: [
      { version: "1.0", notes: "Initial release.", releasedAt: "2024-01-22" },
      { version: "1.4", notes: "Added cap table tab and dashboard summary.", releasedAt: "2025-08-02" },
    ],
    reviews: pickReviews(2, 6),
  },
  {
    slug: "runway-burn-tracker",
    title: "Startup Runway & Burn Rate Tracker",
    categorySlug: "financial-models",
    priceCents: 2900,
    summary:
      "Monthly burn, runway countdown, and scenario toggles for hiring plans. Built for board updates, not spreadsheet archaeology.",
    description:
      "A lightweight companion to a full financial model — track actual burn against plan, see runway update automatically, and toggle between hiring scenarios to see the runway impact before you commit to a new hire.",
    features: [
      "Automatic runway countdown from current cash and burn",
      "Actual vs. plan burn tracking by month",
      "Hiring scenario toggles with instant runway impact",
      "One-tab summary formatted for board updates",
    ],
    formats: [".xlsx"],
    license: STANDARD_LICENSE,
    versions: [
      { version: "1.0", notes: "Initial release.", releasedAt: "2024-07-19" },
      { version: "1.2", notes: "Added hiring scenario toggles.", releasedAt: "2025-03-11" },
    ],
    reviews: pickReviews(3, 2),
  },
  {
    slug: "mutual-nda",
    title: "Mutual NDA — Reviewed Template",
    categorySlug: "legal",
    priceCents: 1900,
    summary:
      "Plain-English mutual NDA with US and international variants and inline guidance notes.",
    description:
      "A mutual non-disclosure agreement drafted in plain English and reviewed for common use across the US, UK, and EU. Inline guidance notes explain what each clause does and when you might want to adjust it, so you're not signing something you don't understand.",
    features: [
      "Mutual (two-way) NDA structure",
      "US, UK, and EU variant clauses included",
      "Inline guidance notes on every key clause",
      "Editable in Word and Google Docs",
    ],
    formats: [".docx", ".pdf"],
    license: STANDARD_LICENSE,
    isFeatured: true,
    isBestSeller: true,
    versions: [
      { version: "1.0", notes: "Initial release.", releasedAt: "2024-03-02" },
      { version: "1.1", notes: "Added EU variant clauses.", releasedAt: "2025-01-27" },
    ],
    reviews: pickReviews(4, 5),
  },
  {
    slug: "safe-agreement-bundle",
    title: "SAFE Agreement Bundle (Pre-Money & Post-Money)",
    categorySlug: "legal",
    priceCents: 5900,
    summary:
      "Both SAFE structures side by side with a term-by-term explainer, so you can negotiate knowing what each clause actually does.",
    description:
      "Includes both the pre-money and post-money SAFE structures with a side-by-side comparison and a term-by-term explainer. Useful for founders raising their first round who want to understand dilution mechanics before their lawyer's clock starts running.",
    features: [
      "Pre-money and post-money SAFE templates",
      "Side-by-side term comparison sheet",
      "Plain-English explainer for every clause",
      "Discount and valuation cap worked examples",
    ],
    formats: [".docx", ".pdf"],
    license: STANDARD_LICENSE,
    versions: [
      { version: "1.0", notes: "Initial release.", releasedAt: "2024-04-15" },
      { version: "2.0", notes: "Added worked examples for discount and cap mechanics.", releasedAt: "2025-10-09" },
    ],
    reviews: pickReviews(5, 3),
  },
  {
    slug: "employee-handbook-starter",
    title: "Employee Handbook Starter",
    categorySlug: "hr",
    priceCents: 3900,
    summary: "40-page handbook with remote-ready policies, PTO, conduct, and onboarding.",
    description:
      "A complete first handbook for companies hiring their first 5–50 employees. Covers remote and hybrid work policies, PTO and leave, code of conduct, and a first-week onboarding checklist, all written in a tone that doesn't read like a legal document.",
    features: [
      "40 pages covering policy, conduct, and onboarding",
      "Remote and hybrid work policy templates included",
      "PTO, sick leave, and holiday policy language",
      "First-week onboarding checklist",
      "Editable section-by-section in Word",
    ],
    formats: [".docx"],
    license: STANDARD_LICENSE,
    isFeatured: true,
    isBestSeller: true,
    versions: [
      { version: "1.0", notes: "Initial release.", releasedAt: "2023-11-08" },
      { version: "2.0", notes: "Added hybrid work policy section.", releasedAt: "2024-09-20" },
      { version: "3.0", notes: "Rewritten conduct section, added onboarding checklist.", releasedAt: "2025-11-01" },
    ],
    reviews: pickReviews(6, 6),
  },
  {
    slug: "offer-letter-onboarding-kit",
    title: "Offer Letter & Onboarding Kit",
    categorySlug: "hr",
    priceCents: 2500,
    summary: "Offer letter, 30-60-90 onboarding plan, and a new-hire checklist that actually gets used.",
    description:
      "Everything you need between 'we'd like to make an offer' and a new hire's productive first month: an offer letter template, a 30-60-90 day onboarding plan, and a checklist that covers equipment, access, and introductions.",
    features: [
      "Offer letter template with compensation and equity sections",
      "30-60-90 day onboarding plan",
      "New-hire equipment and access checklist",
      "Manager prep checklist for a new report's first week",
    ],
    formats: [".docx", ".pdf"],
    license: STANDARD_LICENSE,
    versions: [
      { version: "1.0", notes: "Initial release.", releasedAt: "2024-06-01" },
      { version: "1.3", notes: "Added manager prep checklist.", releasedAt: "2025-05-19" },
    ],
    reviews: pickReviews(7, 2),
  },
  {
    slug: "customer-support-sop",
    title: "Customer Support SOP Playbook",
    categorySlug: "sops",
    priceCents: 3500,
    summary:
      "Ticket triage, escalation paths, and tone-of-voice guidelines your support team can pick up on day one.",
    description:
      "A documented support operation, not tribal knowledge: how tickets get triaged and prioritized, when and how to escalate, and a tone-of-voice guide so responses sound consistent no matter who's answering.",
    features: [
      "Ticket triage and priority framework",
      "Escalation paths for technical and billing issues",
      "Tone-of-voice and response guidelines with examples",
      "First-90-days training checklist for new hires",
    ],
    formats: [".docx", ".pdf"],
    license: STANDARD_LICENSE,
    versions: [
      { version: "1.0", notes: "Initial release.", releasedAt: "2024-08-14" },
      { version: "1.1", notes: "Added training checklist for new hires.", releasedAt: "2025-04-22" },
    ],
    reviews: pickReviews(8, 3),
  },
  {
    slug: "remote-team-playbook",
    title: "Remote Team Operating Playbook",
    categorySlug: "sops",
    priceCents: 4500,
    summary:
      "Meeting cadence, async norms, and decision-making rules for teams that don't share an office.",
    description:
      "Operating norms for distributed teams: what belongs in a meeting versus async, how decisions get made and documented, and time-zone-friendly communication guidelines that keep a remote team from drifting into chaos.",
    features: [
      "Meeting cadence framework (what to sync, what to async)",
      "Decision-making and documentation rules",
      "Time-zone-friendly communication guidelines",
      "Remote onboarding checklist",
    ],
    formats: [".docx", ".pdf"],
    license: STANDARD_LICENSE,
    versions: [
      { version: "1.0", notes: "Initial release.", releasedAt: "2024-02-27" },
      { version: "1.4", notes: "Added remote onboarding checklist.", releasedAt: "2025-07-30" },
    ],
    reviews: pickReviews(9, 3),
  },
  {
    slug: "sales-discovery-script",
    title: "Sales Discovery Call Script & Framework",
    categorySlug: "sales-marketing",
    priceCents: 1900,
    summary: "A question bank and call structure built around MEDDIC, adaptable to most B2B motions.",
    description:
      "A structured discovery call framework built around MEDDIC qualification, with a full question bank organized by what you're trying to learn — pain, budget, authority, timeline — so reps stop winging it.",
    features: [
      "MEDDIC-based call structure",
      "60+ discovery questions organized by qualification stage",
      "Objection-handling quick reference",
      "Post-call notes template for CRM logging",
    ],
    formats: [".docx", ".pdf"],
    license: STANDARD_LICENSE,
    versions: [{ version: "1.0", notes: "Initial release.", releasedAt: "2025-01-14" }],
    reviews: pickReviews(10, 2),
  },
  {
    slug: "content-marketing-plan",
    title: "Content Marketing Plan Template",
    categorySlug: "sales-marketing",
    priceCents: 2900,
    summary: "Quarterly planning grid, channel mix worksheet, and a calendar that survives contact with reality.",
    description:
      "A quarterly content planning system: a channel mix worksheet to decide where to invest, a topic planning grid tied to funnel stage, and an editorial calendar built to be updated weekly, not abandoned in week three.",
    features: [
      "Quarterly channel mix worksheet",
      "Topic planning grid by funnel stage",
      "Editorial calendar with status tracking",
      "Simple performance review template",
    ],
    formats: [".xlsx", ".docx"],
    license: STANDARD_LICENSE,
    isNew: true,
    versions: [
      { version: "1.0", notes: "Initial release.", releasedAt: "2025-05-02" },
      { version: "1.5", notes: "Added performance review template.", releasedAt: "2026-01-15" },
    ],
    reviews: pickReviews(11, 2),
  },
  {
    slug: "one-page-business-plan",
    title: "One-Page Business Plan Canvas",
    categorySlug: "business-plans",
    priceCents: 1500,
    summary: "The whole business on one page — for founders who need clarity before they need 40 slides.",
    description:
      "A single-page canvas covering problem, solution, market, model, and milestones. Useful as a first-pass planning tool before writing a full business plan, or as a leave-behind after an early conversation.",
    features: [
      "One-page canvas covering the full business model",
      "Milestone and metrics section",
      "Editable in both PDF form-fill and Word",
    ],
    formats: [".pdf", ".docx"],
    license: STANDARD_LICENSE,
    versions: [{ version: "1.0", notes: "Initial release.", releasedAt: "2024-09-05" }],
    reviews: pickReviews(12, 2),
  },
  {
    slug: "full-business-plan-template",
    title: "Full Business Plan Template (Bank & Grant Ready)",
    categorySlug: "business-plans",
    priceCents: 5900,
    summary: "The traditional structure lenders and grant committees expect, with guidance notes in every section.",
    description:
      "A comprehensive business plan template following the structure banks, SBA loan officers, and grant committees are trained to look for — executive summary through financial projections — with guidance notes explaining what each section needs to accomplish.",
    features: [
      "Full traditional business plan structure",
      "Guidance notes in every section",
      "Financial projections section aligned to lender expectations",
      "Appendix templates for supporting documents",
    ],
    formats: [".docx", ".pdf"],
    license: STANDARD_LICENSE,
    versions: [
      { version: "1.0", notes: "Initial release.", releasedAt: "2023-10-11" },
      { version: "2.1", notes: "Updated financial projections section.", releasedAt: "2025-02-18" },
    ],
    reviews: pickReviews(13, 3),
  },
  {
    slug: "monthly-investor-update",
    title: "Monthly Investor Update Template",
    categorySlug: "investor-reports",
    priceCents: 1900,
    summary: "The update format investors actually read — metrics up top, asks at the bottom.",
    description:
      "A monthly investor update format built around what investors actually scan for: key metrics up top, a short narrative, and a clearly labeled asks section at the bottom so nothing gets missed in a long email.",
    features: [
      "Metrics-first layout investors can scan in under a minute",
      "Structured narrative section with prompts",
      "Dedicated 'asks' section for introductions or help needed",
      "Plain email and PDF versions included",
    ],
    formats: [".docx", ".pdf"],
    license: STANDARD_LICENSE,
    isFeatured: true,
    isBestSeller: true,
    versions: [
      { version: "1.0", notes: "Initial release.", releasedAt: "2024-01-09" },
      { version: "1.2", notes: "Added plain-email version.", releasedAt: "2025-06-27" },
    ],
    reviews: pickReviews(14, 4),
  },
  {
    slug: "board-meeting-deck",
    title: "Board Meeting Deck Template",
    categorySlug: "investor-reports",
    priceCents: 4500,
    summary: "A recurring board deck structure: KPIs, runway, risks, and decisions — no rebuilding from scratch every quarter.",
    description:
      "A reusable board meeting deck: a KPI dashboard slide, runway and financial summary, risks and mitigations, and a decisions log. Built to be duplicated each quarter rather than redesigned.",
    features: [
      "KPI dashboard slide with placeholder chart layouts",
      "Runway and financial summary section",
      "Risks and mitigations tracker slide",
      "Decisions log formatted for board minutes",
    ],
    formats: [".pptx", ".key"],
    license: STANDARD_LICENSE,
    versions: [
      { version: "1.0", notes: "Initial release.", releasedAt: "2024-05-30" },
      { version: "1.3", notes: "Added decisions log slide.", releasedAt: "2025-09-04" },
    ],
    reviews: pickReviews(15, 3),
  },
  {
    slug: "freelance-client-contract",
    title: "Freelance Client Contract & SOW",
    categorySlug: "proposals-contracts",
    priceCents: 2500,
    summary: "Scope, payment terms, and IP assignment clauses reviewed for freelancers and small agencies.",
    description:
      "A freelance/agency client contract paired with a statement-of-work template. Covers scope definition, payment schedules, revision limits, and IP assignment — the clauses that prevent scope creep and payment disputes.",
    features: [
      "Main services contract plus a linked SOW template",
      "Payment schedule and late-payment clause options",
      "Revision limit and change-order language",
      "IP assignment clause reviewed for freelance use",
    ],
    formats: [".docx", ".pdf"],
    license: STANDARD_LICENSE,
    isFeatured: true,
    isBestSeller: true,
    versions: [
      { version: "1.0", notes: "Initial release.", releasedAt: "2023-12-04" },
      { version: "1.4", notes: "Added change-order language.", releasedAt: "2025-08-21" },
    ],
    reviews: pickReviews(16, 4),
  },
  {
    slug: "consulting-proposal-template",
    title: "Consulting Proposal Template",
    categorySlug: "proposals-contracts",
    priceCents: 2900,
    summary: "A proposal structure built to get signed — problem framing, approach, pricing tiers, and a clear next step.",
    description:
      "A client-facing proposal deck built around a simple idea: proposals that get signed frame the problem clearly, show a credible approach, and make the next step obvious. Includes three pricing tier layouts.",
    features: [
      "Problem-framing and approach section",
      "Three pricing tier layout options",
      "Case study / social proof slide",
      "Clear call-to-action closing slide",
    ],
    formats: [".pptx", ".docx"],
    license: STANDARD_LICENSE,
    versions: [{ version: "1.0", notes: "Initial release.", releasedAt: "2024-10-16" }, { version: "1.1", notes: "Added third pricing tier layout.", releasedAt: "2025-11-20" }],
    reviews: pickReviews(17, 2),
  },
  {
    slug: "startup-brand-guidelines",
    title: "Startup Brand Guidelines Template",
    categorySlug: "brand-kits",
    priceCents: 3500,
    summary: "Logo usage, color and type system, and voice guidelines in one document your whole team can follow.",
    description:
      "A lightweight brand guidelines document for startups that don't have a design team yet: logo usage rules, color and type system, and a voice and tone guide so decks, docs, and social posts stay consistent.",
    features: [
      "Logo usage and clear-space guidelines",
      "Color palette and typography system",
      "Voice and tone guide with examples",
      "Slide and document template references",
    ],
    formats: [".pdf", ".pptx"],
    license: STANDARD_LICENSE,
    isNew: true,
    versions: [{ version: "1.0", notes: "Initial release.", releasedAt: "2025-10-03" }],
    reviews: pickReviews(18, 2),
  },
  {
    slug: "company-one-pager",
    title: "Company One-Pager & Sales Sheet",
    categorySlug: "brand-kits",
    priceCents: 1900,
    summary: "A single sheet that explains what you do, who it's for, and why it works — built for cold outreach and trade shows.",
    description:
      "A one-page company overview covering what you do, who it's for, and proof it works. Doubles as a leave-behind for trade shows and an attachment for cold outreach.",
    features: [
      "Single-page layout, print and digital ready",
      "Sections for product, audience, and proof points",
      "Editable in PowerPoint and as a fillable PDF",
    ],
    formats: [".pptx", ".pdf"],
    license: STANDARD_LICENSE,
    versions: [
      { version: "1.0", notes: "Initial release.", releasedAt: "2024-03-19" },
      { version: "1.2", notes: "Added fillable PDF version.", releasedAt: "2025-04-08" },
    ],
    reviews: pickReviews(19, 2),
  },
  {
    slug: "startup-launch-bundle",
    title: "Startup Launch Bundle",
    categorySlug: "startup-toolkits",
    priceCents: 19900,
    summary:
      "Everything to go from idea to first pitch: pitch deck, financial model, one-page business plan, and a co-founder agreement.",
    description:
      "Four core documents bundled at a discount for founders getting a company off the ground: the Series A-style pitch deck (adaptable for earlier stages), the SaaS financial model, the one-page business plan canvas, and a co-founder agreement to get equity and roles in writing early.",
    features: [
      "Pitch deck template (32 slides)",
      "3-statement financial model",
      "One-page business plan canvas",
      "Co-founder agreement covering equity, roles, and vesting",
      "20% cheaper than buying each template individually",
    ],
    formats: [".pptx", ".xlsx", ".docx", ".pdf"],
    license: BUNDLE_LICENSE,
    isFeatured: true,
    versions: [
      { version: "1.0", notes: "Initial bundle release.", releasedAt: "2024-11-12" },
    ],
    reviews: pickReviews(20, 4),
  },
  {
    slug: "fundraising-bundle",
    title: "Fundraising Bundle (Deck + Model + Data Room Checklist)",
    categorySlug: "startup-toolkits",
    priceCents: 24900,
    summary: "The three documents investors ask for, in the order they ask for them.",
    description:
      "The pitch deck and financial model bundled with a data room checklist covering the documents investors typically request during diligence, so you're not scrambling to assemble a data room after a partner meeting goes well.",
    features: [
      "Series A pitch deck template",
      "3-statement financial model",
      "Data room checklist covering standard diligence requests",
      "25% cheaper than buying each template individually",
    ],
    formats: [".pptx", ".xlsx", ".pdf"],
    license: BUNDLE_LICENSE,
    isFeatured: true,
    isBestSeller: true,
    versions: [{ version: "1.0", notes: "Initial bundle release.", releasedAt: "2025-02-24" }],
    reviews: pickReviews(21, 5),
  },
  {
    slug: "invoice-expense-tracker",
    title: "Invoice & Expense Tracker Template",
    categorySlug: "finance-ops",
    priceCents: 1900,
    summary: "Branded invoice generator plus an expense tracker with monthly roll-ups. No macros to fight with.",
    description:
      "A simple invoice generator you can brand with your logo, paired with an expense tracker that rolls up automatically by month and category. Built with plain formulas — no macros, no add-ins required.",
    features: [
      "Branded invoice generator with auto-numbering",
      "Expense tracker with category tagging",
      "Automatic monthly roll-up summary",
      "No macros or add-ins required",
    ],
    formats: [".xlsx"],
    license: STANDARD_LICENSE,
    versions: [
      { version: "1.0", notes: "Initial release.", releasedAt: "2023-08-22" },
      { version: "1.6", notes: "Added category tagging to expense tracker.", releasedAt: "2025-05-13" },
    ],
    reviews: pickReviews(22, 3),
  },
  {
    slug: "annual-budget-planning",
    title: "Annual Budget Planning Template",
    categorySlug: "finance-ops",
    priceCents: 3500,
    summary:
      "Department-level budget planning with variance tracking built in, so actuals vs. plan isn't a manual chore each month.",
    description:
      "An annual budget planning workbook broken out by department, with a variance tab that compares actuals to plan automatically each month. Built for finance teams who are tired of rebuilding this from scratch every January.",
    features: [
      "Department-level budget planning tabs",
      "Automatic actual vs. plan variance tracking",
      "Rolling forecast adjustment section",
      "Executive summary dashboard tab",
    ],
    formats: [".xlsx"],
    license: STANDARD_LICENSE,
    isNew: true,
    versions: [{ version: "1.0", notes: "Initial release.", releasedAt: "2025-09-01" }, { version: "1.2", notes: "Added rolling forecast section.", releasedAt: "2026-01-20" }],
    reviews: pickReviews(23, 2),
  },
];

function ensurePlaceholderFile(slug: string, formats: string[]) {
  const dir = path.join(STORAGE_ROOT, slug);
  fs.mkdirSync(dir, { recursive: true });
  const filePath = path.join(dir, "file.txt");
  const contents = `DocForge — placeholder deliverable\n\nThis stands in for the real ${formats.join(
    ", "
  )} file(s) for "${slug}" in this MVP build. In production this would be the actual\npurchased asset, stored outside of /public and served only through a signed,\nexpiring download URL.\n`;
  fs.writeFileSync(filePath, contents, "utf-8");
  // POSIX separators, always. path.join() here emits backslashes on Windows, and
  // on Linux a backslash is an ordinary filename character rather than a
  // separator — so a key seeded on Windows would never resolve once deployed.
  return path.posix.join("products", slug, "file.txt");
}

async function main() {
  console.log("Seeding categories...");
  const categoryRecords = new Map<string, string>();
  for (const [index, category] of categories.entries()) {
    const record = await prisma.category.upsert({
      where: { slug: category.slug },
      update: {
        name: category.name,
        description: category.description,
        icon: category.icon,
        sortOrder: index,
      },
      create: {
        name: category.name,
        slug: category.slug,
        description: category.description,
        icon: category.icon,
        sortOrder: index,
      },
    });
    categoryRecords.set(category.slug, record.id);
  }

  console.log("Seeding products...");
  for (const product of products) {
    const categoryId = categoryRecords.get(product.categorySlug);
    if (!categoryId) throw new Error(`Unknown category slug: ${product.categorySlug}`);

    const fileKey = ensurePlaceholderFile(product.slug, product.formats);
    const currentVersion = product.versions[product.versions.length - 1].version;

    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: {
        title: product.title,
        slug: product.slug,
        categoryId,
        priceCents: product.priceCents,
        summary: product.summary,
        description: product.description,
        features: JSON.stringify(product.features),
        formats: JSON.stringify(product.formats),
        license: product.license,
        currentVersion,
        isFeatured: product.isFeatured ?? false,
        isBestSeller: product.isBestSeller ?? false,
        isNew: product.isNew ?? false,
        versions: {
          create: product.versions.map((v) => ({
            version: v.version,
            notes: v.notes,
            releasedAt: new Date(v.releasedAt),
            fileKey,
          })),
        },
        reviews: {
          create: product.reviews.map((r) => ({
            authorName: r.authorName,
            authorRole: r.authorRole,
            rating: r.rating,
            body: r.body,
          })),
        },
      },
    });
  }

  console.log("Seeding demo accounts...");
  const demoPasswordHash = await bcrypt.hash("password123", 10);

  const demoUser = await prisma.user.upsert({
    where: { email: "demo@docforge.test" },
    update: {},
    create: {
      name: "Jordan Avery",
      email: "demo@docforge.test",
      passwordHash: demoPasswordHash,
      role: "CUSTOMER",
    },
  });

  await prisma.user.upsert({
    where: { email: "admin@docforge.test" },
    update: {},
    create: {
      name: "DocForge Admin",
      email: "admin@docforge.test",
      passwordHash: demoPasswordHash,
      role: "ADMIN",
    },
  });

  const seriesA = await prisma.product.findUnique({ where: { slug: "series-a-pitch-deck" }, include: { versions: true } });
  const nda = await prisma.product.findUnique({ where: { slug: "mutual-nda" }, include: { versions: true } });

  if (seriesA && nda) {
    const existingOrder = await prisma.order.findUnique({ where: { stripeSessionId: "seed_demo_session" } });
    if (!existingOrder) {
      const total = seriesA.priceCents + nda.priceCents;

      // Atomic: the demo order is only useful with its entitlements, since those
      // are what put download links on /dashboard/orders. Creating them in two
      // separate statements meant an interrupted seed could leave a PAID order
      // with no downloads — and the guard above keys on the order alone, so
      // re-running the seed would skip the repair and never create them.
      await prisma.$transaction(async (tx) => {
        const order = await tx.order.create({
          data: {
            userId: demoUser.id,
            stripeSessionId: "seed_demo_session",
            totalCents: total,
            status: "PAID",
            items: {
              create: [
                {
                  productId: seriesA.id,
                  versionId: seriesA.versions[seriesA.versions.length - 1].id,
                  priceCents: seriesA.priceCents,
                  titleAtSale: seriesA.title,
                },
                {
                  productId: nda.id,
                  versionId: nda.versions[nda.versions.length - 1].id,
                  priceCents: nda.priceCents,
                  titleAtSale: nda.title,
                },
              ],
            },
          },
        });

        await tx.entitlement.createMany({
          data: [
            { userId: demoUser.id, productId: seriesA.id, orderId: order.id },
            { userId: demoUser.id, productId: nda.id, orderId: order.id },
          ],
        });
      });
    }
  }

  console.log("Seed complete.");
  console.log("Demo login: demo@docforge.test / password123");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
