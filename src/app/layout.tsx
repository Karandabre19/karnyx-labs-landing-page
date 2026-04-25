import type { Metadata } from "next";
import { FloatingSocialCtas } from "@/components/ui";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://karnyxlabs.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "KarNYX Labs | Systems & Software",
  description:
    "KarNYX Labs builds software, AI workflows, and client acquisition systems for modern businesses.",
  applicationName: "KarNYX Labs",
  authors: [{ name: "KarNYX Labs" }],
  creator: "KarNYX Labs",
  publisher: "KarNYX Labs",
  category: "Technology",
  keywords: [
    "KarNYX Labs",
    "client acquisition system",
    "website conversion",
    "CRM automation",
    "AI workflows",
    "business software",
  ],
  icons: {
    icon: "/brand/karnyx-icon.png",
    shortcut: "/brand/karnyx-icon.png",
    apple: "/brand/karnyx-icon.png",
  },
  openGraph: {
    title: "KarNYX Labs | Systems & Software",
    description:
      "Software, AI workflows, and client acquisition systems for modern businesses.",
    url: "/",
    siteName: "KarNYX Labs",
    type: "website",
    images: [
      {
        url: "/brand/karnyx-labs-logo.png",
        width: 1101,
        height: 366,
        alt: "KarNYX Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KarNYX Labs | Systems & Software",
    description:
      "Software, AI workflows, and client acquisition systems for modern businesses.",
    images: ["/brand/karnyx-labs-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full overflow-x-hidden bg-background font-sans text-foreground">
        {children}
        <FloatingSocialCtas />
      </body>
    </html>
  );
}
