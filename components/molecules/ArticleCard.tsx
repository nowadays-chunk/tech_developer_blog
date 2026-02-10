import Link from 'next/link';
import { Article } from '@/types';
import Badge from '@/components/atoms/Badge';
import { formatDate, formatRelativeTime } from '@/lib/utils';
import { Clock, Calendar, ArrowRight } from 'lucide-react';

export interface ArticleCardProps {
    article: Article;
    variant?: 'default' | 'featured';
}

export default function ArticleCard({ article, variant = 'default' }: ArticleCardProps) {
    const isFeatured = variant === 'featured' || article.featured;

    return (
        <Link
            href={`/article/${article.slug}`}
            className={`group block overflow-hidden rounded-lg border transition-all duration-300 ${isFeatured
                    ? 'bg-gradient-to-br from-zinc-900 via-zinc-900 to-blue-950 border-zinc-800 hover:border-blue-700 shadow-lg shadow-blue-900/10'
                    : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'
                } hover:shadow-xl hover:-translate-y-1`}
        >
            <div className="p-6">
                {/* Category & Meta */}
                <div className="flex items-center justify-between mb-3">
                    <Badge variant="primary" size="sm">
                        {article.category}
                    </Badge>
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                        <Clock className="h-3 w-3" />
                        {article.readTime} min read
                    </div>
                </div>

                {/* Title */}
                <h3
                    className={`font-semibold mb-2 group-hover:text-blue-400 transition-colors ${isFeatured ? 'text-2xl' : 'text-xl'
                        }`}
                >
                    {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-zinc-400 text-sm mb-4 line-clamp-2">{article.excerpt}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {article.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="default" size="sm">
                            {tag}
                        </Badge>
                    ))}
                    {article.tags.length > 3 && (
                        <Badge variant="default" size="sm">
                            +{article.tags.length - 3}
                        </Badge>
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-sm font-semibold">
                            {article.author.name.charAt(0)}
                        </div>
                        <div className="text-sm">
                            <p className="text-zinc-300 font-medium">{article.author.name}</p>
                            <p className="text-zinc-500 text-xs" title={formatDate(article.publishedAt)}>
                                {formatRelativeTime(article.publishedAt)}
                            </p>
                        </div>
                    </div>

                    <ArrowRight className="h-5 w-5 text-zinc-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                </div>
            </div>
        </Link>
    );
}
