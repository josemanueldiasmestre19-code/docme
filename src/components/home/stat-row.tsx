const stats = [
  { value: "24", label: "Documents in the catalog" },
  { value: "12", label: "Categories covered" },
  { value: "6+", label: "Editable formats supported" },
  { value: "100%", label: "Reviewed before publishing" },
];

export function StatRow() {
  return (
    <section className="border-b border-border">
      <div className="container-app grid grid-cols-2 gap-8 py-12 sm:grid-cols-4 sm:py-16">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-1 text-center sm:text-left">
            <p className="font-display text-3xl font-medium text-foreground sm:text-4xl">
              {stat.value}
            </p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
