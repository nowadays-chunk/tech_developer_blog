"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Clock, Book, Minus, Plus } from "lucide-react";

export default function PureTheme() {
    return (
        <div className="min-h-screen bg-white text-[#111] font-serif selection:bg-[#eee] selection:text-black">
            {/* Small Header */}
            <header className="max-w-2xl mx-auto pt-16 px-6 sm:px-0 flex items-center justify-between font-sans opacity-40 hover:opacity-100 transition-opacity">
                <Link href="/" className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest">
                    <ArrowLeft size={10} /> BACK
                </Link>
                <div className="flex items-center gap-6 text-[10px] uppercase font-bold tracking-widest">
                    <span>Index</span>
                    <span>About</span>
                    <span>RSS</span>
                </div>
            </header>

            <main className="max-w-2xl mx-auto px-6 sm:px-0 pt-24 pb-32">
                <header className="mb-20 space-y-8">
                    <div className="flex items-center gap-3 text-[10px] font-sans font-black uppercase tracking-[0.3em] text-[#888]">
                        <span className="text-black">Published</span>
                        <Minus size={12} />
                        <span>February 13, 2026</span>
                    </div>
                    <h1 className="text-4xl sm:text-6xl font-normal leading-tight tracking-tight">
                        The reduction of complexity is the highest form of engineering.
                    </h1>
                    <div className="flex items-center gap-4 text-xs font-sans italic opacity-60">
                        <span className="flex items-center gap-1"><Clock size={14} /> 12 MIN READ</span>
                        <span className="flex items-center gap-1"><Book size={14} /> ESSAY</span>
                    </div>
                </header>

                <article className="space-y-12">
                    <div className="prose prose-lg prose-stone max-w-none text-[1.15rem] leading-[1.8] text-[#222]">
                        <p className="first-letter:text-7xl first-letter:font-bold first-letter:mr-3 first-letter:float-left first-letter:mt-3 first-letter:leading-none">
                            In the design of software, there is a recurring temptation to add. We add features, we add layers of abstraction, we add visual flourishes that promise a better user experience but often deliver only cognitive weight.
                        </p>
                        <p>
                            Developer Experience (DX) is frequently misunderstood as the count of tools available. In reality, DX is the absence of friction. It is the clarity with which a developer can see through their code to the problem it solves.
                        </p>
                        <p>
                            The Utility-First design approach, exemplified by systems like Tailwind, is at its core an exercise in reduction. It removes the need for naming, for jumping between files, for context switching. It allows the developer to stay in the flow.
                        </p>

                        <blockquote className="border-l-0 pl-0 py-8 my-12 text-2xl font-normal italic text-black leading-snug border-t border-b border-[#eee]">
                            "Complexity is a tax on the future. We should be ruthless in its collection."
                        </blockquote>

                        <h2 className="text-2xl font-normal mt-16 mb-6 text-black tracking-tight">
                            The Atomic Minimalism
                        </h2>
                        <p>
                            When we apply Atomic Design to truly minimal interfaces, we find that our atoms are not just UI components, but units of thought. A well-designed system doesn't just look clean—it thinks clean.
                        </p>
                        <p>
                            Consider the humble code block. In a pure environment, it requires no syntax highlighting to be legible. It requires only space, rhythm, and a monospaced font that respects the architecture of the characters.
                        </p>

                        <div className="my-12 py-8 border-t border-b border-[#eee] font-mono text-sm space-y-2 opacity-80">
                            <p className="text-[#888] font-sans text-xs mb-4 uppercase tracking-widest font-bold">Standard abstraction</p>
                            <div className="flex gap-4">
                                <span className="text-[#888]">01</span>
                                <span>function simplify(component) {'{'}</span>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-[#888]">02</span>
                                <span className="pl-4">return component.reduce((acc, curr) =&gt; acc + curr, 0);</span>
                            </div>
                            <div className="flex gap-4">
                                <span className="text-[#888]">03</span>
                                <span>{'}'}</span>
                            </div>
                        </div>

                        <p>
                            As we move forward into 2026, the trend in tech-design is moving away from the loud, the neon, and the animated. We are returning to the page. We are returning to the written word as the primary medium of developer communication.
                        </p>
                    </div>
                </article>

                <footer className="mt-32 pt-16 border-t border-[#eee]">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8">
                        <div className="space-y-4">
                            <h4 className="text-[10px] font-sans font-black uppercase tracking-[0.3em] text-black">Newsletter</h4>
                            <div className="flex items-center gap-2 border-b border-black pb-2 group">
                                <input type="text" placeholder="Email address" className="bg-transparent outline-none text-sm w-48 font-serif italic" />
                                <button className="text-[10px] font-sans font-black uppercase tracking-widest opacity-40 group-hover:opacity-100 transition-opacity">JOIN</button>
                            </div>
                        </div>
                        <div className="flex items-center gap-10 font-sans text-[10px] font-black uppercase tracking-widest opacity-40">
                            <a href="#" className="hover:opacity-100 transition-opacity">Twitter</a>
                            <a href="#" className="hover:opacity-100 transition-opacity">GitHub</a>
                            <a href="#" className="hover:opacity-100 transition-opacity">Contact</a>
                        </div>
                    </div>
                    <div className="mt-20 flex justify-between items-center opacity-20 font-sans text-[8px] uppercase tracking-[0.4em]">
                        <span>Pure Theme v1.0.0</span>
                        <span>© 2026 ANTIGRAVITY STUDIOS</span>
                    </div>
                </footer>
            </main>

            {/* Floating Controls (Subtle) */}
            <div className="fixed bottom-8 right-8 flex flex-col gap-2 font-sans opacity-20 hover:opacity-100 transition-opacity">
                <button className="w-8 h-8 rounded-full border border-black flex items-center justify-center hover:bg-black hover:text-white transition-all"><Plus size={14} /></button>
                <button className="w-8 h-8 rounded-full border border-black flex items-center justify-center hover:bg-black hover:text-white transition-all"><Minus size={14} /></button>
            </div>
        </div>
    );
}
