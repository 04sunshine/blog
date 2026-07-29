import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeSlug from 'rehype-slug';
import type { Components } from 'react-markdown';

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const components: Components = {
    h1: ({ children }) => (
      <h1 className="text-3xl font-bold text-stone-800 mt-8 mb-4 tracking-tight">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-2xl font-semibold text-stone-800 mt-6 mb-3 border-b border-stone-200 pb-2">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl font-semibold text-stone-700 mt-4 mb-2">
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="text-stone-600 leading-relaxed mb-4">{children}</p>
    ),
    ul: ({ children }) => (
      <ul className="list-disc list-inside space-y-1.5 mb-4 text-stone-600 pl-2">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-inside space-y-1.5 mb-4 text-stone-600 pl-2">
        {children}
      </ol>
    ),
    li: ({ children }) => (
      <li className="leading-relaxed">{children}</li>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-violet-400 bg-violet-50 pl-4 pr-3 py-3 rounded-r-lg mb-4 text-stone-600 italic">
        {children}
      </blockquote>
    ),
    code: ({ className, children, ...props }) => {
      const isInline = !className;
      if (isInline) {
        return (
          <code className="bg-stone-100 text-violet-700 px-1.5 py-0.5 rounded text-sm font-mono" {...props}>
            {children}
          </code>
        );
      }
      return (
        <code className={`${className || ''} text-sm`} {...props}>
          {children}
        </code>
      );
    },
    pre: ({ children }) => (
      <pre className="bg-stone-900 text-stone-100 rounded-xl p-4 mb-4 overflow-x-auto text-sm leading-relaxed shadow-lg">
        {children}
      </pre>
    ),
    a: ({ href, children }) => (
      <a
        href={href}
        className="text-violet-600 hover:text-violet-800 underline underline-offset-2 transition-colors"
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    ),
    table: ({ children }) => (
      <div className="overflow-x-auto mb-4">
        <table className="w-full border-collapse rounded-lg overflow-hidden shadow-sm">
          {children}
        </table>
      </div>
    ),
    th: ({ children }) => (
      <th className="bg-stone-100 text-stone-700 px-4 py-2.5 text-sm font-semibold text-left border-b border-stone-200">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="px-4 py-2.5 text-sm text-stone-600 border-b border-stone-100">
        {children}
      </td>
    ),
    hr: () => (
      <hr className="border-stone-200 my-8" />
    ),
    strong: ({ children }) => (
      <strong className="font-semibold text-stone-800">{children}</strong>
    ),
    em: ({ children }) => (
      <em className="italic text-violet-600">{children}</em>
    ),
  };

  return (
    <div className="prose-custom">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight, rehypeSlug]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
