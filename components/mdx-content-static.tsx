import { MDXRemote } from "next-mdx-remote/rsc";
import { useMDXComponents } from "./mdx-components";
import rehypePrismPlus from "rehype-prism-plus";

interface MDXContentStaticProps {
  content: string;
}

export default function MDXContentStatic({ content }: MDXContentStaticProps) {
  const components = useMDXComponents({});

  return (
    <div className="prose prose-lg max-w-none dark:prose-invert">
      <MDXRemote
        source={content}
        components={components}
        options={{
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
        }}
      />
    </div>
  );
}
