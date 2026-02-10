import { Article, SearchResult } from '@/types';

/**
 * Simple fuzzy search implementation
 */
export function fuzzySearch(query: string, articles: Article[]): SearchResult[] {
    if (!query.trim()) return [];

    const searchTerms = query.toLowerCase().split(/\s+/);

    const results: SearchResult[] = articles
        .map((article) => {
            let score = 0;
            const matchedFields: string[] = [];

            const title = article.title.toLowerCase();
            const excerpt = article.excerpt.toLowerCase();
            const content = article.content.toLowerCase();
            const tags = article.tags.map(t => t.toLowerCase());
            const category = article.category.toLowerCase();

            searchTerms.forEach((term) => {
                // Title matches (highest weight)
                if (title.includes(term)) {
                    score += 10;
                    if (!matchedFields.includes('title')) matchedFields.push('title');
                }

                // Tag matches
                if (tags.some(tag => tag.includes(term))) {
                    score += 8;
                    if (!matchedFields.includes('tags')) matchedFields.push('tags');
                }

                // Category matches
                if (category.includes(term)) {
                    score += 7;
                    if (!matchedFields.includes('category')) matchedFields.push('category');
                }

                // Excerpt matches
                if (excerpt.includes(term)) {
                    score += 5;
                    if (!matchedFields.includes('excerpt')) matchedFields.push('excerpt');
                }

                // Content matches (lowest weight)
                if (content.includes(term)) {
                    score += 2;
                    if (!matchedFields.includes('content')) matchedFields.push('content');
                }
            });

            return { article, score, matchedFields };
        })
        .filter((result) => result.score > 0)
        .sort((a, b) => b.score - a.score);

    return results;
}

/**
 * Filter articles by tags
 */
export function filterByTags(articles: Article[], tags: string[]): Article[] {
    if (tags.length === 0) return articles;

    return articles.filter((article) =>
        tags.some((tag) => article.tags.includes(tag))
    );
}

/**
 * Filter articles by category
 */
export function filterByCategory(articles: Article[], category: string): Article[] {
    if (!category) return articles;

    return articles.filter((article) => article.category === category);
}

/**
 * Get all unique tags from articles with counts
 */
export function getAllTags(articles: Article[]): { name: string; count: number }[] {
    const tagMap = new Map<string, number>();

    articles.forEach((article) => {
        article.tags.forEach((tag) => {
            tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
        });
    });

    return Array.from(tagMap.entries())
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count);
}

/**
 * Get all unique categories with counts
 */
export function getAllCategories(articles: Article[]): { name: string; count: number }[] {
    const categoryMap = new Map<string, number>();

    articles.forEach((article) => {
        categoryMap.set(article.category, (categoryMap.get(article.category) || 0) + 1);
    });

    return Array.from(categoryMap.entries())
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count);
}
