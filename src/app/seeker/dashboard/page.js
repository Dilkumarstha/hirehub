import { getSeekerApplicationsAction } from "@/lib/actions";
import Link from "next/link";
import { CheckCircle2, XCircle, Clock, Building2, CalendarDays, ExternalLink, BriefcaseBusiness, MailCheck, LayoutDashboard } from "lucide-react";
import { AnimatedHeader, AnimatedList, AnimatedItem, AnimatedSection } from "@/components/PageAnimations";

export default async function SeekerDashboard() {
    const applications = await getSeekerApplicationsAction();

    const getStatusTheme = (status) => {
        switch (status) {
            case 'approved': return {
                bg: "bg-green-100",
                text: "text-green-800",
                icon: <CheckCircle2 className="w-4 h-4 text-green-600" />,
                label: "Approved"
            };
            case 'rejected': return {
                bg: "bg-red-100",
                text: "text-red-800",
                icon: <XCircle className="w-4 h-4 text-red-600" />,
                label: "Rejected"
            };
            default: return {
                bg: "bg-yellow-100",
                text: "text-yellow-800",
                icon: <Clock className="w-4 h-4 text-yellow-600" />,
                label: "Pending"
            };
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen pb-12">
            <AnimatedHeader className="bg-white border-b border-gray-200 py-10 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <span className="text-sm font-semibold tracking-wider text-blue-600 uppercase mb-2 block">
                            Applicant Portal
                        </span>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2">My Applications</h1>
                        <p className="text-gray-600 text-lg">Track the status of your submitted job applications.</p>
                    </div>

                    <div className="flex flex-col items-center justify-center p-4 bg-gray-50 border border-gray-200 rounded-lg min-w-[120px]">
                        <span className="text-3xl font-black text-gray-900">{applications.length}</span>
                        <span className="text-sm text-gray-500 font-medium">Total Applied</span>
                    </div>
                </div>
            </AnimatedHeader>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
                {applications.length === 0 ? (
                    <AnimatedSection className="bg-white rounded-lg border border-gray-200 p-16 text-center flex flex-col items-center">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center border border-gray-200 mb-4">
                            <BriefcaseBusiness className="w-8 h-8 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No applications yet</h3>
                        <p className="text-gray-500 max-w-md mx-auto mb-6">You haven't submitted any job applications. Browse jobs to get started.</p>
                        <Link href="/" className="inline-flex items-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors">
                            Browse Jobs
                        </Link>
                    </AnimatedSection>
                ) : (
                    <AnimatedList className="space-y-4">
                        {applications.map((app) => {
                            const theme = getStatusTheme(app.status);
                            return (
                                <AnimatedItem key={app._id}>
                                    <div className="bg-white rounded-lg border border-gray-200 p-6 flex flex-col sm:flex-row sm:items-start gap-6 hover:border-blue-400 transition-colors">
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start mb-2">
                                                {app.jobId ? (
                                                    <h3 className="text-xl font-bold text-gray-900 hover:text-blue-600 hover:underline">
                                                        <Link href={`/jobs/${app.jobId._id}`}>{app.jobId.title}</Link>
                                                    </h3>
                                                ) : (
                                                    <h3 className="text-xl font-bold text-gray-400 italic">Position Relisted/Deleted</h3>
                                                )}
                                            </div>

                                            <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                                                <div className="flex items-center font-medium">
                                                    <Building2 className="w-4 h-4 mr-1.5 text-gray-400" />
                                                    {app.jobId?.companyId?.companyName || 'Classified Employer'}
                                                </div>
                                                <div className="flex items-center">
                                                    <CalendarDays className="w-4 h-4 mr-1.5 text-gray-400" />
                                                    Applied {new Date(app.createdAt).toLocaleDateString()}
                                                </div>
                                            </div>

                                            {app.interviewMessage && (
                                                <div className="bg-gray-50 border border-gray-200 rounded-md p-4 mt-2">
                                                    <span className="block text-xs font-bold text-gray-500 uppercase mb-1">Employer Note</span>
                                                    <p className="text-gray-800 text-sm">
                                                        "{app.interviewMessage}"
                                                    </p>
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex flex-col items-start sm:items-end gap-3 shrink-0 sm:w-48">
                                            <div className={`inline-flex items-center px-3 py-1.5 rounded text-sm font-semibold ${theme.bg} ${theme.text}`}>
                                                {theme.icon}
                                                <span className="ml-1.5">{theme.label}</span>
                                            </div>

                                            {app.status === 'rejected' && app.jobId && (
                                                <Link href={`/jobs/${app.jobId._id}`} className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
                                                    Reapply for this role &rarr;
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                </AnimatedItem>
                            );
                        })}
                    </AnimatedList>
                )}
            </div>
        </div>
    );
}
