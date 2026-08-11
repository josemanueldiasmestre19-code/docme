import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { prisma } from "@/lib/prisma";
import { verifyDownloadToken } from "@/lib/download-token";

export async function GET(_req: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const verified = verifyDownloadToken(token);
  if (!verified) {
    return new NextResponse("This download link has expired. Go back to your dashboard for a fresh one.", {
      status: 410,
    });
  }

  const entitlement = await prisma.entitlement.findUnique({
    where: { id: verified.entitlementId },
    include: {
      product: {
        include: { versions: { orderBy: { releasedAt: "desc" }, take: 1 } },
      },
    },
  });

  if (!entitlement) {
    return new NextResponse("Download not found.", { status: 404 });
  }

  const version = entitlement.product.versions[0];
  if (!version) {
    return new NextResponse("No file available for this product yet.", { status: 404 });
  }

  // Split on either separator so keys written by a Windows seed still resolve on
  // Linux, and so a key can never escape storage/ via traversal segments.
  const segments = version.fileKey.split(/[\\/]+/).filter((s) => s && s !== "." && s !== "..");
  const filePath = path.join(process.cwd(), "storage", ...segments);

  let fileBuffer: Buffer;
  try {
    fileBuffer = await readFile(filePath);
  } catch {
    return new NextResponse("File is temporarily unavailable.", { status: 404 });
  }

  const filename = `${entitlement.product.slug}-v${version.version}.txt`;

  return new NextResponse(new Uint8Array(fileBuffer), {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
