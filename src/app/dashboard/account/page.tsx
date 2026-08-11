import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/format";
import { AccountForm } from "@/components/dashboard/account-form";
import { signOutAction } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Account",
  robots: { index: false },
};

export default async function AccountPage() {
  const session = await auth();
  const user = await prisma.user.findUniqueOrThrow({ where: { id: session!.user.id } });

  return (
    <div className="flex max-w-md flex-col gap-8">
      <div className="rounded-lg border border-border bg-card p-5">
        <h2 className="mb-4 font-heading text-sm font-medium text-foreground">Profile</h2>
        <AccountForm name={user.name ?? ""} email={user.email} />
      </div>

      <div className="rounded-lg border border-border bg-card p-5">
        <h2 className="mb-3 font-heading text-sm font-medium text-foreground">Account details</h2>
        <dl className="flex flex-col gap-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Member since</dt>
            <dd className="text-foreground">{formatDate(user.createdAt)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Account type</dt>
            <dd className="text-foreground capitalize">{user.role.toLowerCase()}</dd>
          </div>
        </dl>
      </div>

      <form action={signOutAction}>
        <Button type="submit" variant="secondary">
          Sign out
        </Button>
      </form>
    </div>
  );
}
