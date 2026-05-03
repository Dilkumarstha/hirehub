import { getCompanyJobsAction, deleteJobAction } from "@/lib/actions";
import Link from "next/link";
import { PlusCircle, Users, Trash2, ExternalLink, Calendar, MapPin, Building2, Briefcase } from "lucide-react";

export default async function CompanyDashboard() {
    const jobs = await getCompanyJobsAction();

    return (
        <div className="bg-gray-50 min-h-[calc(100vh-4rem)] pb-20">
            {/* Header with Deep Modern Gradient */}
            <div className="relative bg-gradient-to-br from-blue-900 via-indigo-800 to-violet-900 text-white pt-12 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                    <div className="absolute top-0 left-[20%] w-[40%] h-[100%] rounded-full bg-blue-500/20 blur-[100px]" />
                </div>

                <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row md:justify-between md:items-end gap-6">
                    <div>
                        <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-xs font-bold text-indigo-100 uppercase tracking-widest mb-4">
                            Employer Portal
                        </div>
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2 drop-shadow-sm">Company Dashboard</h1>
                        <p className="text-indigo-200 font-medium text-lg">Manage your active job postings and applicants seamlessly.</p>
                    </div>
                    <Link href="/company/jobs/create" className="inline-flex items-center justify-center px-6 py-4 bg-white text-indigo-700 hover:bg-indigo-50 font-bold rounded-xl shadow-lg transition-all hover:-translate-y-0.5 whitespace-nowrap group">
                        <PlusCircle className="mr-2 w-5 h-5 group-hover:rotate-90 transition-transform" />
                        Post New Job
                    </Link>
                </div>
            </div>

            {/* Dashboard Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 -mt-16">
                {jobs.length === 0 ? (
                    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-16 text-center flex flex-col items-center">
                        <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
                            <Briefcase className="w-12 h-12 text-indigo-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">No jobs posted yet</h3>
                        <p className="text-gray-500 font-medium max-w-md mx-auto mb-8">Ready to grow your team? Create your first beautifully designed job listing to start receiving applications immediately.</p>
                        <Link href="/company/jobs/create" className="inline-flex items-center px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-md transition-all">
                            Create First Listing
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {jobs.map((job) => (
                            <div key={job._id} className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 flex flex-col hover:shadow-xl hover:border-indigo-100 transition-all duration-300 group hover:-translate-y-1 relative">
                                <form action={async () => {
                                    "use server";
                                    await deleteJobAction(job._id);
                                }} className="absolute top-4 right-4 z-10">
                                    <button type="submit" title="Delete Job" className="w-10 h-10 bg-gray-50 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-full flex items-center justify-center transition-colors border border-gray-100 hover:border-red-200">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </form>

                                <div className="mb-5 pr-12">
                                    <h3 className="text-xl font-bold text-gray-900 line-clamp-2 mb-2 group-hover:text-indigo-600 transition-colors">
                                        {job.title}
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg text-xs font-bold border border-indigo-100">
                                            {job.jobType}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-3 mb-6 bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
                                    <div className="flex items-center text-gray-600 text-sm font-medium">
                                        <MapPin className="w-4 h-4 mr-2 text-indigo-400" />
                                        {job.location}
                                    </div>
                                    <div className="flex items-center text-gray-600 text-sm font-medium">
                                        <Calendar className="w-4 h-4 mr-2 text-indigo-400" />
                                        Posted {new Date(job.createdAt).toLocaleDateString()}
                                    </div>
                                </div>

                                <div className="mt-auto pt-4 border-t border-gray-50 flex items-center gap-3">
                                    <Link href={`/jobs/${job._id}`} className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold py-3 rounded-xl transition-colors border border-gray-100 text-sm flex items-center justify-center">
                                        <ExternalLink className="w-4 h-4 mr-2" /> View Listing
                                    </Link>
                                    <Link href={`/company/applicants/${job._id}`} className="flex-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold py-3 rounded-xl transition-colors border border-indigo-100 text-sm flex items-center justify-center">
                                        <Users className="w-4 h-4 mr-2" /> Applicants
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
