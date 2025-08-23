import type { Metadata } from "next";
import type { Article } from "./mdx";

// Site configuration for consistent SEO
export const siteConfig = {
  name: "Next.js Canary App",
  title: "Next.js Canary App - Modern Web Development",
  description:
    "A modern, high-performance web application built with Next.js 15, React 19, and Tailwind CSS v4. Explore cutting-edge web development articles and insights.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.com",
  ogImage: "/og-image.jpg",
  author: {
    name: "Next.js Canary Team",
    url: "https://your-domain.com",
    twitter: "@yourhandle",
  },
  keywords: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Web Development",
    "JavaScript",
    "Frontend",
    "Full Stack",
    "Modern Web",
    "Performance",
  ],
  social: {
    twitter:
      process.env.NEXT_PUBLIC_TWITTER_URL || "https://twitter.com/yourhandle",
    github:
      process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/yourusername",
    linkedin:
      process.env.NEXT_PUBLIC_LINKEDIN_URL ||
      "https://linkedin.com/company/yourcompany",
  },
};

// Generate canonical URL
export function getCanonicalUrl(path: string = ""): string {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${cleanPath}`;
}

// Generate optimized title
export function generateTitle(
  title?: string,
  includeTemplate: boolean = true
): string {
  if (!title) return siteConfig.title;

  if (includeTemplate) {
    return `${title} | ${siteConfig.name}`;
  }

  return title;
}

// Generate optimized description
export function generateDescription(description?: string): string {
  if (!description) return siteConfig.description;

  // Ensure description is between 120-160 characters for optimal SEO
  if (description.length > 160) {
    return description.substring(0, 157) + "...";
  }

  if (description.length < 120) {
    return description;
  }

  return description;
}

// Generate keywords array
export function generateKeywords(customKeywords: string[] = []): string {
  const allKeywords = [...siteConfig.keywords, ...customKeywords];
  const uniqueKeywords = Array.from(new Set(allKeywords));
  return uniqueKeywords.join(", ");
}

// Generate Open Graph metadata
export function generateOpenGraph({
  title,
  description,
  url,
  image,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  tags,
  section,
}: {
  title: string;
  description: string;
  url: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  tags?: string[];
  section?: string;
}) {
  const ogImage = image || siteConfig.ogImage;
  const fullImageUrl = ogImage.startsWith("http")
    ? ogImage
    : getCanonicalUrl(ogImage);

  const baseOg = {
    title,
    description,
    url,
    siteName: siteConfig.name,
    locale: "en_US",
    type,
    images: [
      {
        url: fullImageUrl,
        width: 1200,
        height: 630,
        alt: title,
        type: "image/jpeg",
      },
    ],
  };

  if (type === "article" && publishedTime) {
    return {
      ...baseOg,
      publishedTime,
      modifiedTime: modifiedTime || publishedTime,
      authors: authors || [siteConfig.author.name],
      tags: tags || [],
      section: section || "Technology",
    };
  }

  return baseOg;
}

// Generate Twitter metadata
export function generateTwitter({
  title,
  description,
  image,
  creator,
}: {
  title: string;
  description: string;
  image?: string;
  creator?: string;
}) {
  const twitterImage = image || siteConfig.ogImage;
  const fullImageUrl = twitterImage.startsWith("http")
    ? twitterImage
    : getCanonicalUrl(twitterImage);

  return {
    card: "summary_large_image" as const,
    title,
    description,
    creator: creator || siteConfig.author.twitter,
    site: siteConfig.author.twitter,
    images: [fullImageUrl],
  };
}

// Generate article-specific metadata
export function generateArticleMetadata(article: Article): Metadata {
  const url = getCanonicalUrl(`/articles/${article.slug}`);
  const title = generateTitle(article.title);
  const description = generateDescription(article.excerpt);
  const keywords = generateKeywords(article.tags);

  return {
    title,
    description,
    keywords,
    authors: [{ name: article.author }],
    creator: article.author,
    publisher: siteConfig.name,
    alternates: {
      canonical: url,
    },
    openGraph: generateOpenGraph({
      title: article.title,
      description: article.excerpt,
      url,
      type: "article",
      publishedTime: article.date,
      authors: [article.author],
      tags: article.tags,
      section: article.category,
    }),
    twitter: generateTwitter({
      title: article.title,
      description: article.excerpt,
      creator: `@${article.author.toLowerCase().replace(/\s+/g, "")}`,
    }),
    other: {
      "article:published_time": article.date,
      "article:author": article.author,
      "article:section": article.category,
      "article:tag": article.tags.join(","),
    },
  };
}

// Generate JSON-LD structured data for articles
export function generateArticleJsonLd(article: Article) {
  const url = getCanonicalUrl(`/articles/${article.slug}`);
  const imageUrl = getCanonicalUrl(siteConfig.ogImage);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: [imageUrl],
    datePublished: article.date,
    dateModified: article.date,
    author: {
      "@type": "Person",
      name: article.author,
      url: siteConfig.author.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: getCanonicalUrl("/logo.png"),
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    articleSection: article.category,
    keywords: article.tags.join(", "),
    wordCount: article.content.split(/\s+/).length,
    timeRequired: `PT${article.readTime}M`,
    url,
  };
}

// Generate breadcrumb JSON-LD
export function generateBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// Generate website JSON-LD
export function generateWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    sameAs: [
      siteConfig.social.twitter,
      siteConfig.social.github,
      siteConfig.social.linkedin,
    ].filter(Boolean),
  };
}
