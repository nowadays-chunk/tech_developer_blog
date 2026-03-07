"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Clock, Zap, MessageSquare, GitCommit, GitPullRequest, GitMerge, ChevronDown, Share2, Tag, Calendar, Milestone } from "lucide-react";

export default function ChronosTheme() {
    const timelineEvents = [
        {
            version: "v4.2.0",
            type: "Major Release",
            date: "Feb 13, 2026",
            title: "The Atomic Revolution",
            description: "Introducing a full rewrite of the core engine focusing on Atomic Design principles and sub-millisecond rendering targets.",
            tags: ["Performance", "Core", "Breaking"],
            icon: <Milestone size={20} className="text-blue-600" />
        },
        {
            version: "v4.1.8",
            type: "Patch",
            date: "Feb 10, 2026",
            title: "Hydration Optimization",
            description: "Fixed a critical bottleneck in the hydration loop for large-scale data tables. Reduced memory overhead by 40%.",
            tags: ["Optimization", "Bugfix"],
            icon: <GitMerge size={20} className="text-emerald-600" />
        },
        {
            version: "v4.1.5",
            type: "Feature Update",
            date: "Feb 05, 2026",
            title: "New Utility-First Primitives",
            description: "Added 12 new primitives for handling complex glassmorphism effects across all browser engines.",
            tags: ["Feature", "UI"],
            icon: <Zap size={20} className="text-amber-600" />
        },
        {
            version: "v4.0.0",
            type: "LTS Release",
            date: "Jan 15, 2026",
            title: "The Next Era: v4",
            description: "Initial release of the v4 architecture. Simplified the mental model for developer ergonomics.",
            tags: ["LTS", "Release"],
            icon: <GitCommit size={20} className="text-purple-600" />
        }
    ];

    return (
        <div className="min-h-screen bg-[#fafafa] text-[#111] font-sans selection:bg-black selection:text-white">
            {/* Small Top Bar */}
            <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-md h-16 flex items-center justify-between px-6 md:px-12 sticky top-0 z-50">
                <div className="flex items-center gap-6">
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 flex items-center justify-center border-2 border-black rotate-45 group-hover:rotate-0 transition-transform bg-white">
                            <Clock size={16} className="-rotate-45 group-hover:rotate-0 transition-transform" />
                        </div>
                        <span className="font-black text-xl tracking-tighter uppercase italic">CHRONOS</span>
                    </Link>
                    <div className="hidden sm:flex gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                        <a href="#" className="text-black">Timeline</a>
                        <a href="#" className="hover:text-black transition-colors">Roadmap</a>
                        <a href="#" className="hover:text-black transition-colors">RSS Feed</a>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <button className="hidden md:flex items-center gap-2 px-4 py-1.5 border border-gray-100 rounded-full text-xs font-bold hover:bg-gray-50 transition-colors">
                        <Calendar size={14} /> Subscribe
                    </button>
                    <button className="bg-black text-white px-5 py-2 rounded-full text-xs font-bold hover:scale-105 transition-transform">
                        Join the Beta
                    </button>
                </div>
            </nav>

            <main className="max-w-4xl mx-auto px-6 py-16 md:py-24">
                <header className="mb-20 space-y-6">
                    <Link href="/" className="inline-flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-black transition-colors uppercase tracking-widest">
                        <ArrowLeft size={16} /> Back to Blog Hub
                    </Link>
                    <h1 className="text-5xl md:text-7xl font-black italic uppercase italic tracking-tighter leading-none">
                        Engine <br /> <span className="text-gray-300">Changelog</span>
                    </h1>
                    <p className="text-xl text-gray-400 font-medium max-w-xl">
                        A temporal record of every shift, patch, and evolution in our engine architecture. Scannability meets history.
                    </p>
                </header>

                {/* Timeline Container */}
                <div className="relative border-l-2 border-gray-100 ml-4 md:ml-8 pl-8 md:pl-16 space-y-20 pb-20">
                    {timelineEvents.map((event, i) => (
                        <div key={i} className="relative group">
                            {/* Timeline Dot */}
                            <div className="absolute -left-[calc(2rem-1px)] md:-left-[calc(4rem+1px)] top-2 w-8 h-8 rounded-full bg-white border-2 border-gray-100 flex items-center justify-center z-10 group-hover:border-black transition-colors shadow-sm">
                                {event.icon}
                            </div>

                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                                <div className="flex flex-wrap items-center gap-3">
                                    <span className="text-2xl font-black italic uppercase tracking-tighter">{event.version}</span>
                                    <span className="px-3 py-1 bg-white border border-gray-100 rounded-full text-[10px] font-bold text-gray-400 uppercase tracking-widest">{event.type}</span>
                                </div>
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                    <Clock size={14} /> {event.date}
                                </span>
                            </div>

                            <div className="bg-white border border-gray-100 rounded-[2rem] p-8 md:p-10 shadow-sm hover:shadow-xl transition-all group-hover:-translate-y-1">
                                <h3 className="text-2xl md:text-3xl font-black mb-4 group-hover:text-blue-600 transition-colors tracking-tight">{event.title}</h3>
                                <p className="text-gray-500 text-lg leading-relaxed mb-8">
                                    {event.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-8">
                                    {event.tags.map(tag => (
                                        <span key={tag} className="flex items-center gap-1.5 px-4 py-1.5 bg-gray-50 rounded-full text-xs font-bold text-gray-500 hover:bg-gray-100 cursor-pointer transition-colors">
                                            <Tag size={12} className="opacity-40" /> {tag}
                                        </span>
                                    ))}
                                </div>

                                <hr className="border-gray-50 mb-8" />

                                <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                                    <div className="flex items-center gap-8 text-[10px] font-black uppercase tracking-widest text-gray-400">
                                        <button className="flex items-center gap-1.5 hover:text-black transition-colors"><MessageSquare size={14} /> 12 Comments</button>
                                        <button className="flex items-center gap-1.5 hover:text-black transition-colors"><Share2 size={14} /> Share</button>
                                    </div>
                                    <button className="text-xs font-bold flex items-center gap-2 hover:gap-3 transition-all">
                                        Read Full Breakdown <ChevronDown size={16} />
                                    </button>
                                </div>
                            </div>

                            {/* Progress bar line connecting events */}
                            {i !== timelineEvents.length - 1 && (
                                <div className="absolute -left-[calc(2rem-1px)] md:-left-[calc(4rem+1px)] top-10 w-[2px] h-[calc(100%+80px)] bg-linear-to-b from-gray-100 via-gray-100 to-transparent pointer-events-none"></div>
                            )}
                        </div>
                    ))}

                    {/* Load More Button */}
                    <div className="pt-10 flex justify-center md:justify-start">
                        <button className="group flex flex-col items-center gap-4 text-gray-300 hover:text-black transition-colors">
                            <span className="text-[10px] font-black uppercase tracking-[0.5em]">View Older Updates</span>
                            <div className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center animate-bounce group-hover:border-black transition-colors">
                                <ChevronDown size={20} />
                            </div>
                        </button>
                    </div>
                </div>
            </main>

            <footer className="bg-white border-t border-gray-100 py-20 px-6">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
                    <div className="space-y-4 text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start gap-2">
                            <div className="w-6 h-6 flex items-center justify-center border-2 border-black rotate-45 bg-white">
                                <Clock size={12} className="-rotate-45" />
                            </div>
                            <span className="font-black text-lg tracking-tighter uppercase italic">CHRONOS</span>
                        </div>
                        <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Documenting the evolution since 2024</p>
                    </div>
                    <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest opacity-40">
                        <a href="#" className="hover:opacity-100 hover:text-black transition-all">GitHub</a>
                        <a href="#" className="hover:opacity-100 hover:text-black transition-all">Twitter</a>
                        <a href="#" className="hover:opacity-100 hover:text-black transition-all">Support</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
