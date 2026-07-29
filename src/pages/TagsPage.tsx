import { Link, useSearchParams } from 'react-router-dom';
import { getAllTags, getArticlesByTag, formatDate } from '@/data/articles';
import { Tag, Calendar, ArrowRight } from 'lucide-react';

export default function TagsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTag = searchParams.get('tag') || '';
  const allTags = getAllTags();
  const filteredArticles = activeTag
    ? getArticlesByTag(activeTag)
    : [];

  return (
    <div className="space-y-10">
      {/* Header */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-stone-800 mb-2">
          标签分类
        </h1>
        <p className="text-stone-500">
          通过标签快速找到感兴趣的文章主题
        </p>
      </section>

      {/* Tags Grid */}
      <section>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {allTags.map((tag) => (
            <button
              key={tag.name}
              onClick={() =>
                setSearchParams(
                  activeTag === tag.name ? {} : { tag: tag.name }
                )
              }
              className={`group relative p-4 rounded-xl border transition-all duration-200 ${
                activeTag === tag.name
                  ? 'bg-violet-100 border-violet-300 text-violet-700 shadow-md shadow-violet-500/10'
                  : 'bg-white border-stone-200 text-stone-600 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4" />
                  <span className="font-medium">{tag.name}</span>
                </div>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    activeTag === tag.name
                      ? 'bg-violet-200 text-violet-700'
                      : 'bg-stone-100 text-stone-400'
                  }`}
                >
                  {tag.count} 篇
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Filtered Articles */}
      {activeTag && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-stone-800">
              标签「{activeTag}」下的文章
            </h2>
            <span className="text-sm text-stone-400">
              共 {filteredArticles.length} 篇
            </span>
          </div>
          {filteredArticles.length > 0 ? (
            <div className="space-y-3">
              {filteredArticles.map((article) => (
                <Link
                  key={article.id}
                  to={`/article/${article.id}`}
                  className="group block p-5 rounded-xl bg-white border border-stone-200/80 hover:border-violet-300/60 hover:shadow-md transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-stone-800 group-hover:text-violet-700 transition-colors mb-1">
                        {article.title}
                      </h3>
                      <p className="text-sm text-stone-500 line-clamp-2 mb-2">
                        {article.summary}
                      </p>
                      <span className="flex items-center gap-1 text-xs text-stone-400">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(article.date)}
                      </span>
                    </div>
                    <ArrowRight
                      className="w-5 h-5 text-stone-300 group-hover:text-violet-500 group-hover:translate-x-1 transition-all mt-1"
                    />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-stone-400 py-8">
              该标签下暂无文章
            </p>
          )}
        </section>
      )}

      {!activeTag && (
        <div className="text-center text-stone-400 py-8">
          <Tag className="w-12 h-12 mx-auto mb-3 text-stone-300" />
          <p>点击标签查看相关文章</p>
        </div>
      )}
    </div>
  );
}
