import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPostDetail } from "@/components/blog";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/blog";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found | KarNYX Labs",
      description: "The requested KarNYX Labs article could not be found.",
    };
  }

  return {
    title: `${post.title} | KarNYX Labs`,
    description: post.description,
    keywords: [
      post.category,
      "website conversion",
      "lead generation",
      "local business growth",
      "KarNYX Labs",
    ],
    openGraph: {
      title: `${post.title} | KarNYX Labs`,
      description: post.description,
      type: "article",
      publishedTime: post.publishedAt,
      authors: ["KarNYX Labs"],
      siteName: "KarNYX Labs",
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | KarNYX Labs`,
      description: post.description,
    },
  };
}

export default async function Page({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      "@type": "Organization",
      name: "KarNYX Labs",
    },
    publisher: {
      "@type": "Organization",
      name: "KarNYX Labs",
    },
    mainEntityOfPage: `/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <BlogPostDetail post={post} relatedPosts={getRelatedPosts(post.slug)} />
    </>
  );
}
