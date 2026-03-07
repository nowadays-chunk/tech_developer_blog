"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, BarChart3, TrendingUp, Users, Clock, Tag, Search, Filter, Settings, Bell, ChevronRight, PieChart } from "lucide-react";

export default function InsightTheme() {
    const metrics = [
        { label: "Total Views", value: "48.2k", trend: "+12.5%", color: "text-blue-500" },
        { label: "Avg. Duration", value: "4:22", trend: "+2.1%", color: "text-emerald-500" },
        { label: "Engagement", value: "8.4%", trend: "-0.4%", color: "text-amber-500" },
        { label: "Bounce Rate", value: "34%", trend: "-5.2%", color: "text-purple-500" },
    ];

    const recentPosts = [
        { title: "The Impact of Web Vitals on SEO", author: "Sarah Chen", views: "1.2k", date: "2h ago", status: "Published" },
        { title: "Rust vs C++: A Performance Benchmark", author: "Marc Rossi", views: "3.4k", date: "5h ago", status: "Published" },
        { title: "GraphQL Subscriptions in Depth", author: "Alex Tan", views: "920", date: "1d ago", status: "Draft" },
    ];

    return (
        <div className="min-h-screen bg-[#f0f2f5] text-[#1c1e21] font-sans selection:bg-blue-100 selection:text-blue-600">
            {/* Top Navbar */}
            <nav className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 sticky top-0 z-50">
                <div className="flex items-center gap-4">
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center group-hover:bg-blue-700 transition-colors">
                            <BarChart3 size={18} className="text-white" />
                        </div>
                        <span className="font-bold text-xl tracking-tight uppercase">INSIGHT</span>
                    </Link>
                    <div className="h-6 w-px bg-gray-200 mx-2 hidden md:block"></div>
                    <div className="hidden md:flex items-center gap-1 text-sm font-medium text-gray-400">
                        <span className="hover:text-blue-600 cursor-pointer">Workspace</span>
                        <ChevronRight size={14} />
                        <span className="text-gray-900">Analytics Dashboard</span>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="relative hidden lg:block">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input type="text" placeholder="Search insights..." className="pl-10 pr-4 py-2 bg-gray-100 border-none rounded-full text-sm w-64 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                    </div>
                    <button className="p-2 hover:bg-gray-100 rounded-full text-gray-400"><Bell size={20} /></button>
                    <button className="p-2 hover:bg-gray-100 rounded-full text-gray-400"><Settings size={20} /></button>
                    <div className="w-8 h-8 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center font-bold text-blue-600 text-xs">AI</div>
                </div>
            </nav>

            <div className="flex">
                {/* Sidebar */}
                <aside className="hidden lg:block w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-64px)] p-6 sticky top-16">
                    <div className="space-y-8">
                        <nav className="space-y-1">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 px-2">Main Menu</p>
                            {[
                                { icon: <TrendingUp size={18} />, label: "Overview", active: true },
                                { icon: <Users size={18} />, label: "Audience" },
                                { icon: <Tag size={18} />, label: "Collections" },
                                { icon: <Clock size={18} />, label: "Scheduled" },
                            ].map(item => (
                                <button key={item.label} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-all ${item.active ? 'bg-blue-50 text-blue-600 shadow-sm' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}>
                                    {item.icon}
                                    {item.label}
                                </button>
                            ))}
                        </nav>

                        <div className="pt-6 border-t border-gray-100">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 px-2">Reports</p>
                            <div className="space-y-4">
                                <div className="bg-gray-50 p-4 rounded-2xl">
                                    <p className="text-xs font-bold mb-2">Weekly Summary</p>
                                    <div className="h-1.5 bg-gray-200 rounded-full mb-1">
                                        <div className="h-full bg-blue-500 w-[70%]"></div>
                                    </div>
                                    <p className="text-[10px] text-gray-400">70% of goals met</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Dashboard Content */}
                <main className="flex-1 p-6 md:p-10 max-w-7xl">
                    <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <Link href="/" className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 hover:underline mb-4 uppercase">
                                <ArrowLeft size={14} /> Back to Hub
                            </Link>
                            <h1 className="text-3xl font-black tracking-tight">Analytics Overview</h1>
                            <p className="text-gray-400 font-medium">Real-time performance metrics across your content ecosystem.</p>
                        </div>
                        <div className="flex gap-3">
                            <button className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm font-bold hover:bg-gray-50 transition-colors shadow-sm">
                                <Filter size={16} /> Filters
                            </button>
                            <button className="bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20">
                                Generate Report
                            </button>
                        </div>
                    </header>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                        {metrics.map((m, i) => (
                            <div key={i} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">{m.label}</p>
                                <div className="flex items-end justify-between">
                                    <h3 className="text-3xl font-black">{m.value}</h3>
                                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${m.trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                                        {m.trend}
                                    </span>
                                </div>
                                <div className="mt-4 h-8 flex items-end gap-1 px-1">
                                    {[4, 7, 5, 8, 6, 9, 7].map((h, j) => (
                                        <div key={j} className={`flex-1 rounded-t-sm group-hover:scale-y-110 transition-transform origin-bottom ${m.color.replace('text', 'bg').replace('500', '200')}`} style={{ height: `${h * 10}%` }}></div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Recent Activity Table */}
                        <div className="lg:col-span-2 bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
                            <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                                <h3 className="font-bold">Latest Articles Performance</h3>
                                <button className="text-sm text-blue-600 font-bold hover:underline">View All</button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                        <tr>
                                            <th className="px-6 py-4 text-left">Article</th>
                                            <th className="px-6 py-4 text-left">Views</th>
                                            <th className="px-6 py-4 text-left">Status</th>
                                            <th className="px-6 py-4 text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {recentPosts.map((post, i) => (
                                            <tr key={i} className="hover:bg-gray-50 transition-colors cursor-pointer group">
                                                <td className="px-6 py-4">
                                                    <p className="text-sm font-bold group-hover:text-blue-600 transition-colors">{post.title}</p>
                                                    <p className="text-[10px] text-gray-400">{post.author} • {post.date}</p>
                                                </td>
                                                <td className="px-6 py-4 text-sm font-medium">{post.views}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${post.status === 'Published' ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-500'}`}>
                                                        {post.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <button className="text-gray-300 hover:text-gray-900"><ChevronRight size={18} /></button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Tag Cloud / Categories */}
                        <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-6">
                            <h3 className="font-bold mb-6 flex items-center gap-2">
                                <PieChart size={18} className="text-blue-600" /> Topical Interest
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {[
                                    { name: 'React', val: 80 },
                                    { name: 'Rust', val: 65 },
                                    { name: 'System Design', val: 90 },
                                    { name: 'Frontend', val: 45 },
                                    { name: 'DevOps', val: 30 },
                                    { name: 'Cloud', val: 55 },
                                    { name: 'AI/ML', val: 75 },
                                ].map(tag => (
                                    <div key={tag.name} className="relative group cursor-pointer">
                                        <span className="px-4 py-2 border border-gray-100 rounded-xl text-xs font-bold hover:bg-blue-50 hover:text-blue-600 hover:border-blue-100 transition-all block">
                                            {tag.name}
                                        </span>
                                        <div className="absolute -top-1 right-0 w-2 h-2 rounded-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-10 p-6 bg-linear-to-br from-blue-600 to-indigo-700 rounded-3xl text-white relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-700">
                                    <BarChart3 size={100} />
                                </div>
                                <p className="text-[10px] font-bold uppercase tracking-widest opacity-70 mb-2">New Update</p>
                                <h4 className="text-xl font-bold mb-4">V3.5 is here!</h4>
                                <p className="text-xs opacity-60 mb-6 leading-relaxed">Personalize your dashboard with custom widgets and advanced filtering logic.</p>
                                <button className="w-full py-2.5 bg-white text-blue-600 font-bold rounded-xl text-sm hover:bg-gray-50 transition-colors">Upgrade Now</button>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
