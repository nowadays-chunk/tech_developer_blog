import { notFound } from 'next/navigation';
import { articles, getArticleBySlug } from '@/data/articles';
import { formatDate, formatRelativeTime, cn } from '@/lib/utils';
import Badge from '@/components/atoms/Badge';
import CodeBlock from '@/components/molecules/CodeBlock';
import TableOfContents from '@/components/molecules/TableOfContents';
import ArticleCard from '@/components/molecules/ArticleCard';
import { Clock, Calendar, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export async function generateStaticParams() {
    return articles.map((article) => ({
        slug: article.slug,
    }));
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const article = getArticleBySlug(slug);

    if (!article) {
        notFound();
    }

    // Extract headings for TOC (simplified - in production you'd parse the markdown)
    const headings = [
        { id: 'introduction', text: 'Introduction', level: 2 },
        { id: 'key-benefits', text: 'Key Benefits', level: 2 },
        { id: 'advanced-topics', text: 'Advanced Topics', level: 2 },
        { id: 'conclusion', text: 'Conclusion', level: 2 },
    ];

    // Get related articles (same category, excluding current)
    const relatedArticles = articles
        .filter((a) => a.category === article.category && a.id !== article.id)
        .slice(0, 3);

    return (
        <div className="min-h-screen">
            {/* Back Button */}
            <div className="border-b border-zinc-800 bg-zinc-900/50">
                <div className="container mx-auto px-4 py-4">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-100 transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to articles
                    </Link>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_250px] gap-12">
                    {/* Main Content */}
                    <article className="max-w-3xl">
                        {/* Header */}
                        <header className="mb-8">
                            <div className="flex items-center gap-3 mb-4">
                                <Badge variant="primary">{article.category}</Badge>
                                <div className="flex items-center gap-4 text-sm text-zinc-500">
                                    <span className="flex items-center gap-1">
                                        <Clock className="h-4 w-4" />
                                        {article.readTime} min read
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Calendar className="h-4 w-4" />
                                        {formatDate(article.publishedAt)}
                                    </span>
                                </div>
                            </div>

                            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
                                {article.title}
                            </h1>

                            <p className="text-xl text-zinc-400 mb-6">{article.excerpt}</p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                {article.tags.map((tag) => (
                                    <Badge key={tag} variant="default">
                                        {tag}
                                    </Badge>
                                ))}
                            </div>

                            {/* Author */}
                            <div className="flex items-center gap-3 pt-6 border-t border-zinc-800">
                                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-lg font-semibold">
                                    {article.author.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-zinc-100 font-medium">{article.author.name}</p>
                                    <p className="text-sm text-zinc-500">{article.author.role}</p>
                                </div>
                            </div>
                        </header>

                        {/* Content */}
                        <div className="prose prose-invert max-w-none">
                            <div
                                className="article-content"
                                dangerouslySetInnerHTML={{ __html: article.content.replace(/\n/g, '<br/>') }}
                            />
                        </div>

                        {/* Code Examples */}
                        {article.id === '1' && (
                            <div className="mt-8">
                                <CodeBlock
                                    code={`interface User {
  id: string;
  name: string;
  email: string;
}

function greetUser(user: User): string {
  return \`Hello, \${user.name}!\`;
}`}
                                    language="typescript"
                                    filename="user.ts"
                                    showLineNumbers
                                />
                            </div>
                        )}

                        {/* Related Articles */}
                        {relatedArticles.length > 0 && (
                            <div className="mt-16 pt-8 border-t border-zinc-800">
                                <h3 className="text-2xl font-bold mb-6">Related Articles</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {relatedArticles.map((related) => (
                                        <ArticleCard key={related.id} article={related} />
                                    ))}
                                </div>
                            </div>
                        )}
                    </article>

                    {/* Sidebar - Table of Contents */}
                    <aside className="hidden lg:block">
                        <TableOfContents headings={headings} />
                    </aside>
                </div>
            </div>
        </div>
    );
}
