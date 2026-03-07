"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Grid, Filter, MoreHorizontal, MessageCircle, Heart, Share, Tag } from "lucide-react";

export default function MasonTheme() {
    const articles = [
        { title: "Optimizing Tailwind CSS for Performance", tag: "CSS", color: "bg-blue-500", height: "h-64" },
        { title: "The Rise of Edge Computing", tag: "Infrastructure", color: "bg-purple-500", height: "h-80" },
        { title: "Understanding React Server Components", tag: "React", color: "bg-indigo-500", height: "h-72" },
        { title: "Building a Design System with Atomic Design", tag: "Design", color: "bg-pink-500", height: "h-96" },
        { title: "Security Best Practices for Node.js", tag: "Security", color: "bg-red-500", height: "h-60" },
        { title: "Future of AI in Web Development", tag: "AI", color: "bg-amber-500", height: "h-84" },
        { title: "Modern State Management in 2026", tag: "Frontend", color: "bg-emerald-500", height: "h-72" },
        { title: "Distributed Database Strategies", tag: "Backend", color: "bg-cyan-500", height: "h-64" },
    ];

    return (
        <div className="min-h-screen bg-[#f8f9fa] text-[#212529] font-sans selection:bg-[#212529] selection:text-white">
            {/* Navigation */}
            <nav className="bg-white border-b border-gray-200 py-4 px-6 md:px-10 flex items-center justify-between sticky top-0 z-50">
                <div className="flex items-center gap-6">
                    <Link href="/" className="flex items-center gap-2 font-black text-2xl tracking-tight text-[#212529]">
                        <div className="w-10 h-10 bg-[#212529] rounded-xl flex items-center justify-center -rotate-3 hover:rotate-0 transition-transform cursor-pointer">
                            <Grid size={22} className="text-white" />
                        </div>
                        <span>MASON</span>
                    </Link>
                    <div className="hidden lg:flex items-center gap-6 text-sm font-bold text-gray-400">
                        <a href="#" className="text-[#212529]">EXPLORE</a>
                        <a href="#" className="hover:text-[#212529] transition-colors">TOPICS</a>
                        <a href="#" className="hover:text-[#212529] transition-colors">EXPERTS</a>
                        <a href="#" className="hover:text-[#212529] transition-colors">STREAMS</a>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-full text-sm font-bold hover:bg-gray-50 transition-colors">
                        <Filter size={16} /> FILTERS
                    </button>
                    <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white shadow-sm overflow-hidden flex items-center justify-center">
                        <MoreHorizontal size={20} className="text-gray-400" />
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-6 py-10">
                <header className="mb-10">
                    <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-[#212529] transition-colors mb-6 uppercase tracking-widest">
                        <ArrowLeft size={16} /> Back to dashboard
                    </Link>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4">Discovery Stream</h1>
                    <p className="text-lg text-gray-500 max-w-2xl font-medium">
                        A high-density layout for visual scannability. Discover the latest in tech, dev, and DX across our curated network.
                    </p>
                </header>

                {/* Masonry Grid Simulation with Flex Columns */}
                <div className="flex flex-col md:flex-row gap-6">
                    {/* Column 1 */}
                    <div className="flex-1 space-y-6">
                        {articles.slice(0, 3).map((article, i) => (
                            <ArticleCard key={i} article={article} />
                        ))}
                    </div>
                    {/* Column 2 */}
                    <div className="flex-1 space-y-6 md:mt-12">
                        {articles.slice(3, 6).map((article, i) => (
                            <ArticleCard key={i} article={article} />
                        ))}
                    </div>
                    {/* Column 3 */}
                    <div className="flex-1 space-y-6 hidden lg:block">
                        {articles.slice(6, 8).map((article, i) => (
                            <ArticleCard key={i} article={article} />
                        ))}
                        <div className="bg-[#212529] text-white rounded-[2rem] p-8 flex flex-col justify-between h-80 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 opacity-10 transform scale-150 rotate-12 group-hover:rotate-0 transition-transform duration-700">
                                <Grid size={120} />
                            </div>
                            <h3 className="text-2xl font-black leading-tight relative z-10">Want to contribute to the stream?</h3>
                            <button className="mt-auto bg-white text-[#212529] px-6 py-3 rounded-full font-bold self-start hover:scale-105 transition-transform relative z-10">
                                Apply Now
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

function ArticleCard({ article }: { article: any }) {
    return (
        <div className={`w-full ${article.height} bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer flex flex-col group`}>
            <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 ${article.color} text-white text-[10px] font-bold rounded-full uppercase tracking-widest`}>
                    {article.tag}
                </span>
                <button className="text-gray-300 hover:text-[#212529] transition-colors"><MoreHorizontal size={18} /></button>
            </div>
            <h3 className="text-xl font-bold leading-snug group-hover:underline decoration-2 underline-offset-4">{article.title}</h3>
            <div className="mt-auto flex items-center justify-between">
                <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white"></div>
                    <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white"></div>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                    <button className="flex items-center gap-1 hover:text-red-500 transition-colors">
                        <Heart size={16} /> <span className="text-xs font-bold">12</span>
                    </button>
                    <button className="flex items-center gap-1 hover:text-blue-500 transition-colors">
                        <MessageCircle size={16} /> <span className="text-xs font-bold">4</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
