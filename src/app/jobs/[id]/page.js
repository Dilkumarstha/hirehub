import { getJobAction, applyJobAction, checkApplicationAction, getUserProfileAction } from "@/lib/actions";
import { notFound } from "next/navigation";
import { MapPin, Briefcase, DollarSign, Calendar, GraduationCap, Building2, ChevronLeft } from "lucide-react";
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

    if (isSeeker) {
        hasApplied = await checkApplicationAction(p.id);
        const userProfile = await getUserProfileAction();
        if (userProfile?.savedJobs) {
            savedJobsMap = new Set(userProfile.savedJobs.map(id => id.toString()));
        }
    }

    return (
        <div className="bg-gray-50 min-h-[calc(100vh-4rem)] pb-20">
            {/* Header with Deep Modern Gradient */}
            <div className="relative bg-gradient-to-br from-blue-900 via-indigo-800 to-violet-900 text-white pt-12 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                    <div className="absolute top-0 right-0 w-[50%] h-[100%] rounded-full bg-violet-400/20 blur-[120px]" />
                </div>

                <div className="max-w-4xl mx-auto relative z-10">
                    <Link href="/" className="inline-flex items-center text-indigo-100 hover:text-white mb-8 transition-colors font-medium text-sm">
                        <ChevronLeft className="w-4 h-4 mr-1" /> Back to jobs
                    </Link>

                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
                        <div className="flex-1">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 shadow-xl">
                                    <span className="text-white font-bold text-2xl uppercase">
                                        {job.companyId?.companyName?.charAt(0) || <Building2 className="w-8 h-8" />}
                                    </span>
                                </div>
                                <div>
                                    <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-1">{job.title}</h1>
                                    <div className="text-indigo-200 font-medium text-lg flex items-center">
                                        {job.companyId?.companyName}
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3 mt-8">
                                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/10 text-sm font-medium">
                                    <MapPin className="w-4 h-4 mr-2 text-indigo-300" /> {job.location}
                                </div>
                                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/10 text-sm font-medium">
                                    <Briefcase className="w-4 h-4 mr-2 text-indigo-300" /> {job.jobType}
                                </div>
                                {job.salary && (
                                    <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/10 text-sm font-medium">
                                        <DollarSign className="w-4 h-4 mr-2 text-emerald-300" /> {job.salary}
                                    </div>
                                )}
                                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/10 text-sm font-medium">
                                    <Calendar className="w-4 h-4 mr-2 text-indigo-300" /> Posted: {new Date(job.createdAt).toLocaleDateString()}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 min-w-[200px] shrink-0 mt-2 md:mt-0">
                            {isSeeker ? (
                                <>
                                    {hasApplied ? (
                                        <button disabled className="w-full bg-emerald-500/20 text-emerald-400 px-8 py-4 rounded-xl font-bold border border-emerald-500/30 backdrop-blur-md cursor-not-allowed flex items-center justify-center shadow-lg">
                                            ✓ Already Applied
                                        </button>
                                    ) : (
                                        <ApplyJobForm jobId={job._id.toString()} />
                                    )}
                                    <SaveJobButton
                                        jobId={job._id.toString()}
                                        initialSaved={savedJobsMap.has(job._id.toString())}
                                        className="w-full justify-center py-4 rounded-xl font-bold border border-white/20 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 hover:text-white hover:scale-[1.02]"
                                    />
                                </>
                            ) : (
                                <div className="text-sm font-medium bg-white/10 backdrop-blur-md border border-white/20 px-4 py-4 rounded-xl text-center text-indigo-100 shadow-lg">
                                    {auth ? "Log in as a Job Seeker to apply" : "Log in as a Job Seeker to apply"}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Body */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 -mt-16">
                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                    <div className="p-8 md:p-12">
                        <div className="flex items-center mb-6">
                            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mr-4">
                                <Briefcase className="w-5 h-5" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">Job Description</h2>
                        </div>
                        <div className="prose max-w-none text-gray-600 leading-relaxed whitespace-pre-wrap mb-12">
                            {job.description}
                        </div>

                        <div className="w-full h-px bg-gray-100 mb-12"></div>

                        <div className="flex items-center mb-6">
                            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mr-4">
                                <GraduationCap className="w-5 h-5" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">Qualifications & Requirements</h2>
                        </div>
                        <div className="prose max-w-none text-gray-600 leading-relaxed whitespace-pre-wrap mb-12">
                            {job.qualification || "No specific qualifications provided for this role."}
                        </div>

                        <div className="w-full h-px bg-gray-100 mb-12"></div>

                        <div className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-2xl p-8 border border-gray-200">
                            <div className="flex items-center mb-4">
                                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-gray-600 shadow-sm mr-4">
                                    <Building2 className="w-5 h-5" />
                                </div>
                                <h2 className="text-xl font-bold text-gray-900">About {job.companyId?.companyName}</h2>
                            </div>
                            <div className="prose max-w-none text-gray-600 leading-relaxed whitespace-pre-wrap">
                                {job.companyId?.description || "No company description available."}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
