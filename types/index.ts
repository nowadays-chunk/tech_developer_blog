// Article type
export interface Article {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    tags: string[];
    category: string;
    author: {
        name: string;
        avatar: string;
        role: string;
    };
    publishedAt: string;
    updatedAt: string;
    readTime: number;
    featured?: boolean;
    version?: string;
    versions?: ArticleVersion[];
}

// Article version
export interface ArticleVersion {
    version: string;
    publishedAt: string;
    changelog: string[];
}

// Tag type
export interface Tag {
    name: string;
    count: number;
    color?: string;
}

// Changelog entry
export interface ChangelogEntry {
    version: string;
    date: string;
    type: 'feature' | 'improvement' | 'bugfix' | 'breaking';
    changes: Change[];
}

export interface Change {
    title: string;
    description: string;
    prNumber?: string;
}

// Search result
export interface SearchResult {
    article: Article;
    score: number;
    matchedFields: string[];
}

// Category
export interface Category {
    name: string;
    slug: string;
    description: string;
    count: number;
}
