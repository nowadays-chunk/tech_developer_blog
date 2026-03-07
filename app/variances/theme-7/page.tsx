"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Zap, Radiation, Skull, Binary, Eye, Activity, Terminal, ShieldAlert } from "lucide-react";

export default function CyberTheme() {
    return (
        <div className="min-h-screen bg-[#050505] text-[#00ffcc] font-mono selection:bg-[#ff0055] selection:text-white overflow-hidden relative">
            {/* Glitch Overlay Effect */}
            <div className="fixed inset-0 pointer-events-none z-50 opacity-10 mix-blend-screen bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
            <div className="absolute top-0 left-0 w-full h-[2px] bg-[#ff0055]/30 animate-scan z-50"></div>

            {/* Navigation */}
            <nav className="p-6 md:p-10 flex items-center justify-between relative z-10">
                <div className="space-y-1 group cursor-pointer">
                    <Link href="/" className="flex items-center gap-4">
                        <div className="bg-[#ff0055] p-3 -rotate-12 group-hover:rotate-0 transition-transform">
                            <Radiation size={32} className="text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-black italic tracking-tighter text-white uppercase leading-none">CYBER.PULSE</h1>
                            <p className="text-[10px] tracking-[0.5em] text-[#00ffcc] font-bold">SYSTEM OVERRIDE v2.0</p>
                        </div>
                    </Link>
                </div>
                <div className="flex gap-4">
                    {['LOGS', 'NODES', 'VOID'].map(item => (
                        <button key={item} className="px-4 py-2 border border-[#00ffcc]/30 text-xs font-bold hover:bg-[#00ffcc] hover:text-[#050505] transition-all skew-x-[-12deg] group">
                            <span className="block skew-x-[12deg]">{item}</span>
                        </button>
                    ))}
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-6 md:px-10 py-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Left Stats Column */}
                <div className="lg:col-span-3 space-y-10 group">
                    <div className="p-6 border-l-4 border-t-2 border-[#ff0055] bg-[#ff0055]/5 space-y-4">
                        <h3 className="text-xs font-black uppercase text-white tracking-widest flex items-center gap-2">
                            <Activity size={16} className="text-[#ff0055]" /> Neural Link Status
                        </h3>
                        <div className="h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
                            <div className="h-full bg-[#ff0055] w-[85%] animate-pulse"></div>
                        </div>
                        <p className="text-[10px] opacity-60">Uplink stability at 85.4%. Latency within limits. Data ingestion active.</p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-xs font-black uppercase text-[#00ffcc] tracking-widest border-b border-[#00ffcc]/20 pb-2">Active Protocols</h3>
                        {['PROTOCOL-X', 'VOID-WALK', 'QUANTUM-GHOST'].map(p => (
                            <div key={p} className="flex items-center justify-between text-[10px] font-bold hover:translate-x-2 transition-transform cursor-pointer">
                                <span className="flex items-center gap-2"><Binary size={12} /> {p}</span>
                                <span className="text-white">ENCRYPTED</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Center Content Column */}
                <div className="lg:col-span-6 space-y-12">
                    <header className="space-y-6">
                        <Link href="/" className="inline-flex items-center gap-2 text-xs font-black hover:text-[#ff0055] transition-colors border-b-2 border-transparent hover:border-[#ff0055] pb-1">
                            <ArrowLeft size={16} /> RETURN TO SOURCE
                        </Link>
                        <h2 className="text-5xl md:text-7xl font-black italic uppercase leading-[0.8] tracking-tighter text-white">
                            <span className="text-[#ff0055]">Hacking</span> The Future <br /> of <span className="bg-[#00ffcc] text-[#050505] px-2 italic">Interface</span>
                        </h2>
                    </header>

                    <div className="prose prose-invert max-w-none space-y-8">
                        <p className="text-lg leading-relaxed border-l-2 border-[#ff0055]/30 pl-6 italic">
                            The boundary between human and machine is blurring. Our interfaces must adapt, becoming visceral extensions of our intent rather than simple tools. This is the era of the Cyber-Native DX.
                        </p>

                        <div className="relative group p-1">
                            <div className="absolute inset-0 bg-gradient-to-r from-[#ff0055] to-[#00ffcc] opacity-20 group-hover:opacity-100 transition-opacity blur-[20px] pointer-events-none"></div>
                            <div className="bg-[#050505] border border-[#00ffcc]/30 p-8 relative z-10">
                                <h4 className="text-white font-black mb-4 flex items-center gap-2 uppercase tracking-widest italic">
                                    <ShieldAlert size={20} className="text-[#ff0055]" /> Critical Malware Alert
                                </h4>
                                <p className="text-sm mb-6 leading-relaxed">
                                    Traditional UI components are being replaced by adaptive, context-aware primitives. The Atomic Design methodology is evolving into Quantum Components—existing in multiple states until interacted with.
                                </p>
                                <div className="flex gap-4">
                                    <button className="flex-1 bg-white text-[#050505] font-black py-3 uppercase text-xs skew-x-[-15deg] hover:bg-[#ff0055] hover:text-white transition-all">PURGE SYSTEM</button>
                                    <button className="flex-1 border border-white text-white font-black py-3 uppercase text-xs skew-x-[-15deg] hover:bg-white hover:text-[#050505] transition-all">IGNORE RISK</button>
                                </div>
                            </div>
                        </div>

                        <div className="bg-[#1a1a1a] p-6 font-mono text-[10px] space-y-2 border border-[#00ffcc]/10">
                            <div className="flex gap-4 text-[#ff0055]"><span>[SYSTEM]</span> <span>Injecting design primitives...</span></div>
                            <div className="flex gap-4 text-[#00ffcc]"><span>[MEMORY]</span> <span>Stack allocation successful [0x2f8a9]</span></div>
                            <div className="flex gap-4 text-white"><span>[OUTPUT]</span> <span>UI Rendered in 12ms. Scannability optimized.</span></div>
                        </div>
                    </div>
                </div>

                {/* Right Data Column */}
                <div className="lg:col-span-3 space-y-12">
                    <div className="border-2 border-white p-6 relative group overflow-hidden">
                        <div className="absolute -top-10 -right-10 opacity-10 group-hover:opacity-20 transition-opacity rotate-12">
                            <Skull size={150} />
                        </div>
                        <h3 className="text-xl font-black italic uppercase text-white mb-6 tracking-tighter">Bio-Metrics</h3>
                        <div className="space-y-6">
                            {[
                                { label: 'HEART', val: '82 BPM', color: '#ff0055' },
                                { label: 'FOCUS', val: '98%', color: '#00ffcc' },
                                { label: 'HYDRATION', val: 'CRITICAL', color: '#ffaa00' }
                            ].map(m => (
                                <div key={m.label} className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-black">
                                        <span>{m.label}</span>
                                        <span>{m.val}</span>
                                    </div>
                                    <div className="h-1 bg-[#1a1a1a]">
                                        <div className={`h-full bg-[${m.color}]`} style={{ width: m.val === '98%' ? '98%' : m.val === '82 BPM' ? '82%' : '20%' }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-xs font-black uppercase text-[#ff0055] tracking-widest text-right">Encrypted Nodes</h3>
                        <div className="grid grid-cols-2 gap-2">
                            {[1, 2, 3, 4, 5, 6].map(i => (
                                <div key={i} className="aspect-square bg-[#1a1a1a] border border-[#00ffcc]/10 flex items-center justify-center hover:bg-[#ff0055]/20 hover:border-[#ff0055] transition-all cursor-crosshair">
                                    <Eye size={12} className="opacity-20" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            {/* Fixed UI Frame */}
            <div className="fixed top-0 left-0 w-8 h-full border-r border-[#00ffcc]/10 hidden md:flex flex-col items-center justify-center gap-8 opacity-40 py-10">
                <div className="h-px w-4 bg-[#00ffcc]/30"></div>
                <span className="[writing-mode:vertical-rl] text-[8px] font-black tracking-[0.5em] text-[#00ffcc] uppercase italic">Section-Alpha-9</span>
                <div className="h-px w-4 bg-[#00ffcc]/30"></div>
                <Terminal size={14} className="text-[#ff0055]" />
                <div className="flex-1 w-px bg-[#00ffcc]/10"></div>
            </div>
        </div>
    );
}
