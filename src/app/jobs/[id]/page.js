import { getJobAction, applyJobAction, checkApplicationAction, getUserProfileAction } from "@/lib/actions";
import { notFound } from "next/navigation";
import { MapPin, Briefcase, DollarSign, Calendar, GraduationCap, Building2, ChevronLeft, Code, Timer } from "lucide-react";
import { cookies } from "next/headers";
import ApplyJobForm from "@/components/ApplyJobForm";
import SaveJobButton from "@/components/SaveJobButton";
import Link from "next/link";

export default async function JobDetails({ params }) {
    const p = await params;
    const job = await getJobAction(p.id);

    if (!job) return notFound();

    const cookieStore = await cookies();
    const authCookie = cookieStore.get("job_portal_auth")?.value;
    const auth = authCookie ? JSON.parse(authCookie) : null;
    const isSeeker = auth?.role === 'seeker';

    let hasApplied = false;
    let savedJobsMap = new Set();

    let isExpired = false;
    if (job.deadline) {
        const deadlineDate = new Date(job.deadline);
        deadlineDate.setUTCHours(23, 59, 59, 999);
        if (new Date() > deadlineDate) {
            isExpired = true;
        }
    }

    if (isSeeker) {
        hasApplied = await checkApplicationAction(p.id);
        const userProfile = await getUserProfileAction();
        if (userProfile?.savedJobs) {
            savedJobsMap = new Set(userProfile.savedJobs.map(id => id.toString()));
        }
    }

    return (
        <div className="bg-slate-50/50 min-h-screen pb-20">
            {/* Premium Job Header */}
            <div className="bg-white border-b border-gray-200 pt-20 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-indigo-400 to-accent"></div>
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>

                <div className="max-w-5xl mx-auto relative z-10">
                    <Link href="/" className="inline-flex items-center text-xs font-black uppercase tracking-widest text-gray-400 hover:text-primary mb-8 transition-colors group">
                        <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" /> Exploration
                    </Link>

                    <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-10">
                        <div className="flex-1">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-8 mb-8">
                                <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center border border-gray-100 shrink-0 shadow-premium overflow-hidden group">
                                    {job.companyId?.profilePic ? (
                                        <img src={job.companyId.profilePic} alt={job.companyId.companyName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                                            <span className="text-primary font-black text-4xl uppercase">
                                                {job.companyId?.companyName?.charAt(0) || "H"}
                                            </span>
                                        </div>
                                    )}
                                </div>
                                <div className="pt-2">
                                    <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-3 tracking-tightest leading-tight">
                                        {job.title}
                                    </h1>
                                    <Link href={`/company/${job.companyId?._id}`} className="inline-flex items-center gap-2 text-primary font-black text-sm uppercase tracking-widest hover:text-indigo-700 transition-all">
                                        <Building2 className="w-4 h-4" /> {job.companyId?.companyName}
                                    </Link>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-4 text-[11px] font-black uppercase tracking-widest text-gray-500">
                                <div className="flex items-center bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm">
                                    <MapPin className="w-3.5 h-3.5 mr-2 text-indigo-400" /> {job.location}
                                </div>
                                <div className="flex items-center bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm">
                                    <Briefcase className="w-3.5 h-3.5 mr-2 text-indigo-400" /> {job.jobType}
                                </div>
                                {job.salary && (
                                    <div className="flex items-center bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl border border-emerald-100">
                                        <DollarSign className="w-3.5 h-3.5 mr-2 text-emerald-500" /> {job.salary}
                                    </div>
                                )}
                                <div className="flex items-center bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm">
                                    <Calendar className="w-3.5 h-3.5 mr-2 text-indigo-400" /> {new Date(job.createdAt).toLocaleDateString()}
                                </div>
                                {job.deadline && (
                                    <div className={`flex items-center px-4 py-2 rounded-xl border ${isExpired ? 'bg-red-50 text-red-600 border-red-100' : 'bg-orange-50 text-orange-600 border-orange-100'}`}>
                                        <Timer className="w-3.5 h-3.5 mr-2" />
                                        {isExpired ? 'EXPIRED' : `DEADLINE: ${new Date(job.deadline).toLocaleDateString()}`}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-col gap-4 min-w-[280px] shrink-0 mt-4 lg:mt-2">
                            {isSeeker ? (
                                <>
                                    {isExpired ? (
                                        <div className="w-full bg-slate-900 text-white px-8 py-5 rounded-huge font-black uppercase tracking-widest text-center shadow-premium opacity-50 cursor-not-allowed">
                                            Resonance Closed
                                        </div>
                                    ) : hasApplied ? (
                                        <div className="w-full bg-emerald-500 text-white px-8 py-5 rounded-huge font-black uppercase tracking-widest text-center shadow-xl shadow-emerald-500/20">
                                            ✓ Match Secured
                                        </div>
                                    ) : (
                                        <ApplyJobForm jobId={job._id.toString()} />
                                    )}
                                    <SaveJobButton
                                        jobId={job._id.toString()}
                                        initialSaved={savedJobsMap.has(job._id.toString())}
                                        className="w-full justify-center py-5 rounded-huge font-black uppercase tracking-widest border border-gray-200 bg-white text-gray-500 hover:text-primary hover:border-primary/20 hover:shadow-premium transition-all active:scale-95 text-xs"
                                    />
                                </>
                            ) : (
                                <div className="text-[11px] font-black uppercase tracking-widest bg-gray-100/50 border border-gray-200 px-6 py-6 rounded-huge text-center text-gray-400 leading-relaxed">
                                    Access Restricted.<br />Authenticate as a Seeker to apply.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-10">
                    <div className="bg-white rounded-huge border border-gray-100 shadow-premium p-8 sm:p-12">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-2 h-8 bg-primary rounded-full"></div>
                            <h2 className="text-2xl font-black text-gray-900 tracking-tightest">Mission Briefing</h2>
                        </div>
                        <div className="prose max-w-none text-gray-600 font-medium leading-[1.8] whitespace-pre-wrap mb-12">
                            {job.description}
                        </div>

                        {job.requiredSkills && job.requiredSkills.length > 0 && (
                            <div className="mb-12">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-2 h-8 bg-primary rounded-full"></div>
                                    <h2 className="text-2xl font-black text-gray-900 tracking-tightest">Capability Matrix</h2>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    {job.requiredSkills.map((skill, i) => (
                                        <span key={i} className="bg-gray-50 text-gray-700 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider border border-gray-100 hover:bg-white hover:border-primary/20 transition-all cursor-default">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-2 h-8 bg-primary rounded-full"></div>
                                <h2 className="text-2xl font-black text-gray-900 tracking-tightest">Prerequisites</h2>
                            </div>
                            <div className="prose max-w-none text-gray-600 font-medium leading-[1.8] whitespace-pre-wrap">
                                {job.qualification || "No specific resonance requirements provided."}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="bg-white rounded-huge border border-gray-100 shadow-premium p-8 sticky top-12">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-2 h-8 bg-primary rounded-full"></div>
                            <h2 className="text-xl font-black text-gray-900 tracking-tightest uppercase">Intel Hub</h2>
                        </div>

                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100 shrink-0 overflow-hidden">
                                {job.companyId?.profilePic ? (
                                    <img src={job.companyId.profilePic} alt="" className="w-full h-full object-cover" />
                                ) : (
                                    <Building2 className="w-6 h-6 text-gray-300" />
                                )}
                            </div>
                            <div>
                                <h3 className="text-lg font-black text-gray-900 leading-tight">
                                    {job.companyId?.companyName}
                                </h3>
                                <Link href={`/company/${job.companyId?._id}`} className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">
                                    View Repository
                                </Link>
                            </div>
                        </div>

                        <div className="prose max-w-none text-gray-500 text-xs font-bold leading-relaxed mb-8">
                            {job.companyId?.description || "An elite agency building future-focused solutions."}
                        </div>

                        <div className="pt-8 border-t border-gray-50">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 text-center">Security Status</p>
                            <div className="bg-emerald-50 text-emerald-600 px-4 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest text-center border border-emerald-100">
                                Global Verified ✓
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
