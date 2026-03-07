"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, Zap, Shield, Cpu, ExternalLink, Play, Search, Info } from "lucide-react";

export default function GlassTheme() {
    return (
        <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-indigo-500/30 overflow-x-hidden">
            {/* Background Gradients */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 blur-[150px] rounded-full"></div>
                <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-blue-600/10 blur-[100px] rounded-full"></div>
            </div>

            {/* Navigation */}
            <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50">
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex items-center justify-between shadow-2xl">
                    <div className="flex items-center gap-8 px-4">
                        <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tighter">
                            <div className="w-8 h-8 bg-linear-to-tr from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
                                <Zap size={18} fill="white" />
                            </div>
                            <span>GLASSTECH</span>
                        </Link>
                        <div className="hidden md:flex gap-6 text-sm font-medium text-white/50">
                            <a href="#" className="text-white hover:text-white transition-colors">Features</a>
                            <a href="#" className="hover:text-white transition-colors">Pricing</a>
                            <a href="#" className="hover:text-white transition-colors">Documentation</a>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="hidden sm:flex items-center gap-2 px-4 py-2 hover:bg-white/5 rounded-xl text-sm font-semibold transition-all">
                            <Search size={16} /> Search
                        </button>
                        <button className="bg-white text-black px-6 py-2 rounded-xl text-sm font-bold hover:bg-indigo-50 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                            Get Access
                        </button>
                    </div>
                </div>
            </nav>

            <main className="pt-32 pb-20 px-6 max-w-6xl mx-auto flex flex-col items-center">
                <div className="mb-12 self-start">
                    <Link href="/" className="inline-flex items-center gap-2 text-white/40 hover:text-white text-sm transition-colors group">
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to projects
                    </Link>
                </div>

                {/* Hero Section */}
                <header className="text-center mb-20 relative">
                    <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-indigo-400 mb-6 backdrop-blur-md">
                        <Sparkles size={12} /> NEW: Glass Design System 2.0
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black mb-8 leading-[1.1] tracking-tight bg-linear-to-b from-white to-white/40 bg-clip-text text-transparent">
                        Beautiful UI. <br /> Built for Performance.
                    </h1>
                    <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed mb-10">
                        Experience the next level of developer ergonomics with a design system that feels alive. High scannability meets premium aesthetics.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 px-8 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-500/20 group">
                            Start Building <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="flex items-center gap-2 bg-white/5 border border-white/10 px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all backdrop-blur-md">
                            Watch Demo <Play size={18} fill="white" />
                        </button>
                    </div>
                </header>

                {/* Feature Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-20">
                    {[
                        { icon: <Zap className="text-amber-400" />, title: "Ultra Fast", desc: "Optimized for speed. Zero layout shift, instant interactions." },
                        { icon: <Shield className="text-indigo-400" />, title: "Secure Roots", desc: "Built-in security primitives for enterprise-grade apps." },
                        { icon: <Cpu className="text-purple-400" />, title: "Edge Ready", desc: "Deploy globally in seconds with edge computing." }
                    ].map((feature, i) => (
                        <div key={i} className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md hover:bg-white/10 transition-all group cursor-default">
                            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 border border-white/10 group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-white/50 text-sm leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Article Preview Card */}
                <div className="w-full bg-linear-to-br from-indigo-500/20 to-purple-500/20 border border-white/10 rounded-[2.5rem] p-1 shadow-2xl overflow-hidden group">
                    <div className="bg-[#0a0a0a]/90 backdrop-blur-2xl rounded-[2.2rem] p-8 md:p-12 h-full flex flex-col md:flex-row gap-12 items-center">
                        <div className="flex-1 space-y-6">
                            <div className="flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                <span className="text-xs font-bold text-white/40 uppercase tracking-widest">Featured Article</span>
                            </div>
                            <h2 className="text-3xl md:text-5xl font-bold leading-tight">Mastering Glassmorphism in Modern Web Design</h2>
                            <p className="text-white/60 text-lg">
                                Learn the secrets behind perfect depth, blur, and lighting to create interfaces that feel premium and tactile.
                            </p>
                            <div className="flex items-center gap-4 pt-4">
                                <div className="w-10 h-10 rounded-full bg-linear-to-tr from-gray-500 to-gray-200 border border-white/20"></div>
                                <div>
                                    <p className="font-bold">Alex Rivera</p>
                                    <p className="text-xs text-white/40">Design Engineer @ Glass</p>
                                </div>
                            </div>
                        </div>
                        <div className="w-full md:w-[40%] aspect-square bg-white/5 rounded-3xl border border-white/10 p-8 flex flex-col justify-center items-center relative overflow-hidden group">
                            <div className="absolute inset-0 bg-indigo-500/20 blur-[80px] group-hover:blur-[120px] transition-all"></div>
                            <div className="relative z-10 w-full aspect-video bg-white/10 rounded-2xl border border-white/20 backdrop-blur-2xl shadow-2xl flex items-center justify-center -rotate-6 group-hover:rotate-0 transition-transform duration-700">
                                <div className="w-1/2 h-1/2 bg-white/20 rounded-full blur-2xl"></div>
                            </div>
                            <div className="relative z-10 w-3/4 aspect-video bg-indigo-500/20 rounded-2xl border border-white/20 backdrop-blur-2xl shadow-2xl flex items-center justify-center mt-[-10%] ml-12 rotate-3 group-hover:rotate-0 transition-transform duration-700 delay-100">
                                <Info className="text-white/30" size={40} />
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="py-20 px-6 border-t border-white/5 bg-white/[0.02]">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
                    <div className="flex flex-col items-center md:items-start gap-4">
                        <div className="flex items-center gap-2 font-black text-2xl tracking-tighter">
                            <div className="w-8 h-8 bg-linear-to-tr from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
                                <Zap size={18} fill="white" />
                            </div>
                            <span>GLASSTECH</span>
                        </div>
                        <p className="text-white/40 text-sm">Elevating developer experience through design.</p>
                    </div>
                    <div className="flex gap-12 text-sm font-medium text-white/50">
                        <a href="#" className="hover:text-white transition-colors">GitHub</a>
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                        <a href="#" className="hover:text-white transition-colors">Discord</a>
                    </div>
                </div>
                <div className="text-center mt-20 text-[10px] text-white/20 uppercase tracking-[0.2em]">
                    © 2026 Glass Technologies Inc. • Engineered for Excellence
                </div>
            </footer>
        </div>
    );
}
