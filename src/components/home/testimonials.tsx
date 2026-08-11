import { RatingStars } from "@/components/rating-stars";

const testimonials = [
  {
    quote:
      "Saved us a lawyer consult and a week of back-and-forth with our first investor. Structure is exactly what our lead VC expected.",
    name: "Priya Nair",
    role: "Founder, Kestrel Analytics",
    rating: 5,
  },
  {
    quote:
      "We've bought a lot of templates over the years. This is the first one that didn't need a rebuild before we could actually use it.",
    name: "Marcus Webb",
    role: "COO, Fielding Logistics",
    rating: 5,
  },
  {
    quote:
      "Handed this to our controller and got a 'finally, someone who's done this before' response. That's the whole review.",
    name: "Daniel Osei",
    role: "Finance Director, Vantree",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="section-y border-b border-border">
      <div className="container-app">
        <h2 className="mb-10 font-display text-2xl font-medium text-foreground sm:text-3xl">
          Trusted by teams who don&apos;t have time to start from scratch
        </h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6"
            >
              <RatingStars rating={t.rating} />
              <blockquote className="text-sm leading-relaxed text-foreground">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-auto text-sm">
                <span className="font-medium text-foreground">{t.name}</span>
                <span className="text-muted-foreground"> · {t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
