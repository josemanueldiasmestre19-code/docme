import type { Metadata } from "next";
import { Fraunces, Inter, Inter_Tight, IBM_Plex_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { CartProvider } from "@/components/cart/cart-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Toaster } from "@/components/ui/sonner";
import { auth } from "@/lib/auth";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "DocForge — Professional Documents. Ready for Business.",
    template: "%s · DocForge",
  },
  description:
    "A premium marketplace for business document templates — pitch decks, financial models, contracts, HR kits, and SOPs, built for founders and teams who need it right the first time.",
  openGraph: {
    title: "DocForge — Professional Documents. Ready for Business.",
    description:
      "A premium marketplace for business document templates — pitch decks, financial models, contracts, HR kits, and SOPs.",
    siteName: "DocForge",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DocForge — Professional Documents. Ready for Business.",
    description:
      "A premium marketplace for business document templates — pitch decks, financial models, contracts, HR kits, and SOPs.",
  },
};

export default async function RootLayout({
  children,
}: LayoutProps<"/">) {
  const session = await auth();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${interTight.variable} ${inter.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="sr-only rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100]"
          >
            Skip to main content
          </a>
          <CartProvider isSignedIn={!!session?.user}>
            <SiteHeader session={session} />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </CartProvider>
          <Toaster position="bottom-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
