"use client";

import React from "react";
import Link from "next/link";
import {
    ArrowLeft,
    Github,
    Book,
    Code,
    GitBranch,
    Star,
    Eye,
    Circle,
    Menu,
    Search,
    Settings,
    Database,
    Terminal as TerminalIcon,
    Layers,
    FileText,
    ChevronRight
} from "lucide-react";

export default function GitStackTheme() {
    return (
        <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
            {/* Top Header */}
            <header className="bg-[#161b22] border-b border-[#30363d] h-16 flex items-center px-4 md:px-6 justify-between sticky top-0 z-50">
                <div className="flex items-center gap-4">
                    <Github className="text-white" size={32} />
                    <nav className="hidden lg:flex items-center gap-4 text-sm font-semibold">
                        <a href="#" className="text-white border-b-2 border-[#f78166] h-16 flex items-center px-2">Dashboard</a>
                        <a href="#" className="hover:text-[#8b949e] transition-colors h-16 flex items-center px-2">Pull requests</a>
                        <a href="#" className="hover:text-[#8b949e] transition-colors h-16 flex items-center px-2">Issues</a>
                        <a href="#" className="hover:text-[#8b949e] transition-colors h-16 flex items-center px-2">Codespaces</a>
                    </nav>
                </div>
                <div className="flex items-center gap-3">
                    <div className="bg-[#0d1117] border border-[#30363d] rounded-md px-3 py-1.5 flex items-center gap-2 w-64 grayscale focus-within:grayscale-0 transition-all">
                        <Search size={16} className="text-[#8b949e]" />
                        <input type="text" placeholder="Search or jump to..." className="bg-transparent text-sm outline-none w-full" />
                        <kbd className="text-[10px] bg-[#21262d] border border-[#30363d] px-1 rounded text-[#8b949e]">/</kbd>
                    </div>
                    <button className="p-2 hover:bg-[#21262d] rounded-md"><Settings size={20} /></button>
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500"></div>
                </div>
            </header>

            {/* Main Body */}
            <div className="flex">
                {/* Sidebar */}
                <aside className="hidden md:block w-72 border-r border-[#30363d] h-[calc(100vh-64px)] overflow-y-auto p-6 space-y-6 sticky top-16">
                    <div className="space-y-4">
                        <h3 className="text-xs font-semibold text-[#8b949e] uppercase tracking-wider px-2">Documentation</h3>
                        <div className="space-y-1">
                            {[
                                { icon: <Book size={16} />, label: "Getting Started" },
                                { icon: <Database size={16} />, label: "Data Structures" },
                                { icon: <Layers size={16} />, label: "API Reference" },
                                { icon: <TerminalIcon size={16} />, label: "CLI Interface" },
                                { icon: <FileText size={16} />, label: "Core Concepts" },
                            ].map((item, i) => (
                                <button key={i} className={`w-full flex items-center gap-3 px-2 py-1.5 rounded-md text-sm transition-colors ${i === 0 ? 'bg-[#1f6feb] text-white font-medium' : 'hover:bg-[#21262d] text-[#8b949e] hover:text-[#c9d1d9]'}`}>
                                    {item.icon}
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-[#30363d]">
                        <h3 className="text-xs font-semibold text-[#8b949e] uppercase tracking-wider px-2">Resources</h3>
                        <div className="space-y-1">
                            {['Community Discussions', 'Security Advisories', 'Releases', 'License'].map((item, i) => (
                                <button key={i} className="w-full flex items-center justify-between px-2 py-1.5 rounded-md text-sm hover:bg-[#21262d] text-[#8b949e] hover:text-[#c9d1d9] group transition-colors">
                                    <span>{item}</span>
                                    <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                </button>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Content */}
                <main className="flex-1 p-4 md:p-8 lg:p-12 max-w-5xl mx-auto">
                    <nav className="flex items-center gap-2 text-sm mb-6 text-[#8b949e]">
                        <Link href="/" className="hover:text-[#58a6ff] flex items-center gap-1">
                            <ArrowLeft size={14} /> Back
                        </Link>
                        <span className="opacity-50">/</span>
                        <span>variances</span>
                        <span className="opacity-50">/</span>
                        <span className="text-[#c9d1d9] font-semibold">gitstack-theme</span>
                    </nav>

                    <header className="mb-8 border-b border-[#30363d] pb-8">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-[#238636] p-1 rounded-sm"><Code size={20} className="text-white" /></div>
                            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">GitStack v4.2 Release Notes</h1>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-[#8b949e]">
                            <div className="flex items-center gap-1"><Star size={16} /> <span>12.4k stars</span></div>
                            <div className="flex items-center gap-1"><GitBranch size={16} /> <span>1.2k forks</span></div>
                            <div className="flex items-center gap-1 text-[#238636] font-medium"><Circle size={10} className="fill-current" /> <span>Active Development</span></div>
                            <div className="flex items-center gap-1"><Eye size={16} /> <span>342 watching</span></div>
                        </div>
                    </header>

                    <article className="space-y-6 leading-relaxed">
                        <section className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
                            <h2 className="text-xl font-bold text-white mb-4">New Atomic Design Primitives</h2>
                            <p>We are introducing a set of new primitives that follow the Atomic Design methodology. These components are built with performance and developer experience in mind.</p>
                            <div className="mt-6 flex flex-wrap gap-4">
                                <div className="bg-[#0d1117] border border-[#30363d] rounded-md p-4 flex-1 min-w-[200px]">
                                    <h4 className="font-semibold text-white mb-2 text-sm flex items-center gap-2"><Layers size={14} className="text-[#58a6ff]" /> Atoms</h4>
                                    <p className="text-xs">Individual UI elements like buttons, inputs, and badges.</p>
                                </div>
                                <div className="bg-[#0d1117] border border-[#30363d] rounded-md p-4 flex-1 min-w-[200px]">
                                    <h4 className="font-semibold text-white mb-2 text-sm flex items-center gap-2"><Layers size={14} className="text-[#3fb950]" /> Molecules</h4>
                                    <p className="text-xs">Groups of atoms functioning together as a unit.</p>
                                </div>
                            </div>
                        </section>

                        <section className="prose prose-invert max-w-none">
                            <h3 className="text-white border-b border-[#30363d] pb-2 mb-4">Code Snippet: Integration</h3>
                            <div className="bg-[#010409] rounded-md overflow-hidden border border-[#30363d]">
                                <div className="bg-[#161b22] px-4 py-2 border-b border-[#30363d] flex items-center justify-between">
                                    <span className="text-xs font-mono text-[#8b949e]">lib/gitstack-init.ts</span>
                                    <button className="text-xs hover:text-[#58a6ff]">Copy</button>
                                </div>
                                <pre className="p-4 text-sm font-mono overflow-x-auto text-[#79c0ff]">
                                    <code>{`import { createStack } from "@gitstack/core";

const stack = createStack({
  theme: "developer-dark",
  scannability: "high",
  precision: true
});

export default stack;`}</code>
                                </pre>
                            </div>
                        </section>

                        <section className="bg-[#161b22] border border-[#30363d] rounded-lg overflow-hidden">
                            <div className="p-4 border-b border-[#30363d] bg-[#0d1117] flex justify-between items-center">
                                <h3 className="font-semibold text-white text-sm">Changelog History</h3>
                                <span className="text-xs bg-[#21262d] px-2 py-0.5 rounded-full text-[#8b949e]">12 commits today</span>
                            </div>
                            <div className="divide-y divide-[#30363d]">
                                {[
                                    { commit: "f2a8c3e", desc: "Refactor: move atomic components to core", time: "2h ago" },
                                    { commit: "9d10112", desc: "Feat: add syntax highlighting for rust", time: "5h ago" },
                                    { commit: "a3b4c5d", desc: "Fix: sidebar jump on mobile scroll", time: "1d ago" },
                                ].map((c, i) => (
                                    <div key={i} className="p-3 flex items-center gap-4 hover:bg-[#21262d] transition-colors cursor-pointer group">
                                        <span className="font-mono text-xs text-[#58a6ff]">{c.commit}</span>
                                        <span className="text-sm truncate flex-1">{c.desc}</span>
                                        <span className="text-xs text-[#8b949e] whitespace-nowrap">{c.time}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </article>
                </main>
            </div>
        </div>
    );
}
