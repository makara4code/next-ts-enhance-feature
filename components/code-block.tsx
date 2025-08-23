"use client";

import type { ReactNode } from "react";
import CopyButton from "./copy-button";

interface CodeBlockProps {
  children: ReactNode;
  className?: string;
}

export default function CodeBlock({ children, className }: CodeBlockProps) {
  // Extract the text content from the code block
  const getTextContent = (node: ReactNode): string => {
    if (typeof node === "string") {
      return node;
    }
    if (typeof node === "number") {
      return node.toString();
    }
    if (Array.isArray(node)) {
      return node.map(getTextContent).join("");
    }
    if (node && typeof node === "object" && "props" in node) {
      return getTextContent((node as any).props.children);
    }
    return "";
  };

  const codeText = getTextContent(children);

  return (
    <div className="relative group">
      <pre className={className}>
        {children}
        <CopyButton text={codeText} />
      </pre>
    </div>
  );
}
