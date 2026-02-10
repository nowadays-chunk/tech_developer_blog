import { ChangelogEntry } from '@/types';

export const changelog: ChangelogEntry[] = [
    {
        version: '2.1.0',
        date: '2024-02-01T00:00:00Z',
        type: 'feature',
        changes: [
            {
                title: 'Advanced Search Functionality',
                description: 'Added fuzzy search with keyboard shortcuts (Cmd+K) for faster article discovery.',
                prNumber: '123',
            },
            {
                title: 'Tag Filter System',
                description: 'Implemented multi-select tag filtering with visual indicators and count badges.',
                prNumber: '124',
            },
            {
                title: 'Code Block Improvements',
                description: 'Enhanced code blocks with syntax highlighting, copy button, and line highlighting support.',
                prNumber: '125',
            },
        ],
    },
    {
        version: '2.0.0',
        date: '2024-01-15T00:00:00Z',
        type: 'breaking',
        changes: [
            {
                title: 'Complete UI Redesign',
                description: 'Migrated to dark mode by default with a new utility-first design system.',
                prNumber: '100',
            },
            {
                title: 'Next.js 14 Upgrade',
                description: 'Updated to Next.js 14 with App Router and React Server Components.',
                prNumber: '101',
            },
        ],
    },
    {
        version: '1.5.0',
        date: '2024-01-01T00:00:00Z',
        type: 'improvement',
        changes: [
            {
                title: 'Performance Optimization',
                description: 'Improved page load times by 40% through image optimization and code splitting.',
                prNumber: '85',
            },
            {
                title: 'Mobile Responsiveness',
                description: 'Enhanced mobile experience with improved touch targets and navigation.',
                prNumber: '86',
            },
        ],
    },
    {
        version: '1.4.2',
        date: '2023-12-20T00:00:00Z',
        type: 'bugfix',
        changes: [
            {
                title: 'Fixed Search Highlighting',
                description: 'Resolved issue where search term highlighting was not working correctly.',
                prNumber: '78',
            },
            {
                title: 'Table of Contents Navigation',
                description: 'Fixed TOC active state tracking on article pages.',
                prNumber: '79',
            },
        ],
    },
];
