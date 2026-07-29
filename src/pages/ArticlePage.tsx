import { Link, useParams } from 'react-router-dom';
import { getArticleById, formatDate } from '@/data/articles';
import MarkdownRenderer from '@/components/blog/MarkdownRenderer';
import { Calendar, ArrowLeft, Tag } from 'lucide-react';

export default function ArticlePage() {
  const { id } = useParams<{ id: string }>();
  const article = getArticleById(id || '');

  if (!article) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold text-stone-400 mb-4">
          文章未找到
        </h2>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-100 text-violet-700 font-medium hover:bg-violet-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          返回首页
        </Link>
      </div>
    );
  }

  return (
    <article className="space-y-8">
      {/* Back link */}
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm text-stone-500 hover:text-violet-700 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        返回文章列表
      </Link>

      {/* Article Header */}
      <header className="space-y-4 pb-6 border-b border-stone-200/80">
        <h1 className="text-3xl font-bold tracking-tight text-stone-800">
          {article.title}
        </h1>
        <div className="flex items-center gap-4 text-sm text-stone-500">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            {formatDate(article.date)}
          </span>
          <span>作者：{article.author}</span>
        </div>
        <div className="flex items-center gap-2">
          {article.tags.map((tag) => (
            <Link
              key={tag}
              to={`/tags?tag=${encodeURIComponent(tag)}`}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-violet-50 text-violet-600 text-sm font-medium hover:bg-violet-100 transition-colors"
            >
              <Tag className="w-3.5 h-3.5" />
              {tag}
            </Link>
          ))}
        </div>
        <p className="text-stone-500 leading-relaxed">{article.summary}</p>
      </header>

      {/* Article Content */}
      <MarkdownRenderer content={article.content} />
    </article>
  );
}
