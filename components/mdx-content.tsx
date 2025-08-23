"use client";

import { MDXRemote } from "next-mdx-remote";
import { serialize } from "next-mdx-remote/serialize";
import { useMDXComponents } from "./mdx-components";
import { useEffect, useState } from "react";
import rehypePrismPlus from "rehype-prism-plus";

interface MDXContentProps {
  content: string;
}

export default function MDXContent({ content }: MDXContentProps) {
  const [mdxSource, setMdxSource] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const components = useMDXComponents({});

  useEffect(() => {
    const serializeContent = async () => {
      try {
        const serialized = await serialize(content, {
          mdxOptions: {
            rehypePlugins: [
              [
                rehypePrismPlus,
                {
                  ignoreMissing: true,
                  showLineNumbers: false,
                },
              ],
            ],
          },
        });
        setMdxSource(serialized);
      } catch (error) {
        console.error("Error serializing MDX content:", error);
      } finally {
        setIsLoading(false);
      }
    };

    serializeContent();
  }, [content]);

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-5/6"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-4/5"></div>
        <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-1/3 mt-8"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
      </div>
    );
  }

  if (!mdxSource) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500 dark:text-gray-400">
          Failed to load article content.
        </p>
      </div>
    );
  }

  return (
    <div className="prose prose-lg max-w-none dark:prose-invert">
      <MDXRemote {...mdxSource} components={components} />
    </div>
  );
}
