"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Search, MapPin, Briefcase, DollarSign, Calendar, Building2, ChevronRight, Timer, Sparkles, TrendingUp, Loader2 } from "lucide-react";
import SaveJobButton from "@/components/SaveJobButton";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";

const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }
    })
};

const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } }
};

const cardVariant = {
    hidden: { opacity: 0, y: 24, scale: 0.97 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
};

const statVariant = {
    hidden: { opacity: 0, scale: 0.85, y: 16 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
    }
};

export default function AnimatedHome({ jobs, stats, isSeeker, savedJobIds, search, location, jobType }) {
    const savedJobsMap = new Set(savedJobIds || []);
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [isPending, startTransition] = useTransition();

    const handleSearch = (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const s = formData.get("search");
        const l = formData.get("location");
        const t = formData.get("jobType");

        const params = new URLSearchParams(searchParams);
        if (s) params.set("search", s); else params.delete("search");
        if (l) params.set("location", l); else params.delete("location");
        if (t) params.set("jobType", t); else params.delete("jobType");

        startTransition(() => {
            router.push(`${pathname}?${params.toString()}`, { scroll: false });
        });
    };

    return (
        <div className={`bg-slate-50/50 min-h-screen pb-20 transition-opacity duration-500 ${isPending ? 'opacity-70' : 'opacity-100'}`}>

            {/* Dynamic Hero Section */}
            <div className="relative overflow-hidden bg-white border-b border-gray-100 pt-14 pb-10 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto relative z-10 text-center sm:text-left">

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-soft border border-gray-100 text-primary text-xs font-black uppercase tracking-widest mb-6"
                    >
                        <Sparkles className="w-3.5 h-3.5" /> Empowering {stats.candidates}+ Professionals
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="text-5xl sm:text-7xl font-black tracking-tightest text-gray-900 mb-6 leading-[0.9]"
                    >
                        The next chapter <br />
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className="text-primary inline-block"
                        >
                            starts here.
                        </motion.span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="text-xl text-gray-500 mb-12 max-w-2xl font-medium leading-relaxed"
                    >
                        Beyond standard listings. We connect high-impact talent with <br className="hidden sm:block" /> companies building the future.
                    </motion.p>

                    {/* Animated Stats */}
                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        animate="visible"
                        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20 py-8"
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {[
                                { value: stats.activeJobs, label: "Active Resonance", icon: <Briefcase className="w-6 h-6" />, bg: "bg-indigo-50 border-indigo-100", hoverBg: "group-hover:bg-primary" },
                                { value: stats.companies, label: "Global Agencies", icon: <Building2 className="w-6 h-6" />, bg: "bg-emerald-50 border-emerald-100", hoverBg: "group-hover:bg-emerald-500" },
                                { value: stats.candidates, label: "Top Performers", icon: <TrendingUp className="w-6 h-6" />, bg: "bg-amber-50 border-amber-100", hoverBg: "group-hover:bg-amber-500" }
                            ].map((stat, i) => (
                                <motion.div
                                    key={stat.label}
                                    variants={statVariant}
                                    whileHover={{ y: -6, transition: { duration: 0.2 } }}
                                    className="bg-white rounded-huge p-6 border border-gray-100 shadow-premium flex items-center gap-6 group cursor-default"
                                >
                                    <div className={`w-14 h-14 ${stat.bg} rounded-2xl flex items-center justify-center ${stat.hoverBg} group-hover:text-white transition-colors`}>
                                        {stat.icon}
                                    </div>
                                    <div>
                                        <motion.p
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.6 + i * 0.15 }}
                                            className="text-3xl font-black text-gray-900 leading-none mb-1"
                                        >
                                            {stat.value}
                                        </motion.p>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Search Form */}
                    <motion.form
                        onSubmit={handleSearch}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="bg-white p-2 sm:p-3 rounded-huge shadow-premium border border-gray-100 flex flex-col lg:flex-row gap-2 max-w-5xl"
                    >
                        <div className="flex-[1.5] flex items-center bg-gray-50 rounded-2xl px-5 border border-transparent focus-within:border-primary/20 focus-within:bg-white transition-all">
                            <Search className="w-5 h-5 text-gray-400" />
                            <input name="search" defaultValue={search} placeholder="Role, Keyword, or Agency" className="w-full pl-3 pr-4 py-4 bg-transparent border-none focus:ring-0 text-sm font-bold outline-none text-gray-900 placeholder:text-gray-400 placeholder:font-medium" />
                        </div>
                        <div className="flex-1 flex items-center bg-gray-50 rounded-2xl px-5 border border-transparent focus-within:border-primary/20 focus-within:bg-white transition-all">
                            <MapPin className="w-5 h-5 text-gray-400" />
                            <input name="location" defaultValue={location} placeholder="Global or City" className="w-full pl-3 pr-4 py-4 bg-transparent border-none focus:ring-0 text-sm font-bold outline-none text-gray-900 placeholder:text-gray-400 placeholder:font-medium" />
                        </div>
                        <div className="lg:w-56 flex items-center bg-gray-50 rounded-2xl px-5 border border-transparent focus-within:border-primary/20 focus-within:bg-white transition-all">
                            <Briefcase className="w-5 h-5 text-gray-400" />
                            <select name="jobType" defaultValue={jobType} className="w-full pl-3 py-4 bg-transparent border-none focus:ring-0 text-sm font-black text-gray-900 outline-none appearance-none">
                                <option value="">Commitment</option>
                                <option value="Full-time">Full-time</option>
                                <option value="Part-time">Part-time</option>
                                <option value="Contract">Contract</option>
                                <option value="Internship">Internship</option>
                            </select>
                        </div>
                        <motion.button
                            whileHover={{ scale: isPending ? 1 : 1.03 }}
                            whileTap={{ scale: isPending ? 1 : 0.96 }}
                            disabled={isPending}
                            type="submit"
                            className="bg-primary hover:bg-indigo-600 disabled:bg-indigo-400 text-white px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all shadow-xl shadow-primary/20 group flex items-center justify-center min-w-[140px]"
                        >
                            {isPending ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <>
                                    Search <ChevronRight className="w-4 h-4 inline ml-1 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </motion.button>
                    </motion.form>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="mt-8 flex flex-wrap items-center justify-center sm:justify-start gap-4"
                    >
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Popular:</span>
                        {['AI Developer', 'Fintech', 'Design', 'Remote-First'].map((tag, i) => (
                            <motion.div
                                key={tag}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7 + i * 0.08 }}
                            >
                                <Link href={`/?search=${tag}`} className="px-4 py-1.5 rounded-xl bg-white border border-gray-100 text-[11px] font-bold text-gray-500 hover:text-primary hover:border-primary/20 transition-all shadow-sm">
                                    {tag}
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Main Feed Section */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4"
                >
                   
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-gray-100 shadow-sm">
                        <TrendingUp className="w-4 h-4 text-emerald-500" />
                        <span className="text-xs font-black text-gray-600 uppercase tracking-wider">Hiring is active</span>
                    </div>
                </motion.div>

                {/* Job Cards with Staggered Animation */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                    <AnimatePresence mode="popLayout">
                        {jobs.map((job, index) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                                key={job._id}
                                variants={cardVariant}
                                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                                className="group bg-white rounded-huge border border-gray-100 p-6 sm:p-8 hover:border-primary/30 hover:shadow-premium transition-all duration-300 flex flex-col lg:flex-row lg:items-center gap-8 relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/[0.02] rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform"></div>

                                {/* Company Logo */}
                                <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100 shrink-0 shadow-sm overflow-hidden group-hover:shadow-indigo-500/10 transition-all">
                                    {job.companyId?.profilePic ? (
                                        <img src={job.companyId.profilePic} className="w-full h-full object-cover" alt={job.companyId.companyName} />
                                    ) : (
                                        <span className="text-primary font-black text-3xl uppercase">{job.companyId?.companyName?.charAt(0) || "H"}</span>
                                    )}
                                </div>

                                {/* Core Content */}
                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-2xl font-black text-gray-900 group-hover:text-primary transition-colors tracking-tightest leading-tight">
                                                <Link href={`/jobs/${job._id}`}>{job.title}</Link>
                                            </h3>
                                            <Link href={`/company/${job.companyId?._id}`} className="inline-flex items-center gap-1.5 text-gray-400 text-xs font-black uppercase tracking-widest mt-2 hover:text-gray-900 transition-colors">
                                                <Building2 className="w-3.5 h-3.5" />
                                                {job.companyId?.companyName || 'Classified Employer'}
                                            </Link>
                                        </div>
                                        {isSeeker && (
                                            <div className="translate-x-2 -translate-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <SaveJobButton jobId={job._id} initialSaved={savedJobsMap.has(job._id)} />
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex flex-wrap gap-3 mt-1">
                                        <span className="bg-gray-50 text-gray-600 px-3 py-1.5 rounded-xl text-[11px] font-black uppercase tracking-wider border border-gray-100">
                                            {job.jobType}
                                        </span>
                                        {job.salary && (
                                            <span className="bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-xl text-[11px] font-black tracking-wider border border-emerald-100 flex items-center">
                                                <DollarSign className="w-3.5 h-3.5 mr-0.5" />
                                                {job.salary}
                                            </span>
                                        )}
                                        <span className="bg-amber-50 text-amber-600 px-3 py-1.5 rounded-xl text-[11px] font-black uppercase tracking-wider border border-amber-100 flex items-center">
                                            <MapPin className="w-3.5 h-3.5 mr-1" />
                                            {job.location}
                                        </span>
                                    </div>

                                    {job.requiredSkills && job.requiredSkills.length > 0 && (
                                        <div className="flex flex-wrap gap-2 mt-6">
                                            {job.requiredSkills.slice(0, 4).map((skill, i) => (
                                                <span key={i} className="bg-indigo-50/50 text-indigo-700 px-2.5 py-1 rounded-lg text-[10px] font-bold border border-indigo-100/30">
                                                    {skill}
                                                </span>
                                            ))}
                                            {job.requiredSkills.length > 4 && (
                                                <span className="bg-gray-50 text-gray-400 px-2.5 py-1 rounded-lg text-[10px] font-bold border border-gray-100">
                                                    +{job.requiredSkills.length - 4}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* Action Area */}
                                <div className="lg:border-l lg:border-gray-50 lg:pl-8 flex flex-col gap-4 shrink-0 lg:w-48">
                                    <div className="space-y-1.5">
                                        <div className="flex items-center text-gray-400 text-[10px] font-black uppercase tracking-widest">
                                            <Calendar className="w-3.5 h-3.5 mr-1.5" />
                                            Live since {new Date(job.createdAt).toLocaleDateString()}
                                        </div>
                                        {job.deadline && (() => {
                                            const dlDate = new Date(job.deadline);
                                            dlDate.setUTCHours(23, 59, 59, 999);
                                            const isExp = new Date() > dlDate;
                                            return (
                                                <div className={`flex items-center text-[10px] font-black uppercase tracking-widest ${isExp ? 'text-red-500' : 'text-orange-500'}`}>
                                                    <Timer className="w-3.5 h-3.5 mr-1.5" />
                                                    {isExp ? 'EXPIRED' : `Closing ${new Date(job.deadline).toLocaleDateString()}`}
                                                </div>
                                            );
                                        })()}
                                    </div>
                                    <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                                        <Link
                                            href={`/jobs/${job._id}`}
                                            className="bg-gray-900 text-white px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-[0.2em] text-center hover:bg-primary transition-all shadow-lg shadow-gray-200 group-hover:shadow-primary/20 flex items-center justify-center group/btn"
                                        >
                                            Inspect <ChevronRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                                        </Link>
                                    </motion.div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {jobs.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="bg-white p-20 rounded-huge border border-dashed border-gray-200 text-center"
                    >
                        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Search className="w-10 h-10 text-gray-300" />
                        </div>
                        <h3 className="text-2xl font-black text-gray-900 mb-2 tracking-tight">No Exact Resonance found.</h3>
                        <p className="text-gray-500 font-medium max-w-sm mx-auto">Try adjusting your filters or search terms to uncover hidden opportunities.</p>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
