import { getSavedJobsAction } from "@/lib/actions";
import Link from "next/link";
import { Building2, Calendar, MapPin, DollarSign, ChevronRight, BookmarkX } from "lucide-react";
import SaveJobButton from "@/components/SaveJobButton";
import { AnimatedHeader, AnimatedList, AnimatedItem, AnimatedSection } from "@/components/PageAnimations";

export default async function SavedJobs() {
    const jobs = await getSavedJobsAction();

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <AnimatedHeader className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Saved Jobs</h1>
                    <p className="text-gray-500 mt-1">Review and apply to jobs you've bookmarked</p>
                </div>
                <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg font-semibold text-sm border border-indigo-100">
                    {jobs.length} Bookmarks
                </div>
            </AnimatedHeader>

            {jobs.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
                    <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <BookmarkX className="w-8 h-8 text-indigo-500" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No saved jobs</h3>
                    <p className="text-gray-500 mb-6 max-w-md mx-auto">You haven't bookmarked any jobs yet. Keep track of opportunities you're interested in by tapping the bookmark icon.</p>
                    <Link href="/" className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-bold rounded-xl text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-all">
                        Browse Jobs
                    </Link>
                </div>
            ) : (
                <AnimatedList className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {jobs.map(job => (
                        <AnimatedItem key={job._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col hover:shadow-xl hover:border-indigo-100 transition-all duration-300 group relative">
                            <div className="flex justify-between items-start mb-5">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl flex items-center justify-center border border-indigo-100/50 shadow-inner group-hover:bg-indigo-600 transition-colors duration-300">
                                        <span className="text-indigo-600 font-bold text-xl group-hover:text-white transition-colors">{job.companyId?.companyName?.charAt(0) || <Building2 className="w-6 h-6" />}</span>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 line-clamp-1 mb-1 group-hover:text-indigo-600 transition-colors">
                                            {job.title}
                                        </h3>
                                        <p className="text-gray-500 text-sm font-medium flex items-center">
                                            {job.companyId?.companyName || 'Unknown Company'}
                                        </p>
                                    </div>
                                </div>
                                <SaveJobButton jobId={job._id} initialSaved={true} />
                            </div>

                            <div className="flex flex-wrap gap-2 mb-6">
                                <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg text-xs font-bold">
                                    {job.jobType}
                                </span>
                                {job.salary && (
                                    <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-lg text-xs font-bold flex items-center">
                                        <DollarSign className="w-3 h-3 mr-0.5" />
                                        {job.salary}
                                    </span>
                                )}
                                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-xs font-bold flex items-center">
                                    <MapPin className="w-3 h-3 mr-1" />
                                    {job.location}
                                </span>
                            </div>

                            <div className="mt-auto pt-5 border-t border-gray-50 flex items-center justify-between">
                                <div className="flex items-center text-gray-400 text-xs font-medium">
                                    <Calendar className="w-3.5 h-3.5 mr-1.5" />
                                    {new Date(job.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                </div>
                                <Link href={`/jobs/${job._id}`} className="text-indigo-600 font-bold text-sm flex items-center hover:text-indigo-800 transition-colors group/btn">
                                    View Role <ChevronRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </AnimatedItem>
                    ))}
                </AnimatedList>
            )}
        </div>
    );
}
