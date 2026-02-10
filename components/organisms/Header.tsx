import Link from 'next/link';
import { Code2, Github } from 'lucide-react';

export default function Header() {
    const navigation = [
        { name: 'Articles', href: '/' },
        { name: 'Changelog', href: '/changelog' },
        { name: 'Tags', href: '/tags' },
    ];

    return (
        <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-900/80 backdrop-blur-xl">
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Code2 className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-xl font-bold text-zinc-100 group-hover:text-blue-400 transition-colors">
                            DevBlog
                        </span>
                    </Link>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center gap-6">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-zinc-400 hover:text-zinc-100 transition-colors"
                            aria-label="GitHub"
                        >
                            <Github className="h-5 w-5" />
                            <span className="hidden sm:inline text-sm font-medium">GitHub</span>
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
}
