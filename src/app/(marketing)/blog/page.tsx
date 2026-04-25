import type { Metadata } from "next";
import { BlogIndexPage } from "@/components/blog";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | KarNYX Labs",
  description:
    "Conversion-focused articles for local businesses on trust, leads, websites, follow-up, and online growth systems.",
  keywords: [
    "local business leads",
    "website conversion",
    "lead generation",
    "business website",
    "KarNYX Labs blog",
  ],
  openGraph: {
    title: "Blog | KarNYX Labs",
    description:
      "Practical articles on trust, buyer emotion, website conversion, and systems that turn attention into qualified leads.",
    type: "website",
    siteName: "KarNYX Labs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | KarNYX Labs",
    description:
      "Conversion-focused articles for businesses that need more qualified leads online.",
  },
};

export default function Page() {
  return <BlogIndexPage posts={getAllPosts()} />;
}
