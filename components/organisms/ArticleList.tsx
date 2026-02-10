'use client';

import { useState } from 'react';
import { Article } from '@/types';
import ArticleCard from '@/components/molecules/ArticleCard';
import SearchBar from '@/components/molecules/SearchBar';
import TagFilter from '@/components/molecules/TagFilter';
import { fuzzySearch, filterByTags, getAllTags } from '@/lib/search';
import { Filter } from 'lucide-react';

export interface ArticleListProps {
    articles: Article[];
}

export default function ArticleList({ articles }: ArticleListProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [showFilters, setShowFilters] = useState(false);

    // Get all tags
    const allTags = getAllTags(articles);

    // Filter articles
    let filteredArticles = articles;

    // Apply search
    if (searchQuery.trim()) {
        const searchResults = fuzzySearch(searchQuery, articles);
        filteredArticles = searchResults.map((r) => r.article);
    }

    // Apply tag filters
    if (selectedTags.length > 0) {
        filteredArticles = filterByTags(filteredArticles, selectedTags);
    }

    const handleTagToggle = (tag: string) => {
        setSelectedTags((prev) =>
            prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
        );
    };

    const handleClearTags = () => {
        setSelectedTags([]);
    };

    return (
        <div className="space-y-8">
            {/* Search and Filter Controls */}
            <div className="space-y-4">
                <div className="flex gap-3">
                    <div className="flex-1">
                        <SearchBar onSearch={setSearchQuery} />
                    </div>
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="lg:hidden px-4 py-2 bg-zinc-800 text-zinc-100 rounded-lg border border-zinc-700 hover:border-zinc-600 transition-colors flex items-center gap-2"
                    >
                        <Filter className="h-4 w-4" />
                        Filters
                    </button>
                </div>

                {/* Tag Filters */}
                <div className={showFilters ? 'block' : 'hidden lg:block'}>
                    <TagFilter
                        tags={allTags}
                        selectedTags={selectedTags}
                        onTagToggle={handleTagToggle}
                        onClearAll={handleClearTags}
                    />
                </div>
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-between">
                <p className="text-sm text-zinc-500">
                    {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''} found
                </p>
                {(searchQuery || selectedTags.length > 0) && (
                    <button
                        onClick={() => {
                            setSearchQuery('');
                            setSelectedTags([]);
                        }}
                        className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                    >
                        Clear all filters
                    </button>
                )}
            </div>

            {/* Article Grid */}
            {filteredArticles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredArticles.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-12">
                    <p className="text-zinc-500 text-lg">No articles found</p>
                    <p className="text-zinc-600 text-sm mt-2">
                        Try adjusting your search or filters
                    </p>
                </div>
            )}
        </div>
    );
}
