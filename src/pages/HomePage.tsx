import { Link } from 'react-router-dom';
import { articles, getAllTags, formatDate } from '@/data/articles';
import { Calendar, ArrowRight, Tag } from 'lucide-react';

export default function HomePage() {
  const tags = getAllTags();

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 via-indigo-600 to-purple-700 px-8 py-16 text-white shadow-2xl shadow-violet-500/20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"></div>
        <div className="relative z-10">
          <h1 className="text-4xl font-bold tracking-tight mb-3">
            博客主题
          </h1>
          <p className="text-lg text-white/80 max-w-md">
            用文字记录思考，用代码构建未来。分享技术见解与生活感悟。
          </p>
          <div className="flex items-center gap-4 mt-6 text-sm text-white/60">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              {articles.length} 篇文章
            </span>
            <span className="flex items-center gap-1">
              <Tag className="w-3.5 h-3.5" />
              {tags.length} 个标签
            </span>
          </div>
        </div>
      </section>

      {/* Tags Quick Access */}
      <section>
        <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider mb-3">
          标签分类
        </h2>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Link
              key={tag.name}
              to={`/tags?tag=${encodeURIComponent(tag.name)}`}
              className="group inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-stone-100 text-stone-600 text-sm font-medium hover:bg-violet-100 hover:text-violet-700 transition-all duration-200"
            >
              {tag.name}
              <span className="text-xs text-stone-400 group-hover:text-violet-500">
                {tag.count}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Articles List */}
      <section>
        <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider mb-6">
          最新文章
        </h2>
        <div className="space-y-4">
          {articles.map((article) => (
            <Link
              key={article.id}
              to={`/article/${article.id}`}
              className="group block p-6 rounded-xl bg-white border border-stone-200/80 hover:border-violet-300/60 hover:shadow-lg hover:shadow-violet-500/8 transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-semibold text-stone-800 group-hover:text-violet-700 transition-colors duration-200 mb-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-stone-500 line-clamp-2 mb-3">
                    {article.summary}
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-xs text-stone-400">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDate(article.date)}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-violet-50 text-violet-600 text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <ArrowRight
                  className="w-5 h-5 text-stone-300 group-hover:text-violet-500 group-hover:translate-x-1 transition-all duration-200 flex-shrink-0 mt-1"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
