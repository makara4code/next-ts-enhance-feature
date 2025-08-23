import Link from "next/link";
import type { Metadata } from "next";

import { getAllArticles } from "@/lib/mdx";
import {
  siteConfig,
  getCanonicalUrl,
  generateOpenGraph,
  generateTwitter,
} from "@/lib/seo";

// Generate metadata for the articles listing page
const articlesUrl = getCanonicalUrl("/articles");
const articlesTitle = "Articles | Latest Web Development Insights";
const articlesDescription =
  "Stay updated with the latest developments in web technology and our platform. Explore articles on Next.js, React, Tailwind CSS, and more.";

export const metadata: Metadata = {
  title: articlesTitle,
  description: articlesDescription,
  keywords:
    "web development, Next.js, React, Tailwind CSS, JavaScript, TypeScript, articles, blog, programming, frontend, backend",
  alternates: {
    canonical: articlesUrl,
  },
  openGraph: generateOpenGraph({
    title: articlesTitle,
    description: articlesDescription,
    url: articlesUrl,
    type: "website",
  }),
  twitter: generateTwitter({
    title: articlesTitle,
    description: articlesDescription,
  }),
  other: {
    "article:section": "Technology",
  },
};

export default function Articles() {
  const articles = getAllArticles();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        {/* Navigation */}
        <nav className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Home
          </Link>
        </nav>

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-8">
            Latest Articles
          </h1>

          <p className="text-lg text-gray-600 dark:text-gray-300 mb-12">
            Stay updated with the latest developments in web technology and our
            platform.
          </p>

          {/* Articles Grid */}
          <div className="space-y-6">
            {articles.map((item) => (
              <article
                key={item.slug}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-200"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                  <span className="inline-block px-3 py-1 text-xs font-medium text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/30 rounded-full mb-2 sm:mb-0">
                    {item.category}
                  </span>
                  <time className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(item.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </div>

                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {item.title}
                </h2>

                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {item.excerpt}
                </p>

                <Link
                  href={`/articles/${item.slug}`}
                  className="mt-4 inline-block text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 rounded-md px-2 py-1"
                >
                  Read more →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
