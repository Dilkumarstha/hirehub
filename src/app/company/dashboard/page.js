import { getCompanyJobsAction, deleteJobAction, getCompanyEmployeesAction, getMyCompanyInfoAction } from "@/lib/actions";
import { getAuth } from "@/lib/auth";
import Link from "next/link";
import { PlusCircle, Users, ExternalLink, Calendar, MapPin, Building2, Briefcase, Edit, Timer, UserCheck, BadgeCheck } from "lucide-react";
import DeleteJobButton from "@/components/DeleteJobButton";
import TeamManager from "@/components/TeamManager";
import { AnimatedHeader, AnimatedList, AnimatedItem, AnimatedSection } from "@/components/PageAnimations";

export default async function CompanyDashboard() {
    const jobs = await getCompanyJobsAction();
    const auth = await getAuth();
    const isOwner = auth?.role === 'company';

    // Fetch relevant data in parallel
    const [employees, companyInfo] = await Promise.all([
        isOwner ? getCompanyEmployeesAction() : Promise.resolve([]),
        !isOwner ? getMyCompanyInfoAction() : Promise.resolve(null),
    ]);

    return (
        <div className="bg-gray-50 min-h-screen pb-12">
            <AnimatedHeader className="bg-white border-b border-gray-200 py-10 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:justify-between md:items-end gap-6">
                    <div>
                        <span className="text-sm font-semibold tracking-wider text-blue-600 uppercase mb-2 block">
                            Employer Portal
                        </span>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2">Company Dashboard</h1>
                        <p className="text-gray-600 text-lg">Manage your active job postings and applicants.</p>
                    </div>
                    <Link href="/company/jobs/create" className="inline-flex items-center justify-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors whitespace-nowrap shadow-sm">
                        <PlusCircle className="mr-2 w-5 h-5" />
                        Post New Job
                    </Link>
                </div>
            </AnimatedHeader>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">

                {/* Employee Identity Card — only visible to employees */}
                {!isOwner && companyInfo && (
                    <AnimatedSection className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl p-6 shadow-lg">
                        <p className="text-violet-200 text-xs font-bold uppercase tracking-widest mb-4">Your Employment Details</p>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                            {/* Company Logo */}
                            <div className="w-16 h-16 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center shrink-0 overflow-hidden">
                                {companyInfo.companyPic ? (
                                    <img src={companyInfo.companyPic} alt={companyInfo.companyName} className="w-full h-full object-cover" />
                                ) : (
                                    <Building2 className="w-8 h-8 text-white/80" />
                                )}
                            </div>

                            {/* Company Info */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <h2 className="text-xl font-extrabold text-white truncate">{companyInfo.companyName}</h2>
                                    <BadgeCheck className="w-5 h-5 text-violet-300 shrink-0" />
                                </div>
                                {companyInfo.companyLocation && (
                                    <div className="flex items-center gap-1.5 text-violet-200 text-sm mb-3">
                                        <MapPin className="w-3.5 h-3.5" />
                                        {companyInfo.companyLocation}
                                    </div>
                                )}
                            </div>

                            {/* Divider */}
                            <div className="hidden sm:block w-px h-14 bg-white/20"></div>

                            {/* My Details */}
                            <div className="shrink-0 text-right">
                                <div className="flex items-center gap-2 justify-end mb-1">
                                    <UserCheck className="w-4 h-4 text-violet-300" />
                                    <span className="text-white font-bold text-sm">{companyInfo.myName}</span>
                                </div>
                                <div className="inline-block bg-white/20 border border-white/30 text-white text-xs font-bold px-3 py-1 rounded-full mb-2">
                                    {companyInfo.myTitle || 'Employee'}
                                </div>
                                <Link href="/profile" className="flex items-center gap-1.5 justify-end text-[10px] font-black text-white/60 hover:text-white uppercase tracking-widest transition-colors">
                                    View Your Profile <ExternalLink className="w-2.5 h-2.5" />
                                </Link>
                            </div>
                        </div>
                    </AnimatedSection>
                )}

                {/* Jobs Grid */}
                {jobs.length === 0 ? (
                    <AnimatedSection className="bg-white rounded-lg border border-gray-200 p-16 text-center flex flex-col items-center">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center border border-gray-200 mb-4">
                            <Briefcase className="w-8 h-8 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No jobs posted yet</h3>
                        <p className="text-gray-500 max-w-md mx-auto mb-6">Create your first job listing to start receiving applications immediately.</p>
                        <Link href="/company/jobs/create" className="inline-flex items-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors">
                            Create First Listing
                        </Link>
                    </AnimatedSection>
                ) : (
                    <AnimatedList className="grid gap-6 md:grid-cols-2">
                        {jobs.map((job) => (
                            <AnimatedItem key={job._id} className="bg-white rounded-lg border border-gray-200 p-6 flex flex-col hover:border-blue-400 transition-colors relative">
                                <div className="absolute top-4 right-4 z-10 flex space-x-2">
                                    <Link href={`/company/jobs/edit/${job._id}`} title="Edit Job" className="text-gray-400 hover:text-blue-600 p-1.5 rounded-md hover:bg-gray-50 transition-colors">
                                        <Edit className="w-4 h-4" />
                                    </Link>
                                    <DeleteJobButton deleteAction={deleteJobAction.bind(null, job._id)} jobTitle={job.title} />
                                </div>

                                <div className="mb-4 pr-16">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                                        <Link href={`/jobs/${job._id}`} className="hover:text-blue-600 hover:underline">
                                            {job.title}
                                        </Link>
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded text-xs font-semibold">
                                            {job.jobType}
                                        </span>
                                    </div>

                                    {job.requiredSkills && job.requiredSkills.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 mt-3">
                                            {job.requiredSkills.slice(0, 4).map((skill, i) => (
                                                <span key={i} className="bg-blue-50/80 text-blue-700 px-2 py-0.5 rounded-md text-xs font-semibold border border-blue-100">
                                                    {skill}
                                                </span>
                                            ))}
                                            {job.requiredSkills.length > 4 && (
                                                <span className="bg-gray-50 text-gray-500 px-2 py-0.5 rounded-md text-xs font-semibold border border-gray-200">
                                                    +{job.requiredSkills.length - 4}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-2 mb-6 text-sm text-gray-600">
                                    <div className="flex items-center">
                                        <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                                        {job.location}
                                    </div>
                                    <div className="flex items-center">
                                        <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                                        Posted {new Date(job.createdAt).toLocaleDateString()}
                                    </div>
                                    {job.deadline && (() => {
                                        const dlDate = new Date(job.deadline);
                                        dlDate.setUTCHours(23, 59, 59, 999);
                                        const isExp = new Date() > dlDate;
                                        return (
                                            <div className={`flex items-center font-bold ${isExp ? 'text-red-500' : 'text-orange-600'}`}>
                                                <Timer className="w-4 h-4 mr-2" />
                                                Deadline: {new Date(job.deadline).toLocaleDateString()}
                                            </div>
                                        );
                                    })()}
                                </div>

                                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center gap-3">
                                    <Link href={`/jobs/${job._id}`} className="flex-1 bg-white hover:bg-gray-50 text-gray-700 font-medium py-2 rounded-md transition-colors border border-gray-200 text-sm flex items-center justify-center">
                                        <ExternalLink className="w-4 h-4 mr-2" /> View Listing
                                    </Link>
                                    <Link href={`/company/applicants/${job._id}`} className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium py-2 rounded-md transition-colors border border-blue-100 text-sm flex items-center justify-center">
                                        <Users className="w-4 h-4 mr-2" /> Applicants
                                    </Link>
                                </div>
                            </AnimatedItem>
                        ))}
                    </AnimatedList>
                )}

                {/* Team Management — only visible to company owner */}
                {isOwner && (
                    <TeamManager initialEmployees={employees} />
                )}
            </div>
        </div>
    );
}


