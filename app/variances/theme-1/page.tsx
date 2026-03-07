"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Terminal, Layout, Cpu, Globe, Rocket, Shield, Zap, Search, Bell, User } from "lucide-react";

export default function VercelTheme() {
    return (
        <div className="min-h-screen bg-white text-black selection:bg-black selection:text-white font-sans">
            {/* Navigation */}
            <nav className="border-b border-gray-100 py-3 px-6 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-50">
                <div className="flex items-center gap-8">
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
                        <Zap className="fill-black" />
                        <span>DEV.BLOG</span>
                    </Link>
                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-500">
                        <a href="#" className="text-black">Overview</a>
                        <a href="#" className="hover:text-black transition-colors">Integrations</a>
                        <a href="#" className="hover:text-black transition-colors">Activity</a>
                        <a href="#" className="hover:text-black transition-colors">Domains</a>
                        <a href="#" className="hover:text-black transition-colors">Usage</a>
                        <a href="#" className="hover:text-black transition-colors">Settings</a>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <button className="p-1.5 rounded-full hover:bg-gray-100 transition-colors">
                        <Search size={20} />
                    </button>
                    <button className="p-1.5 rounded-full hover:bg-gray-100 transition-colors">
                        <Bell size={20} />
                    </button>
                    <div className="w-8 h-8 rounded-full bg-linear-to-tr from-gray-200 to-gray-300 border border-gray-100"></div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-6 py-12">
                <header className="mb-12">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                        <Link href="/" className="hover:text-black transition-colors flex items-center gap-1">
                            <ArrowLeft size={14} /> Back to discovery
                        </Link>
                        <span>/</span>
                        <span className="text-black font-medium">Vercel Theme</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
                        Next.js 15: The Future of React.
                    </h1>
                    <p className="text-xl text-gray-500 max-w-2xl leading-relaxed">
                        Everything you need to know about the latest release, from Server Components to enhanced caching strategies and improved developer experience.
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="md:col-span-2">
                        <div className="aspect-video w-full bg-gray-50 border border-gray-100 rounded-xl mb-8 flex items-center justify-center p-12 overflow-hidden group">
                            <div className="relative w-full h-full flex flex-col items-center justify-center">
                                <div className="absolute inset-0 bg-linear-to-b from-transparent via-gray-50/50 to-white pointer-events-none z-10"></div>
                                <div className="scale-150 opacity-10 blur-2xl absolute inset-0 bg-black rounded-full animate-pulse"></div>
                                <Zap size={120} className="text-black group-hover:scale-110 transition-transform duration-500" />
                                <div className="mt-8 font-mono text-sm tracking-widest uppercase opacity-40">Deployment Success</div>
                            </div>
                        </div>

                        <article className="prose prose-lg max-w-none">
                            <p className="text-gray-700 leading-8 text-lg mb-6">
                                Developers today expect more than just a framework. They expect a comprehensive ecosystem that handles the complexities of build, deployment, and scaling without sacrificing productivity.
                            </p>
                            <h2 className="text-2xl font-bold mt-12 mb-4 border-b border-gray-100 pb-2">Atomic Design at Scale</h2>
                            <p className="text-gray-700 leading-8 text-lg mb-6">
                                When building large-scale applications, the organization of components becomes critical. Atomic design provides a clear hierarchy that helps teams scale their UI systems without losing consistency.
                            </p>
                            <div className="bg-gray-900 rounded-lg p-6 my-8 font-mono text-sm text-gray-300 relative group">
                                <div className="flex items-center gap-2 mb-4 text-gray-500">
                                    <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
                                    <span className="ml-2">app/layout.tsx</span>
                                </div>
                                <code>{`export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}`}</code>
                                <button className="absolute right-4 top-4 bg-gray-800 p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Layout size={16} />
                                </button>
                            </div>
                        </article>
                    </div>

                    {/* Sidebar */}
                    <aside>
                        <div className="sticky top-24 space-y-8">
                            <div className="p-6 border border-gray-100 rounded-xl">
                                <h3 className="font-bold mb-4">Article Information</h3>
                                <div className="space-y-4 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Published</span>
                                        <span className="font-medium text-black">Feb 13, 2026</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Read time</span>
                                        <span className="font-medium text-black">8 min</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Views</span>
                                        <span className="font-medium text-black">1.2k</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="font-bold px-1">Related Topics</h3>
                                <div className="flex flex-wrap gap-2">
                                    {['Next.js', 'React', 'TypeScript', 'Server Components', 'Tailwind CSS'].map(tag => (
                                        <span key={tag} className="px-3 py-1 bg-gray-50 border border-gray-100 rounded-full text-xs font-medium hover:bg-gray-100 cursor-pointer transition-colors">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="p-6 bg-black text-white rounded-xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-20 transform translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform">
                                    <Rocket size={60} />
                                </div>
                                <h3 className="text-lg font-bold mb-2 relative z-10">Deploy Now</h3>
                                <p className="text-gray-400 text-sm mb-6 relative z-10">Join 100k+ developers building on the edge.</p>
                                <button className="w-full py-2 bg-white text-black font-bold rounded-md hover:bg-gray-100 transition-colors relative z-10">
                                    Get Started
                                </button>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>

            <footer className="border-t border-gray-100 py-12 px-6 bg-gray-50">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div>
                        <h4 className="font-bold text-sm mb-4">Frameworks</h4>
                        <ul className="text-gray-500 text-sm space-y-2">
                            <li><a href="#" className="hover:text-black">Next.js</a></li>
                            <li><a href="#" className="hover:text-black">Remix</a></li>
                            <li><a href="#" className="hover:text-black">Astro</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-sm mb-4">Resources</h4>
                        <ul className="text-gray-500 text-sm space-y-2">
                            <li><a href="#" className="hover:text-black">Documentation</a></li>
                            <li><a href="#" className="hover:text-black">API Reference</a></li>
                            <li><a href="#" className="hover:text-black">Blog</a></li>
                        </ul>
                    </div>
                    <div className="col-span-2 flex flex-col items-end justify-between">
                        <div className="flex items-center gap-2 font-bold text-xl">
                            <Zap className="fill-black" />
                            <span>DEV.BLOG</span>
                        </div>
                        <p className="text-gray-400 text-xs mt-4">© 2026 Vercel Inc.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
