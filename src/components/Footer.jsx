"use client";

import Link from "next/link";
import { Mail, Briefcase, Sparkles, Heart, Globe, MessageSquare, Info } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                                <Briefcase className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-black tracking-tightest">
                                JOB<span className="text-primary">PORTAL</span>
                            </span>
                        </Link>
                        <p className="text-gray-500 text-sm font-medium leading-relaxed max-w-xs">
                            Connecting high-impact talent with global agencies building the future. Your next chapter starts here.
                        </p>
                        <div className="flex gap-4">
                            {[
                                { icon: <Globe className="w-4 h-4" />, href: "#" },
                                { icon: <Mail className="w-4 h-4" />, href: "#" },
                                { icon: <MessageSquare className="w-4 h-4" />, href: "#" }
                            ].map((social, i) => (
                                <Link
                                    key={i}
                                    href={social.href}
                                    className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all active:scale-90"
                                >
                                    {social.icon}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Columns */}
                    <div>
                        <h4 className="text-xs font-black uppercase tracking-widest text-gray-900 mb-6 flex items-center gap-2">
                            <Sparkles className="w-3 h-3 text-primary" /> Seekers
                        </h4>
                        <ul className="space-y-4">
                            {['Explore Jobs', 'Saved Jobs', 'My Applications', 'Resume Builder'].map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-sm font-bold text-gray-500 hover:text-primary transition-colors hover:translate-x-1 inline-block">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-black uppercase tracking-widest text-gray-900 mb-6 flex items-center gap-2">
                            <Briefcase className="w-3 h-3 text-primary" /> Employers
                        </h4>
                        <ul className="space-y-4">
                            {['Post a Job', 'Talent Search', 'Company Dashboard', 'Hiring Solutions'].map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-sm font-bold text-gray-500 hover:text-primary transition-colors hover:translate-x-1 inline-block">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter Column */}
                    <div>
                        <h4 className="text-xs font-black uppercase tracking-widest text-gray-900 mb-6">Stay Tuned</h4>
                        <p className="text-sm text-gray-500 mb-6 font-medium">Join our mailing list for weekly curated opportunities.</p>
                        <form className="relative group" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="name@agency.com"
                                className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-sm font-bold focus:ring-0 focus:border-primary/20 outline-none placeholder:text-gray-400"
                            />
                            <button className="absolute right-2 top-2 bottom-2 bg-gray-900 text-white px-4 rounded-xl text-xs font-black uppercase hover:bg-primary transition-all">
                                Join
                            </button>
                        </form>
                    </div>
                </div>

                <div className="pt-10 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                        © 2026 Job Portal Ecosystem. Engineered for Excellence.
                    </p>
                    <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-gray-400">
                        Built with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> by
                        <span className="text-gray-900">Dilan</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
