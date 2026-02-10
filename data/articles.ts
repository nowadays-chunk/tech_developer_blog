import { Article } from '@/types';

export const articles: Article[] = [
    {
        id: '1',
        slug: 'introduction-to-typescript',
        title: 'Introduction to TypeScript: A Complete Guide',
        excerpt: 'Learn TypeScript from scratch with this comprehensive guide covering types, interfaces, generics, and advanced patterns.',
        content: `# Introduction to TypeScript

TypeScript is a strongly typed programming language that builds on JavaScript, giving you better tooling at any scale.

## Why TypeScript?

TypeScript adds optional static typing to JavaScript. This helps catch errors early in development and provides better IDE support:

\`\`\`typescript
interface User {
  id: string;
  name: string;
  email: string;
}

function greetUser(user: User): string {
  return \`Hello, \${user.name}!\`;
}
\`\`\`

## Key Benefits

1. **Type Safety**: Catch errors at compile time
2. **Better IDE Support**: Autocomplete and IntelliSense
3. **Improved Refactoring**: Safe code transformations
4. **Documentation**: Types serve as inline documentation

## Advanced Types

TypeScript supports advanced type patterns:

\`\`\`typescript
type Result<T, E = Error> = 
  | { success: true; data: T }
  | { success: false; error: E };

async function fetchUser(id: string): Promise<Result<User>> {
  try {
    const response = await fetch(\`/api/users/\${id}\`);
    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error as Error };
  }
}
\`\`\`

## Conclusion

TypeScript is a powerful tool that enhances JavaScript development with type safety and better tooling.`,
        tags: ['TypeScript', 'JavaScript', 'Types', 'Tutorial'],
        category: 'Programming',
        author: {
            name: 'Alex Chen',
            avatar: '/avatars/alex.jpg',
            role: 'Senior Developer',
        },
        publishedAt: '2024-02-01T10:00:00Z',
        updatedAt: '2024-02-05T14:30:00Z',
        readTime: 8,
        featured: true,
    },
    {
        id: '2',
        slug: 'react-server-components',
        title: 'Understanding React Server Components',
        excerpt: 'Deep dive into React Server Components, how they work, and when to use them in your Next.js applications.',
        content: `# Understanding React Server Components

React Server Components represent a new paradigm in React development, allowing components to render on the server.

## What are Server Components?

Server Components are React components that run exclusively on the server:

\`\`\`typescript
// This is a Server Component by default in Next.js App Router
export default async function BlogPost({ slug }: { slug: string }) {
  const post = await db.post.findUnique({ where: { slug } });
  
  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  );
}
\`\`\`

## Benefits

- **Zero Bundle Size**: Server Components don't ship to the client
- **Direct Database Access**: No need for API routes
- **Automatic Code Splitting**: Better performance
- **Server-Side Data Fetching**: Faster initial page load

## Client vs Server Components

| Feature | Server Component | Client Component |
|---------|-----------------|------------------|
| Data Fetching | ✅ Direct | ❌ Requires API |
| Interactivity | ❌ No | ✅ Yes |
| Bundle Size | ✅ Zero | ❌ Counted |
| State | ❌ No | ✅ Yes |

## When to Use

Use Server Components when:
- Fetching data from a database
- Accessing backend resources
- Keeping sensitive information on the server

Use Client Components when:
- Using interactivity (onClick, onChange, etc.)
- Using React hooks (useState, useEffect, etc.)
- Using browser-only APIs`,
        tags: ['React', 'Next.js', 'Server Components', 'Performance'],
        category: 'Frontend',
        author: {
            name: 'Sarah Johnson',
            avatar: '/avatars/sarah.jpg',
            role: 'Frontend Architect',
        },
        publishedAt: '2024-01-28T14:00:00Z',
        updatedAt: '2024-01-28T14:00:00Z',
        readTime: 12,
        featured: true,
    },
    {
        id: '3',
        slug: 'advanced-git-techniques',
        title: 'Advanced Git Techniques Every Developer Should Know',
        excerpt: 'Master advanced Git workflows including rebasing, cherry-picking, and interactive staging.',
        content: `# Advanced Git Techniques

Git is more than just \`git add\` and \`git commit\`. Let's explore advanced techniques.

## Interactive Rebase

Clean up your commit history before pushing:

\`\`\`bash
# Rebase last 3 commits interactively
git rebase -i HEAD~3

# In the editor:
pick abc123 Add feature
squash def456 Fix typo
reword ghi789 Update documentation
\`\`\`

## Cherry-Picking

Apply specific commits from one branch to another:

\`\`\`bash
# Cherry-pick a single commit
git cherry-pick abc123

# Cherry-pick multiple commits
git cherry-pick abc123 def456 ghi789
\`\`\`

## Stashing with Context

Save work in progress with a descriptive message:

\`\`\`bash
# Stash with message
git stash push -m "WIP: user authentication feature"

# List stashes
git stash list

# Apply specific stash
git stash apply stash@{1}
\`\`\`

## Bisect for Bug Hunting

Find the commit that introduced a bug:

\`\`\`bash
git bisect start
git bisect bad HEAD
git bisect good v1.0.0
# Git will check out commits for you to test
git bisect good  # or bad
git bisect reset
\`\`\``,
        tags: ['Git', 'Version Control', 'DevOps', 'CLI'],
        category: 'Tools',
        author: {
            name: 'Michael Zhang',
            avatar: '/avatars/michael.jpg',
            role: 'DevOps Engineer',
        },
        publishedAt: '2024-01-25T09:00:00Z',
        updatedAt: '2024-01-25T09:00:00Z',
        readTime: 10,
    },
    {
        id: '4',
        slug: 'building-scalable-apis',
        title: 'Building Scalable REST APIs with Node.js',
        excerpt: 'Best practices for designing and implementing scalable REST APIs using Node.js and Express.',
        content: `# Building Scalable REST APIs

Learn how to build production-ready REST APIs that can handle millions of requests.

## Project Structure

Organize your API for scalability:

\`\`\`
src/
├── controllers/
├── models/
├── routes/
├── middleware/
├── services/
└── utils/
\`\`\`

## Error Handling

Centralized error handling:

\`\`\`typescript
class ApiError extends Error {
  statusCode: number;
  
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      error: err.message,
    });
  }
  
  return res.status(500).json({
    error: 'Internal server error',
  });
});
\`\`\`

## Rate Limiting

Protect your API from abuse:

\`\`\`typescript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
\`\`\``,
        tags: ['Node.js', 'API', 'Backend', 'Express'],
        category: 'Backend',
        author: {
            name: 'Alex Chen',
            avatar: '/avatars/alex.jpg',
            role: 'Senior Developer',
        },
        publishedAt: '2024-01-20T11:00:00Z',
        updatedAt: '2024-01-20T11:00:00Z',
        readTime: 15,
    },
    {
        id: '5',
        slug: 'css-grid-mastery',
        title: 'Mastering CSS Grid Layout',
        excerpt: 'Complete guide to CSS Grid with practical examples and real-world use cases.',
        content: `# Mastering CSS Grid Layout

CSS Grid is a powerful layout system for creating complex, responsive designs.

## Basic Grid

Create a simple grid:

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
\`\`\`

## Named Grid Areas

Define layout regions:

\`\`\`css
.container {
  display: grid;
  grid-template-areas:
    "header header header"
    "sidebar main main"
    "footer footer footer";
  grid-template-columns: 200px 1fr 1fr;
  gap: 1rem;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }
\`\`\`

## Responsive Grid

Mobile-first responsive design:

\`\`\`css
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
\`\`\``,
        tags: ['CSS', 'Grid', 'Layout', 'Responsive Design'],
        category: 'Frontend',
        author: {
            name: 'Sarah Johnson',
            avatar: '/avatars/sarah.jpg',
            role: 'Frontend Architect',
        },
        publishedAt: '2024-01-15T13:00:00Z',
        updatedAt: '2024-01-15T13:00:00Z',
        readTime: 7,
    },
    {
        id: '6',
        slug: 'docker-best-practices',
        title: 'Docker Best Practices for Production',
        excerpt: 'Essential Docker practices for building secure, efficient, and maintainable container images.',
        content: `# Docker Best Practices for Production

Optimize your Docker workflow with these production-ready practices.

## Multi-Stage Builds

Reduce image size:

\`\`\`dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 3000
CMD ["node", "dist/index.js"]
\`\`\`

## Layer Caching

Optimize build times:

\`\`\`dockerfile
# Copy package files first
COPY package*.json ./
RUN npm ci

# Then copy source code
COPY . .
RUN npm run build
\`\`\`

## Security

Run as non-root user:

\`\`\`dockerfile
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001
USER nextjs
\`\`\``,
        tags: ['Docker', 'DevOps', 'Containers', 'Production'],
        category: 'DevOps',
        author: {
            name: 'Michael Zhang',
            avatar: '/avatars/michael.jpg',
            role: 'DevOps Engineer',
        },
        publishedAt: '2024-01-10T10:00:00Z',
        updatedAt: '2024-01-10T10:00:00Z',
        readTime: 9,
    },
];

export function getArticleBySlug(slug: string): Article | undefined {
    return articles.find((article) => article.slug === slug);
}

export function getFeaturedArticles(): Article[] {
    return articles.filter((article) => article.featured);
}

export function getRecentArticles(limit: number = 5): Article[] {
    return [...articles]
        .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
        .slice(0, limit);
}
