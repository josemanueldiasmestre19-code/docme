import { CategoryIcon } from "@/components/category-icon";

export function ProductPreview({
  iconName,
  title,
  version,
}: {
  iconName: string;
  title: string;
  version: string;
}) {
  return (
    <div className="flex aspect-[4/3] items-center justify-center rounded-lg border border-border bg-surface-2 p-10 sm:aspect-square lg:sticky lg:top-24">
      <div
        className="relative flex h-full flex-col gap-4 rounded-md border border-border bg-card p-6 shadow-md"
        style={{ aspectRatio: "1 / 1.414" }}
      >
        <span className="flex size-9 items-center justify-center rounded-md bg-brand-accent-subtle text-brand-accent">
          <CategoryIcon name={iconName} className="size-5" aria-hidden />
        </span>
        <p className="font-heading text-sm leading-snug font-medium text-foreground line-clamp-3">
          {title}
        </p>
        <div className="mt-1 flex flex-col gap-2">
          <div className="h-1.5 w-full rounded-full bg-muted" />
          <div className="h-1.5 w-5/6 rounded-full bg-muted" />
          <div className="h-1.5 w-4/6 rounded-full bg-muted" />
        </div>
        <div className="mt-3 flex-1 rounded-sm border border-dashed border-border" />
        <div className="mt-auto flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-wide text-muted-foreground uppercase">
            v{version}
          </span>
          <span className="size-2 rounded-full bg-positive" aria-hidden />
        </div>
      </div>
    </div>
  );
}
