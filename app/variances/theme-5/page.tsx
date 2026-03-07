"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, ChevronRight, Hash, Bookmark, Share2, MessageSquare, List, Info, AlertCircle } from "lucide-react";

export default function DocuMintTheme() {
    return (
        <div className="min-h-screen bg-[#fcfcfc] text-[#1a1a1a] font-serif selection:bg-[#dfede3] selection:text-[#1e3a24]">
            {/* Header */}
            <header className="border-b border-[#eee] py-4 px-6 md:px-12 flex items-center justify-between sticky top-0 bg-[#fcfcfc]/90 backdrop-blur-sm z-50">
                <div className="flex items-center gap-10 font-sans">
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl text-[#1e3a24]">
                        <div className="w-8 h-8 bg-[#dfede3] rounded-sm flex items-center justify-center">
                            <BookOpen size={18} className="text-[#1e3a24]" />
                        </div>
                        <span>DocuMint</span>
                    </Link>
                    <nav className="hidden md:flex gap-8 text-sm font-medium opacity-60">
                        <a href="#" className="hover:opacity-100 transition-opacity">Guides</a>
                        <a href="#" className="hover:opacity-100 transition-opacity">Architecture</a>
                        <a href="#" className="hover:opacity-100 transition-opacity">Advanced</a>
                        <a href="#" className="hover:opacity-100 transition-opacity">Community</a>
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    <button className="hidden lg:block bg-[#1e3a24] text-white px-5 py-2 rounded-sm text-sm font-sans font-medium hover:bg-[#2b5233] transition-colors">
                        Read Documentation
                    </button>
                    <button className="md:hidden">
                        <List size={24} />
                    </button>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-12 py-12">
                {/* Navigation Sidebar */}
                <aside className="hidden md:block w-64 flex-shrink-0 font-sans">
                    <div className="sticky top-24 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1e3a24]/40">Getting Started</h3>
                            <ul className="space-y-3 text-sm font-medium">
                                <li className="text-[#1e3a24] flex items-center gap-2"><ChevronRight size={14} /> Introduction</li>
                                <li className="opacity-40 hover:opacity-100 transition-opacity cursor-pointer">Quick Start</li>
                                <li className="opacity-40 hover:opacity-100 transition-opacity cursor-pointer">Installation</li>
                            </ul>
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1e3a24]/40">Core Concepts</h3>
                            <ul className="space-y-3 text-sm font-medium">
                                <li className="opacity-40 hover:opacity-100 transition-opacity cursor-pointer">Atomic Structure</li>
                                <li className="opacity-40 hover:opacity-100 transition-opacity cursor-pointer">State Synchronization</li>
                                <li className="opacity-40 hover:opacity-100 transition-opacity cursor-pointer">Utility First Workflow</li>
                                <li className="opacity-40 hover:opacity-100 transition-opacity cursor-pointer">Global State</li>
                            </ul>
                        </div>
                    </div>
                </aside>

                {/* Content */}
                <main className="flex-1 max-w-3xl">
                    <nav className="flex items-center gap-2 text-sm mb-8 font-sans opacity-40">
                        <Link href="/" className="hover:opacity-100 transition-opacity flex items-center gap-1">
                            <ArrowLeft size={14} /> Back
                        </Link>
                        <span>/</span>
                        <span>Documentation</span>
                        <span>/</span>
                        <span className="opacity-100 font-bold">Introduction</span>
                    </nav>

                    <article className="space-y-10">
                        <header className="space-y-6">
                            <div className="inline-block px-3 py-1 bg-[#dfede3] text-[#1e3a24] text-[10px] uppercase font-bold tracking-widest rounded-sm font-sans">
                                Updated v1.4
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-[#111]">
                                Understanding the Mental Model of Scannable UI
                            </h1>
                            <div className="flex items-center gap-4 font-sans text-sm opacity-60">
                                <div className="w-10 h-10 rounded-full bg-[#eee]"></div>
                                <div>
                                    <p className="font-bold text-[#111]">Dr. Elena Vance</p>
                                    <p>Cognitive Scientist @ TechCorp</p>
                                </div>
                                <div className="h-4 w-px bg-[#eee] mx-2"></div>
                                <span>Feb 12, 2026</span>
                            </div>
                        </header>

                        <div className="prose prose-stone max-w-none text-lg leading-relaxed text-[#333]">
                            <p>
                                Scanability is not just about making things look clean; it's about respecting the reader's cognitive load. In a world where information is abundant, the ability to quickly extract meaning is the ultimate developer ergonomics.
                            </p>

                            <div className="my-10 bg-[#f4f7f5] border-l-4 border-[#1e3a24] p-8 rounded-r-lg font-sans italic relative overflow-hidden">
                                <AlertCircle className="absolute -top-4 -right-4 text-[#dfede3]" size={100} />
                                <div className="relative z-10">
                                    <p className="text-[#1e3a24] mb-4 font-bold flex items-center gap-2"><Info size={16} /> Key Concept</p>
                                    "Density is the enemy of clarity. Scannability is the bridge between documentation and implementation."
                                </div>
                            </div>

                            <h2 className="text-2xl font-bold font-sans text-[#111] mt-12 mb-6 flex items-center gap-3">
                                <Hash className="text-[#1e3a24]/30" size={24} /> The Hierarchy of Visual Weight
                            </h2>
                            <p>
                                When a developer lands on a page, their eyes follow a predictable pattern. By utilizing a Utility-First design approach, we can guide that gaze to the most critical snippets of information.
                            </p>
                            <ul className="space-y-4 font-sans text-base list-disc pl-6 py-4">
                                <li><strong>Color Contrast:</strong> Using high contrast for primary actions.</li>
                                <li><strong>Typography:</strong> Monospaced fonts for code identifiers within text.</li>
                                <li><strong>White Space:</strong> Deliberate gaps to separate complex logical blocks.</li>
                            </ul>
                        </div>
                    </article>

                    <footer className="mt-20 pt-12 border-t border-[#eee] flex justify-between items-center font-sans">
                        <div className="flex items-center gap-6">
                            <button className="flex items-center gap-2 text-sm opacity-60 hover:opacity-100 transition-opacity">
                                <Bookmark size={18} /> Save for later
                            </button>
                            <button className="flex items-center gap-2 text-sm opacity-60 hover:opacity-100 transition-opacity">
                                <Share2 size={18} /> Share
                            </button>
                        </div>
                        <button className="flex items-center gap-2 text-sm font-bold text-[#1e3a24]">
                            Next Article <ChevronRight size={18} />
                        </button>
                    </footer>
                </main>

                {/* On this page Sidebar */}
                <aside className="hidden xl:block w-48 font-sans">
                    <div className="sticky top-24 space-y-6">
                        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-40">On this page</h3>
                        <ul className="text-xs space-y-4 opacity-60 leading-relaxed font-medium">
                            <li className="hover:text-[#1e3a24] hover:opacity-100 cursor-pointer">Introduction</li>
                            <li className="hover:text-[#1e3a24] hover:opacity-100 cursor-pointer">The Cognitive Load</li>
                            <li className="hover:text-[#1e3a24] hover:opacity-100 cursor-pointer">Hierarchy of Weight</li>
                            <li className="hover:text-[#1e3a24] hover:opacity-100 cursor-pointer">Final Thoughts</li>
                        </ul>
                        <div className="pt-8 space-y-4 border-t border-[#eee]">
                            <div className="bg-[#dfede3] p-4 rounded-sm">
                                <p className="text-[10px] font-bold text-[#1e3a24] mb-2 uppercase tracking-widest">Feedback</p>
                                <p className="text-xs text-[#1e3a24] mb-3">Was this article helpful to you?</p>
                                <div className="flex gap-2">
                                    <button className="flex-1 bg-white border border-[#1e3a24]/10 text-[10px] font-bold py-1.5 rounded-sm hover:shadow-sm">YES</button>
                                    <button className="flex-1 bg-white border border-[#1e3a24]/10 text-[10px] font-bold py-1.5 rounded-sm hover:shadow-sm">NO</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}
