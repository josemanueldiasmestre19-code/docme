export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="container-app section-y">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-3xl font-medium text-foreground sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">Last updated {updated}</p>
        <div className="prose-legal mt-10 flex flex-col gap-6 text-sm leading-relaxed text-foreground [&_h2]:font-heading [&_h2]:mt-4 [&_h2]:text-base [&_h2]:font-medium [&_p]:text-muted-foreground [&_li]:text-muted-foreground [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1">
          {children}
        </div>
      </div>
    </div>
  );
}
