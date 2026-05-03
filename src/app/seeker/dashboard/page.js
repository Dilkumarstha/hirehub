import { getSeekerApplicationsAction } from "@/lib/actions";
import Link from "next/link";
import { CheckCircle2, XCircle, Clock, Building2, CalendarDays, ExternalLink, BriefcaseBusiness, MailCheck, LayoutDashboard } from "lucide-react";

export default async function SeekerDashboard() {
    const applications = await getSeekerApplicationsAction();

    const getStatusTheme = (status) => {
        switch (status) {
            case 'approved': return {
                bg: "bg-emerald-500/10",
                border: "border-emerald-500/20",
                text: "text-emerald-500",
                icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />,
                label: "Approved & Proceeding"
            };
            case 'rejected': return {
                bg: "bg-rose-500/10",
                border: "border-rose-500/20",
                text: "text-rose-500",
                icon: <XCircle className="w-5 h-5 text-rose-500" />,
                label: "Application Rejected"
            };
            default: return {
                bg: "bg-amber-500/10",
                border: "border-amber-500/20",
                text: "text-amber-500",
                icon: <Clock className="w-5 h-5 text-amber-500 animate-pulse" />,
                label: "Pending Review"
            };
        }
    };

    return (
        <div className="bg-[#f8fafc] min-h-screen pb-24 font-sans selection:bg-indigo-500/30">
            {/* Ultra Premium Header */}
            <div className="relative overflow-hidden bg-white border-b border-gray-100">
                <div className="absolute top-0 left-1/4 w-[40rem] h-[40rem] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2" />
                <div className="absolute top-0 right-1/4 w-[30rem] h-[30rem] bg-violet-500/5 rounded-full blur-[80px] pointer-events-none -translate-y-1/3" />

                <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-16 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-indigo-50 rounded-2xl border border-indigo-100">
                                <LayoutDashboard className="w-6 h-6 text-indigo-600" />
                            </div>
                            <span className="text-sm font-bold tracking-widest uppercase text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                                Applicant Portal
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight leading-none mb-4">
                            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Applications</span>
                        </h1>
                        <p className="text-lg text-gray-500 font-medium max-w-xl">
                            Track the real-time status of your career hunts and communicate with potential employers seamlessly.
                        </p>
                    </div>

                    <div className="flex items-center gap-4 bg-white p-2 border border-gray-100 rounded-3xl shadow-xl shadow-indigo-100/50">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white text-2xl font-black shadow-inner">
                            {applications.length}
                        </div>
                        <div className="pr-6">
                            <p className="text-xs font-bold text-gray-400 tracking-wider uppercase mb-0.5">Total</p>
                            <p className="text-lg font-bold text-gray-900 leading-none">Submitted</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Dashboard Workspace */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-12 relative z-20">
                {applications.length === 0 ? (
                    <div className="bg-white rounded-[2.5rem] border border-gray-100 p-20 shadow-2xl shadow-gray-200/50 text-center flex flex-col items-center max-w-3xl mx-auto">
                        <div className="relative mb-8">
                            <div className="absolute inset-0 bg-indigo-400 blur-2xl opacity-20 rounded-full" />
                            <div className="w-32 h-32 bg-gradient-to-tr from-indigo-50 to-white rounded-full flex items-center justify-center border-4 border-white shadow-xl relative z-10">
                                <BriefcaseBusiness className="w-14 h-14 text-indigo-500" />
                            </div>
                        </div>
                        <h3 className="text-3xl font-black text-gray-900 mb-4 tracking-tight">Your Pipeline is Empty</h3>
                        <p className="text-lg text-gray-500 font-medium mb-10 max-w-lg leading-relaxed">
                            You haven't submitted any job applications yet. Your next massive career jump is waiting exactly one click away.
                        </p>
                        <Link href="/" className="group flex items-center justify-center px-10 py-5 bg-gray-900 hover:bg-gray-800 text-white font-bold text-lg rounded-2xl transition-all shadow-xl hover:shadow-2xl hover:shadow-gray-900/20 hover:-translate-y-1">
                            Start Browsing Roles
                            <ExternalLink className="w-5 h-5 ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                        {applications.map((app) => {
                            const theme = getStatusTheme(app.status);
                            return (
                                <div key={app._id} className="group bg-white rounded-[2rem] border border-gray-100 p-8 shadow-lg hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 relative overflow-hidden flex flex-col">
                                    {/* Hover Glow Effect */}
                                    <div className="absolute -top-32 -right-32 w-64 h-64 bg-indigo-500 opacity-0 group-hover:opacity-5 rounded-full blur-[80px] transition-opacity duration-700 pointer-events-none" />

                                    {/* Top Section: Job Info + Status */}
                                    <div className="flex justify-between items-start mb-8 gap-6 relative z-10">
                                        <div className="flex-1">
                                            {app.jobId ? (
                                                <Link href={`/jobs/${app.jobId._id}`} className="inline-block text-2xl font-black text-gray-900 hover:text-indigo-600 transition-colors mb-2 leading-tight">
                                                    {app.jobId.title}
                                                </Link>
                                            ) : (
                                                <span className="inline-block text-2xl font-black text-gray-300 italic mb-2 leading-tight">Position Relisted/Deleted</span>
                                            )}
                                            <div className="flex items-center text-gray-500 font-semibold">
                                                <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center mr-3">
                                                    <Building2 className="w-4 h-4 text-gray-400" />
                                                </div>
                                                {app.jobId?.companyId?.companyName || 'Classified Employer'}
                                            </div>
                                        </div>
                                        <div className={`flex items-center px-4 py-2.5 rounded-2xl border backdrop-blur-md shrink-0 ${theme.bg} ${theme.border}`}>
                                            {theme.icon}
                                            <span className={`ml-2 text-xs font-black uppercase tracking-widest ${theme.text}`}>
                                                {theme.label}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Middle Section: Metadata */}
                                    <div className="flex flex-wrap gap-3 mb-8 relative z-10">
                                        <div className="flex items-center bg-gray-50 text-gray-600 text-sm font-semibold px-4 py-2.5 rounded-xl border border-gray-100">
                                            <CalendarDays className="w-4 h-4 mr-2.5 text-indigo-400" />
                                            Applied {new Date(app.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                                        </div>

                                        {app.status === 'rejected' && app.jobId && (
                                            <Link href={`/jobs/${app.jobId._id}`} className="flex items-center bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-md shadow-indigo-600/20 transition-all hover:-translate-y-0.5">
                                                Try Reactivating Application →
                                            </Link>
                                        )}
                                    </div>

                                    {/* Bottom Section: Message or Placeholder */}
                                    <div className="mt-auto relative z-10">
                                        {app.interviewMessage ? (
                                            <div className="bg-gray-50 border border-gray-100 rounded-3xl p-6 relative">
                                                <div className="absolute -top-4 -left-4 w-12 h-12 bg-white rounded-2xl shadow-xl border border-gray-100 flex items-center justify-center rotate-12 group-hover:rotate-0 transition-transform duration-500">
                                                    <MailCheck className={`w-6 h-6 ${app.status === 'approved' ? 'text-emerald-500' : app.status === 'rejected' ? 'text-rose-500' : 'text-indigo-500'}`} />
                                                </div>
                                                <div className="pl-6">
                                                    <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Employer Note</span>
                                                    <p className="text-gray-700 font-medium leading-relaxed">
                                                        "{app.interviewMessage}"
                                                    </p>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="h-24 bg-gray-50/50 border border-dashed border-gray-200 rounded-3xl flex items-center justify-center text-gray-400 font-medium text-sm">
                                                Application under review...
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
