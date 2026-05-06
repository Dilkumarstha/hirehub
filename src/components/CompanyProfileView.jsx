"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, DollarSign, Calendar, Timer, ChevronRight, Search, Building2, Info, Mail, Phone, Globe } from "lucide-react";
import Link from "next/link";
import SaveJobButton from "./SaveJobButton";
import { useState } from "react";

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }
    })
};

export default function CompanyProfileView({ company, isSeeker, savedJobsMap = [] }) {
    const savedJobsSet = new Set(savedJobsMap);
    const [activeTab, setActiveTab] = useState('jobs');

    return (
        <div className="max-w-4xl mx-auto px-4 mt-12 mb-20">
            {/* Tab Navigation */}
            <div className="flex gap-8 border-b border-gray-100 mb-10">
                {['jobs', 'about'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`pb-4 text-xs font-black uppercase tracking-widest transition-all relative ${activeTab === tab ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'
                            }`}
                    >
                        {tab === 'jobs' ? `Openings (${company.postedJobs?.length || 0})` : 'The Story'}
                        {activeTab === tab && (
                            <motion.div
                                layoutId="activeTab"
                                className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600"
                            />
                        )}
                    </button>
                ))}
            </div>

            {activeTab === 'jobs' ? (
                <div className="space-y-6">
                    {company.postedJobs && company.postedJobs.length > 0 ? (
                        company.postedJobs.map((job, index) => (
                            <motion.div
                                key={job._id}
                                variants={fadeUp}
                                initial="hidden"
                                animate="visible"
                                custom={index * 0.1}
                                whileHover={{ y: -4 }}
                                className="group bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 hover:border-indigo-100 hover:shadow-premium transition-all duration-300 flex flex-col sm:flex-row sm:items-center gap-6 relative overflow-hidden"
                            >
                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-black text-gray-900 group-hover:text-indigo-600 transition-colors tracking-tight">
                                            <Link href={`/jobs/${job._id}`}>{job.title}</Link>
                                        </h3>
                                        {isSeeker && (
                                            <SaveJobButton jobId={job._id} initialSaved={savedJobsSet.has(job._id)} />
                                        )}
                                    </div>

                                    <div className="flex flex-wrap gap-3 mb-6">
                                        <span className="bg-gray-50 text-gray-500 px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider border border-gray-100">
                                            {job.jobType}
                                        </span>
                                        {job.salary && (
                                            <span className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-xl text-[10px] font-black tracking-wider border border-emerald-100 flex items-center">
                                                <DollarSign className="w-3 h-3 mr-0.5" /> {job.salary}
                                            </span>
                                        )}
                                        <span className="bg-amber-50 text-amber-600 px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider border border-amber-100 flex items-center">
                                            <MapPin className="w-3 h-3 mr-1" /> {job.location}
                                        </span>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {job.requiredSkills?.slice(0, 3).map((skill, i) => (
                                            <span key={i} className="bg-indigo-50/50 text-indigo-700 px-2.5 py-1 rounded-lg text-[10px] font-bold border border-indigo-100/30">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="sm:border-l sm:border-gray-50 sm:pl-8 shrink-0 flex items-center">
                                    <Link
                                        href={`/jobs/${job._id}`}
                                        className="bg-gray-900 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-lg shadow-gray-200 group-hover:shadow-indigo-500/20 flex items-center gap-2"
                                    >
                                        Inspect <ChevronRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="bg-white p-20 rounded-huge border border-dashed border-gray-200 text-center"
                        >
                            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Search className="w-10 h-10 text-gray-300" />
                            </div>
                            <h3 className="text-xl font-black text-gray-900 mb-2">No active openings.</h3>
                            <p className="text-gray-400 text-sm font-medium">Check back later or follow their digital presence for updates.</p>
                        </motion.div>
                    )}
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-2 bg-white rounded-huge border border-gray-100 p-8 sm:p-12 relative overflow-hidden h-fit"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50/30 rounded-full -mr-32 -mt-32 blur-3xl"></div>

                        <div className="relative">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                                    <Info className="w-5 h-5 text-white" />
                                </div>
                                <h2 className="text-2xl font-black text-gray-900 tracking-tight">Mission & Identity</h2>
                            </div>

                            <div className="prose prose-indigo max-w-none">
                                <p className="text-gray-600 text-lg leading-relaxed font-medium">
                                    {company.aboutMe || company.description || "We're a team focused on excellence and innovation. Detailed mission statement coming soon."}
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        {/* Contact Card */}
                        <div className="bg-white rounded-huge border border-gray-100 p-8 relative overflow-hidden">
                            <h3 className="text-xs font-black uppercase tracking-widest text-indigo-600 mb-6">Contact Ecosystem</h3>
                            <div className="space-y-6">
                                {company.companyEmail && (
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center shrink-0">
                                            <Mail className="w-5 h-5 text-indigo-500" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Official Email</p>
                                            <a href={`mailto:${company.companyEmail}`} className="text-sm font-bold text-gray-900 break-all hover:text-primary transition-colors">{company.companyEmail}</a>
                                        </div>
                                    </div>
                                )}
                                {company.companyPhone && (
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center shrink-0">
                                            <Phone className="w-5 h-5 text-indigo-500" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Phone Line</p>
                                            <p className="text-sm font-bold text-gray-900">{company.companyPhone}</p>
                                        </div>
                                    </div>
                                )}
                                {company.website && (
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center shrink-0">
                                            <Globe className="w-5 h-5 text-indigo-500" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Digital Presence</p>
                                            <a href={company.website.startsWith('http') ? company.website : `https://${company.website}`} target="_blank" className="text-sm font-bold text-primary hover:underline">{company.website}</a>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Metadata Card */}
                        <div className="bg-white rounded-huge border border-gray-100 p-8">
                            <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-6">Industry Context</h3>
                            <div className="space-y-4">
                              
                                <div className="flex justify-between items-center py-2">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Location</span>
                                    <span className="text-xs font-black text-gray-900">{company.location || 'N/A'}</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
