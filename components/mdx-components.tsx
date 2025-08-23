import type { MDXComponents } from "mdx/types";
import CodeBlock from "./code-block";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // Custom components for MDX content
    h1: ({ children }) => (
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-10 mb-4 leading-tight">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-3 leading-tight">
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
        {children}
      </p>
    ),
    ul: ({ children }) => (
      <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-6 space-y-2">
        {children}
      </ul>
    ),
    li: ({ children }) => <li className="leading-relaxed">{children}</li>,
    strong: ({ children }) => (
      <strong className="font-semibold text-gray-900 dark:text-white">
        {children}
      </strong>
    ),
    code: ({ children, className, ...props }) => {
      // Check if this is inline code (no className means it's inline)
      const isInline = !className;

      if (isInline) {
        return (
          <code className="bg-slate-100 dark:bg-slate-800 text-pink-600 dark:text-pink-400 px-2 py-1 rounded text-sm font-mono border border-slate-200 dark:border-slate-700">
            {children}
          </code>
        );
      }

      // This is a code block, Shiki will handle the styling
      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    },
    pre: ({ children, ...props }) => {
      // Check if this is a code block (has language class)
      const isCodeBlock =
        props.className && props.className.includes("language-");

      if (isCodeBlock) {
        return (
          <div className="relative mb-6">
            <CodeBlock
              className="rounded-lg p-6 text-sm leading-relaxed shadow-sm font-mono border border-gray-200 dark:border-gray-700"
              {...props}
            >
              {children}
            </CodeBlock>
          </div>
        );
      }

      // Regular pre tag without syntax highlighting
      return (
        <div className="relative mb-6">
          <pre
            className="rounded-lg p-6 text-sm leading-relaxed shadow-sm font-mono border border-gray-200 dark:border-gray-700"
            {...props}
          >
            {children}
          </pre>
        </div>
      );
    },
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-600 dark:text-gray-400 mb-6">
        {children}
      </blockquote>
    ),
    ...components,
  };
}
