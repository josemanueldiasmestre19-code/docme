import Link from "next/link";
import { FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-app section-y flex flex-col items-center text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-surface-2 text-muted-foreground">
        <FileQuestion aria-hidden className="size-7" />
      </span>
      <p className="mt-6 font-display text-6xl font-medium text-foreground">404</p>
      <h1 className="mt-2 font-heading text-xl font-medium text-foreground">Page not found</h1>
      <p className="mt-2 max-w-sm text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <div className="mt-8 flex gap-3">
        <Button render={<Link href="/" />}>Go home</Button>
        <Button variant="secondary" render={<Link href="/catalog" />}>
          Browse templates
        </Button>
      </div>
    </div>
  );
}
