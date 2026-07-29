import { Mail, Github, MapPin, Heart, Code2, BookOpen } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="space-y-10">
      {/* Profile Section */}
      <section className="flex flex-col items-center text-center py-8">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center mb-6 shadow-xl shadow-violet-500/20">
          <BookOpen className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-stone-800 mb-2">
          关于博主
        </h1>
        <p className="text-stone-500 max-w-md leading-relaxed">
          一个热爱技术和写作的开发者。相信分享知识能让世界变得更美好，
          在这里记录学习心得、技术思考和生活感悟。
        </p>
      </section>

      {/* Info Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-xl bg-white border border-stone-200/80">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-violet-100 flex items-center justify-center">
              <Code2 className="w-5 h-5 text-violet-600" />
            </div>
            <h3 className="font-semibold text-stone-800">技术栈</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {['React', 'TypeScript', 'Node.js', 'Python', 'CSS', 'Docker'].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-stone-100 text-stone-600 text-sm font-medium"
                >
                  {tech}
                </span>
              )
            )}
          </div>
        </div>

        <div className="p-5 rounded-xl bg-white border border-stone-200/80">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
              <Heart className="w-5 h-5 text-emerald-600" />
            </div>
            <h3 className="font-semibold text-stone-800">兴趣爱好</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {['编程', '阅读', '写作', '摄影', '开源', '咖啡'].map(
              (hobby) => (
                <span
                  key={hobby}
                  className="px-3 py-1 rounded-full bg-stone-100 text-stone-600 text-sm font-medium"
                >
                  {hobby}
                </span>
              )
            )}
          </div>
        </div>

        <div className="p-5 rounded-xl bg-white border border-stone-200/80">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-amber-600" />
            </div>
            <h3 className="font-semibold text-stone-800">所在地</h3>
          </div>
          <p className="text-stone-500">中国 · 互联网世界</p>
        </div>

        <div className="p-5 rounded-xl bg-white border border-stone-200/80">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <Mail className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="font-semibold text-stone-800">联系方式</h3>
          </div>
          <div className="space-y-2 text-sm text-stone-500">
            <p>blog@example.com</p>
            <div className="flex items-center gap-2">
              <Github className="w-4 h-4" />
              <span>github.com/blogger</span>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Philosophy */}
      <section className="p-8 rounded-xl bg-gradient-to-br from-violet-50 to-indigo-50 border border-violet-200/60">
        <h2 className="text-xl font-semibold text-violet-800 mb-4">
          📝 写博客的初心
        </h2>
        <div className="space-y-3 text-stone-600 leading-relaxed">
          <p>
            写博客不是为了炫耀技术，而是为了沉淀思考。每一次写作都是对知识的重新梳理，
            把模糊的认知变成清晰的表达。
          </p>
          <p>
            如果我的文字能帮助到哪怕一个人少走一点弯路，那就值得了。
            知识只有在分享中才能真正增值。
          </p>
          <p className="text-sm text-violet-500 italic">
            "Teaching is the best way to learn."
          </p>
        </div>
      </section>
    </div>
  );
}
