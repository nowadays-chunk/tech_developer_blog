import { articles, getFeaturedArticles } from '@/data/articles';
import ArticleList from '@/components/organisms/ArticleList';
import ArticleCard from '@/components/molecules/ArticleCard';
import { Code2, Zap, BookOpen } from 'lucide-react';

export default function HomePage() {
  const featuredArticles = getFeaturedArticles();
  const allArticles = articles;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="border-b border-zinc-800 bg-gradient-to-b from-zinc-900 to-transparent">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-400 text-sm font-medium mb-6">
              <Zap className="h-4 w-4" />
              Developer Experience First
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Technical Articles for{' '}
              <span className="gradient-text">Modern Developers</span>
            </h1>
            <p className="text-xl text-zinc-400 mb-8 text-balance">
              Deep dives into TypeScript, React, Node.js, DevOps, and more.
              Learn with code examples, best practices, and real-world insights.
            </p>
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2 text-zinc-300">
                <Code2 className="h-5 w-5 text-blue-400" />
                <span><strong>{articles.length}</strong> Articles</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-300">
                <BookOpen className="h-5 w-5 text-blue-400" />
                <span>Syntax Highlighting</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-300">
                <Zap className="h-5 w-5 text-blue-400" />
                <span>Advanced Search</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <section className="border-b border-zinc-800">
          <div className="container mx-auto px-4 py-12">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-zinc-100">Featured Articles</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredArticles.map((article) => (
                <ArticleCard key={article.id} article={article} variant="featured" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Articles with Search and Filters */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-100 mb-2">All Articles</h2>
            <p className="text-zinc-400">
              Search and filter articles by tags to find exactly what you need
            </p>
          </div>
          <ArticleList articles={allArticles} />
        </div>
      </section>
    </div>
  );
}
