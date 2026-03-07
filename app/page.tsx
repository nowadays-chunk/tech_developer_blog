"use client";

import React from "react";
import Link from "next/link";
import { Zap, Layout, Code, Terminal, Sparkles, BookOpen, Grid, Radiation, Eye, BarChart3, Clock, ArrowRight, Github } from "lucide-react";

export default function DiscoveryPage() {
  const themes = [
    {
      id: "theme-1",
      name: "Vercel",
      description: "Minimalist, high-contrast layout focused on speed and clean information hierarchy.",
      icon: <Zap size={24} className="text-black" />,
      color: "bg-white border-gray-100",
      tag: "Minimalist"
    },
    {
      id: "theme-2",
      name: "GitStack",
      description: "GitHub-inspired dense layout with sidebar navigation, perfect for technical docs.",
      icon: <Github size={24} className="text-white" />,
      color: "bg-[#0d1117] border-[#30363d]",
      tag: "dense"
    },
    {
      id: "theme-3",
      name: "Terminal",
      description: "Monospaced retro aesthetic simulating a command-line interface for hard-core devs.",
      icon: <Terminal size={24} className="text-[#00ff41]" />,
      color: "bg-[#0a0a0a] border-[#00ff41]/30",
      tag: "Retro"
    },
    {
      id: "theme-4",
      name: "Glass",
      description: "Modern Glassmorphism with soft gradients and premium SaaS-style visual depth.",
      icon: <Sparkles size={24} className="text-indigo-400" />,
      color: "bg-indigo-950/20 border-white/10",
      tag: "SaaS"
    },
    {
      id: "theme-5",
      name: "DocuMint",
      description: "Typography-focused documentation layout built for deep reading and clear structure.",
      icon: <BookOpen size={24} className="text-[#1e3a24]" />,
      color: "bg-[#fcfcfc] border-[#eee]",
      tag: "Docs"
    },
    {
      id: "theme-6",
      name: "Mason",
      description: "Masonry-grid discovery stream for a more visual and random exploratory experience.",
      icon: <Grid size={24} className="text-[#212529]" />,
      color: "bg-white border-gray-200",
      tag: "Grid"
    },
    {
      id: "theme-7",
      name: "Cyber",
      description: "Bold, experimental, and high-contrast neon theme for cutting-edge tech blogs.",
      icon: <Radiation size={24} className="text-[#ff0055]" />,
      color: "bg-[#050505] border-[#ff0055]/30",
      tag: "Neon"
    },
    {
      id: "theme-8",
      name: "Pure",
      description: "Extreme focus on content through absolute minimalism and serif typography.",
      icon: <Eye size={24} className="text-gray-400" />,
      color: "bg-white border-gray-100",
      tag: "Text"
    },
    {
      id: "theme-9",
      name: "Insight",
      description: "Dashboard-style layout with data metrics, tags, and article performance focus.",
      icon: <BarChart3 size={24} className="text-blue-600" />,
      color: "bg-[#f0f2f5] border-gray-200",
      tag: "Data"
    },
    {
      id: "theme-10",
      name: "Chronos",
      description: "Timeline-based changelog layout for documenting version history and progression.",
      icon: <Clock size={24} className="text-black" />,
      color: "bg-[#fafafa] border-gray-100",
      tag: "Timeline"
    }
  ];

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-50">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-50 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-gray-50 blur-[100px] rounded-full"></div>
      </div>

      <header className="relative pt-24 pb-16 px-6 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-100 border border-gray-200 text-xs font-bold text-gray-500 mb-8 animate-fade-in">
          <Layout size={14} /> NEW: 10 PREMIUM VARIANCES
        </div>
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">
          Tech & Dev <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-black via-gray-600 to-gray-400">
            Blog Showcase
          </span>
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed mb-12 font-medium">
          A collection of 10 unique, utility-first UI themes designed for developer ergonomics, scannability, and extreme visual performance.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button className="bg-black text-white px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-transform flex items-center gap-2 group">
            Explore All <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="bg-white border border-gray-200 px-8 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-colors flex items-center gap-2">
            <Code size={20} /> View Source
          </button>
        </div>
      </header>

      <main className="relative max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {themes.map((theme, i) => (
            <Link
              key={theme.id}
              href={`/variances/${theme.id}`}
              className={`group block p-1 rounded-[2.5rem] bg-linear-to-br from-transparent to-transparent hover:from-black/5 hover:to-black/10 transition-all duration-500`}
            >
              <div className={`h-full ${theme.color} border p-8 rounded-[2.2rem] shadow-sm group-hover:shadow-2xl transition-all duration-500 flex flex-col`}>
                <div className="flex items-center justify-between mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    {theme.icon}
                  </div>
                  <span className={`px-3 py-1 bg-gray-100 text-gray-500 text-[10px] font-bold rounded-full uppercase tracking-widest`}>
                    {theme.tag}
                  </span>
                </div>
                <h3 className={`text-2xl font-black mb-3 ${theme.id === 'theme-2' || theme.id === 'theme-3' || theme.id === 'theme-7' ? 'text-white' : 'text-black'}`}>
                  {theme.name}
                </h3>
                <p className={`text-sm leading-relaxed mb-8 flex-1 ${theme.id === 'theme-2' || theme.id === 'theme-3' || theme.id === 'theme-7' ? 'text-gray-400' : 'text-gray-500'}`}>
                  {theme.description}
                </p>
                <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${theme.id === 'theme-2' || theme.id === 'theme-3' || theme.id === 'theme-7' ? 'text-white' : 'text-black'}`}>
                  Preview Layout <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </div>
            </Link>
          ))}

          {/* Call to Action Card */}
          <div className="lg:col-span-2 bg-black text-white rounded-[2.5rem] p-12 flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:rotate-12 transition-transform duration-1000">
              <Layout size={240} />
            </div>
            <div className="relative z-10 flex-1">
              <h3 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Master Atom Design with our system.</h3>
              <p className="text-gray-400 text-lg mb-8 max-w-md">Our Atomic Design methodology enables lightning-fast UI creation while maintaining full consistency across your entire ecosystem.</p>
              <button className="bg-white text-black px-8 py-3 rounded-xl font-bold hover:scale-105 transition-transform">
                Read the Docs
              </button>
            </div>
            <div className="relative z-10 w-full md:w-1/3 aspect-square bg-white/5 rounded-3xl border border-white/10 p-8 flex items-center justify-center backdrop-blur-xl">
              <div className="w-full aspect-video bg-white/10 rounded-xl border border-white/20 flex items-center justify-center relative shadow-2xl skew-y-6 group-hover:skew-y-0 transition-transform duration-700">
                <Zap size={60} fill="white" />
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-gray-100 py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-2 font-black text-2xl tracking-tighter">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <Zap size={18} fill="white" />
            </div>
            <span>DEV.BLOG</span>
          </div>
          <p className="text-gray-400 text-sm font-medium">Built for developers by developers. Powered by Next.js 15.</p>
          <div className="flex gap-10 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            <a href="#" className="hover:text-black transition-colors">Documentation</a>
            <a href="#" className="hover:text-black transition-colors">Components</a>
            <a href="#" className="hover:text-black transition-colors">API</a>
          </div>
        </div>
        <div className="text-center mt-20 text-[10px] text-gray-300 font-bold uppercase tracking-[0.5em]">
          © 2026 ANTIGRAVITY STUDIOS • THE FUTURE OF DX
        </div>
      </footer>
    </div>
  );
}
