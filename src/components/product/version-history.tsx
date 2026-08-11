import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/format";
import type { ProductVersion } from "@/generated/prisma/client";

export function VersionHistory({ versions }: { versions: ProductVersion[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-24">Version</TableHead>
            <TableHead>Notes</TableHead>
            <TableHead className="w-36 text-right">Released</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {versions.map((version) => (
            <TableRow key={version.id}>
              <TableCell className="font-mono text-xs">v{version.version}</TableCell>
              <TableCell className="text-muted-foreground">{version.notes}</TableCell>
              <TableCell className="text-right text-muted-foreground">
                {formatDate(version.releasedAt)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
