export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readingTime: string;
  body: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-structure-a-pitch-deck-investors-actually-read",
    title: "How to structure a pitch deck investors actually read",
    excerpt:
      "The slide order top-tier VCs already expect, and why deviating from it costs you attention you can't get back.",
    publishedAt: "2025-11-18",
    readingTime: "6 min read",
    body: [
      "Most pitch decks fail before the first meeting even starts, not because the business is weak, but because the deck makes an investor work to find the parts they care about. Partners read dozens of decks a week. The ones that get a second look follow a structure the reader already has memorized, so they can evaluate instead of decode.",
      "That structure is remarkably consistent: problem, wedge, traction, business model, market, team, and ask. Not because investors lack imagination, but because it mirrors how they actually make decisions — is this pain real, is this team's insight into it unusual, is there evidence beyond a hypothesis, and does the model make sense at scale.",
      "The most common mistake isn't a missing slide, it's ordering the story around what founders are proud of instead of what a reader needs to trust next. A beautiful product slide before you've established the problem is real just reads as a solution looking for a problem.",
      "The second most common mistake is metrics without context. 'We grew 40% month over month' means nothing without knowing the base — 40% growth from $500 in revenue is a different conversation than from $50,000. Show the absolute numbers, not just the growth rate.",
      "Traction slides should answer one question: why now, and why you. Everything else is supporting evidence. If a slide doesn't move the reader closer to believing that, it's a candidate for the appendix.",
      "None of this replaces having a real business. But a well-structured deck is the difference between an investor understanding your business in one read versus needing three follow-up emails just to understand what you do.",
    ],
  },
  {
    slug: "five-financial-model-mistakes-that-kill-fundraising-conversations",
    title: "The 5 financial model mistakes that kill fundraising conversations",
    excerpt:
      "A model doesn't need to be complex to survive diligence. It needs to be internally consistent — and most aren't.",
    publishedAt: "2026-01-04",
    readingTime: "7 min read",
    body: [
      "A financial model's job in a fundraise isn't to predict the future precisely — everyone in the room knows it won't be. Its job is to demonstrate that you understand your own business well enough for the numbers to hang together. Most models fail on that second test, not the first.",
      "Mistake one: a growth rate with no driver behind it. 'Revenue grows 15% month over month' is an assumption, not a model. A real model ties revenue to something operational — leads, sales headcount, conversion rate — so a reader can sanity-check the assumption instead of just trusting it.",
      "Mistake two: hiring plans disconnected from the P&L. If the model shows aggressive headcount growth in one tab and flat opex in another, that's the first thing a sharp investor will find, and it undermines trust in everything else in the file.",
      "Mistake three: a single scenario. Models that show one growth case invite the question 'what happens if you're wrong.' A base, upside, and downside case — even a simple one — shows you've already asked yourself that question.",
      "Mistake four: churn modeled as a flat percentage forever. Real churn curves change by cohort and by time-since-signup. A flat assumption is usually the fastest way to signal the model was built quickly rather than lived in.",
      "Mistake five: no connection between the model and the ask. If you're raising $2M for 18 months of runway, the model needs to show exactly that — not a vague 'runway extended' with no burn detail underneath it.",
      "None of these require a finance degree to fix. They require treating the model as a living representation of how the business actually works, not a spreadsheet built once to satisfy a checklist before a raise.",
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug) ?? null;
}
