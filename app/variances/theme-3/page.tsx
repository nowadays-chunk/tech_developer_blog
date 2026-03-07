"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Terminal as TerminalIcon, Shield, Cpu, RefreshCw, X, Minus, Square } from "lucide-react";

export default function TerminalTheme() {
    const [bootSequence, setBootSequence] = useState<string[]>([]);

    useEffect(() => {
        const lines = [
            "Initializing blog system...",
            "Loading kernel modules...",
            "Connecting to documentation server...",
            "Fetching latest articles...",
            "Ready."
        ];

        let i = 0;
        const interval = setInterval(() => {
            if (i < lines.length) {
                setBootSequence(prev => [...prev, lines[i]]);
                i++;
            } else {
                clearInterval(interval);
            }
        }, 400);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-[#00ff41] font-mono selection:bg-[#00ff41] selection:text-[#0a0a0a] p-4 md:p-8">
            {/* Terminal Window */}
            <div className="max-w-5xl mx-auto border border-[#00ff41]/30 rounded-lg overflow-hidden flex flex-col h-[calc(100vh-64px)] shadow-[0_0_30px_rgba(0,255,65,0.1)]">
                {/* Title Bar */}
                <div className="bg-[#1a1a1a] border-b border-[#00ff41]/30 p-3 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                        </div>
                        <div className="flex items-center gap-2 text-xs opacity-70">
                            <TerminalIcon size={14} />
                            <span>root@dev-blog: ~/variances/terminal</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 opacity-50">
                        <Minus size={14} />
                        <Square size={12} />
                        <X size={14} />
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
                    <div className="space-y-1">
                        {bootSequence.map((line, i) => (
                            <div key={i} className="flex gap-2">
                                <span className="opacity-50">[{i + 1}]</span>
                                <span>{line}</span>
                            </div>
                        ))}
                    </div>

                    {bootSequence.length >= 5 && (
                        <>
                            <nav className="flex items-center gap-2 text-sm">
                                <Link href="/" className="hover:underline flex items-center gap-1 opacity-70">
                                    <ArrowLeft size={14} /> BACK
                                </Link>
                                <span className="opacity-30">|</span>
                                <span className="opacity-100 uppercase tracking-widest font-bold">Terminal Theme</span>
                            </nav>

                            <header className="space-y-4 border-l-2 border-[#00ff41] pl-6">
                                <h1 className="text-3xl md:text-5xl font-black uppercase leading-none">
                                    Cyber-Physical Systems & The Rust Language
                                </h1>
                                <div className="flex items-center gap-6 text-sm opacity-70">
                                    <span className="flex items-center gap-2"><Cpu size={16} /> ARCH: X64</span>
                                    <span className="flex items-center gap-2"><Shield size={16} /> SECURE: YES</span>
                                    <span className="flex items-center gap-2"><RefreshCw size={16} /> UPTIME: 99.9%</span>
                                </div>
                            </header>

                            <article className="space-y-6 max-w-3xl border border-[#00ff41]/10 p-6 bg-[#00ff41]/5 rounded">
                                <p className="leading-relaxed">
                                    The intersection of hardware and software is where the most critical optimizations happen. Rust provides the safety of high-level languages with the control of low-level ones.
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                                    <div className="border border-[#00ff41]/20 p-4 hover:bg-[#00ff41]/10 transition-colors">
                                        <h4 className="font-bold mb-2">/MEMORY_MANAGEMENT</h4>
                                        <p className="text-sm opacity-70">Zero-cost abstractions and ownership system ensures memory safety without a garbage collector.</p>
                                    </div>
                                    <div className="border border-[#00ff41]/20 p-4 hover:bg-[#00ff41]/10 transition-colors">
                                        <h4 className="font-bold mb-2">/CONCURRENCY</h4>
                                        <p className="text-sm opacity-70">Fearless concurrency through the type system prevents data races at compile time.</p>
                                    </div>
                                </div>

                                <div className="pt-4">
                                    <span className="bg-[#00ff41] text-[#0a0a0a] px-2 py-0.5 font-bold animate-pulse mr-2">PROMPT</span>
                                    <span>Executing main.rs...</span>
                                </div>

                                <pre className="bg-black/50 p-4 rounded border border-[#00ff41]/10 overflow-x-auto">
                                    {`fn main() {
    let blog = Blog::new("Tech & Developer");
    blog.publish("Utility-First Design", theme::TERMINAL);
    println!("System ready: {}", blog.status());
}`}
                                </pre>
                            </article>

                            <section className="space-y-4">
                                <h3 className="text-xl font-bold uppercase underline decoration-2 underline-offset-8">Output Logs</h3>
                                <div className="space-y-2 opacity-60 text-xs">
                                    <div className="flex gap-4">
                                        <span className="text-[#ff0041]">[ERROR]</span>
                                        <span>Null pointer exception in legacy components... Fixed.</span>
                                    </div>
                                    <div className="flex gap-4">
                                        <span className="text-[#ffcc00]">[WARN]</span>
                                        <span>Atomic Design Pattern detected in molecules directory.</span>
                                    </div>
                                    <div className="flex gap-4">
                                        <span className="text-[#00ff41]">[INFO]</span>
                                        <span>Developer Experience (DX) score: 100/100.</span>
                                    </div>
                                </div>
                            </section>
                        </>
                    )}
                </div>

                {/* Status Bar */}
                <div className="bg-[#1a1a1a] border-t border-[#00ff41]/30 px-4 py-1 flex items-center justify-between text-[10px] opacity-60">
                    <div className="flex items-center gap-4">
                        <span>Ln 42, Col 1</span>
                        <span>UTF-8</span>
                        <span>Typescript</span>
                    </div>
                    <div className="flex items-center gap-4 uppercase font-bold text-[#00ff41]">
                        <span>Branch: main*</span>
                        <span>100% Sync</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
