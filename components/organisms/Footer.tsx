import Link from 'next/link';
import { Code2, Twitter, Github, Linkedin } from 'lucide-react';

export default function Footer() {
    const links = {
        product: [
            { name: 'Articles', href: '/' },
            { name: 'Changelog', href: '/changelog' },
            { name: 'Tags', href: '/tags' },
        ],
        company: [
            { name: 'About', href: '/about' },
            { name: 'Contact', href: '/contact' },
        ],
        legal: [
            { name: 'Privacy', href: '/privacy' },
            { name: 'Terms', href: '/terms' },
        ],
    };

    const social = [
        { name: 'GitHub', icon: Github, href: 'https://github.com' },
        { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
        { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com' },
    ];

    return (
        <footer className="border-t border-zinc-800 bg-zinc-900/50 mt-20">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                                <Code2 className="h-5 w-5 text-white" />
                            </div>
                            <span className="text-xl font-bold text-zinc-100">DevBlog</span>
                        </Link>
                        <p className="text-sm text-zinc-500 mb-4">
                            Technical articles, tutorials, and insights for developers.
                        </p>
                        <div className="flex gap-3">
                            {social.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="h-9 w-9 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-zinc-100 hover:border-zinc-600 transition-all"
                                        aria-label={item.name}
                                    >
                                        <Icon className="h-4 w-4" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wide mb-4">
                            Product
                        </h3>
                        <ul className="space-y-2">
                            {links.product.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-zinc-500 hover:text-zinc-100 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wide mb-4">
                            Company
                        </h3>
                        <ul className="space-y-2">
                            {links.company.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-zinc-500 hover:text-zinc-100 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wide mb-4">
                            Legal
                        </h3>
                        <ul className="space-y-2">
                            {links.legal.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-zinc-500 hover:text-zinc-100 transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="pt-8 border-t border-zinc-800">
                    <p className="text-sm text-zinc-500 text-center">
                        © {new Date().getFullYear()} DevBlog. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
