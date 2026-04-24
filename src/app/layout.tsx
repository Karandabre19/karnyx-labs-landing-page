import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KarNYX Labs | Systems & Software",
  description:
    "KarNYX Labs builds software, AI workflows, and client acquisition systems for modern businesses.",
  icons: {
    icon: "/brand/karnyx-icon.png",
    shortcut: "/brand/karnyx-icon.png",
    apple: "/brand/karnyx-icon.png",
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
      </body>
    </html>
  );
}
