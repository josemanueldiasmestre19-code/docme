"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Receipt, User } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/orders", label: "Orders & downloads", icon: Receipt },
  { href: "/dashboard/account", label: "Account", icon: User },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-1 overflow-x-auto lg:flex-col lg:gap-1 lg:overflow-visible" aria-label="Dashboard">
      {links.map((link) => {
        const active = link.exact ? pathname === link.href : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-brand-accent-subtle text-brand-accent"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <link.icon aria-hidden className="size-4" />
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
