import { articles } from '@/data/articles';
import { getAllTags } from '@/lib/search';
import Badge from '@/components/atoms/Badge';
import Link from 'next/link';
import { Tag as TagIcon, TrendingUp } from 'lucide-react';

export const metadata = {
    title: 'Tags - DevBlog',
    description: 'Browse all article tags and topics.',
};

export default function TagsPage() {
    const tags = getAllTags(articles);

    // Get most popular tags (top 5)
    const popularTags = tags.slice(0, 5);
    const otherTags = tags.slice(5);

    return (
        <div className="min-h-screen">
            {/* Header */}
            <section className="border-b border-zinc-800 bg-gradient-to-b from-zinc-900 to-transparent">
                <div className="container mx-auto px-4 py-16">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-400 text-sm font-medium mb-6">
                            <TagIcon className="h-4 w-4" />
                            Browse by Topic
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">All Tags</h1>
                        <p className="text-xl text-zinc-400">
                            Explore articles organized by programming languages, frameworks, and technologies.
                        </p>
                    </div>
                </div>
            </section>

            {/* Tags */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl">
                        {/* Popular Tags */}
                        <div className="mb-12">
                            <div className="flex items-center gap-2 mb-6">
                                <TrendingUp className="h-5 w-5 text-blue-400" />
                                <h2 className="text-2xl font-bold">Most Popular</h2>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                {popularTags.map((tag) => (
                                    <Link
                                        key={tag.name}
                                        href={`/?tag=${encodeURIComponent(tag.name)}`}
                                        className="group p-6 rounded-lg border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 hover:border-zinc-700 transition-all"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <h3 className="text-lg font-semibold text-zinc-100 group-hover:text-blue-400 transition-colors">
                                                {tag.name}
                                            </h3>
                                            <Badge variant="primary">{tag.count}</Badge>
                                        </div>
                                        <p className="text-sm text-zinc-500">
                                            {tag.count} article{tag.count !== 1 ? 's' : ''}
                                        </p>
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* All Other Tags */}
                        {otherTags.length > 0 && (
                            <div>
                                <h2 className="text-2xl font-bold mb-6">All Tags</h2>
                                <div className="flex flex-wrap gap-3">
                                    {otherTags.map((tag) => (
                                        <Link
                                            key={tag.name}
                                            href={`/?tag=${encodeURIComponent(tag.name)}`}
                                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 hover:border-zinc-700 transition-all text-zinc-300 hover:text-zinc-100"
                                        >
                                            {tag.name}
                                            <span className="text-xs text-zinc-500">({tag.count})</span>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}
