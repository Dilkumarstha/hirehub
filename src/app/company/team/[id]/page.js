import { getEmployeeProfileAction } from "@/lib/actions";
import { notFound, redirect } from "next/navigation";
import { User, Mail, Briefcase, Calendar, ShieldCheck, ArrowLeft, Building2, MapPin } from "lucide-react";
import Link from "next/link";

export default async function EmployeeProfilePage({ params }) {
    const p = await params;
    let employee;

    try {
        employee = await getEmployeeProfileAction(p.id);
    } catch (err) {
        // Probably unauthorized or forbidden
        console.error(err);
        return redirect("/profile");
    }

    if (!employee) return notFound();

    return (
        <div className="bg-gray-50 min-h-screen pb-12">
            <div className="bg-white border-b border-gray-200 pt-10 pb-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <Link href="/profile" className="inline-flex items-center text-sm font-bold text-violet-600 hover:text-violet-700 mb-8 gap-2 group">
                        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" /> Back to Team Manager
                    </Link>

                    <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                        <div className="w-32 h-32 bg-gradient-to-br from-violet-100 to-indigo-100 rounded-3xl flex items-center justify-center border-4 border-white shadow-xl shrink-0 overflow-hidden">
                            {employee.profilePic ? (
                                <img src={employee.profilePic} alt={employee.name} className="w-full h-full object-cover" />
                            ) : (
                                <span className="text-violet-700 font-black text-5xl uppercase">{employee.name.charAt(0)}</span>
                            )}
                        </div>

                        <div className="text-center md:text-left flex-1 min-w-0">
                            <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-3">
                                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-50 text-violet-700 rounded-lg text-[10px] font-black uppercase tracking-widest border border-violet-100 shadow-sm">
                                    <ShieldCheck className="w-3 h-3" /> Team Member
                                </div>
                                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-[10px] font-black uppercase tracking-widest border border-blue-100 shadow-sm">
                                    Portal Access Active
                                </div>
                            </div>

                            <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2 line-clamp-1">{employee.name}</h1>

                            <div className="flex flex-col sm:flex-row sm:items-center justify-center md:justify-start gap-3 sm:gap-6 mt-4">
                                <div className="flex items-center gap-2 text-gray-600 font-medium">
                                    <Mail className="w-4 h-4 text-gray-400" />
                                    {employee.email}
                                </div>
                                {employee.employeeRole && (
                                    <div className="flex items-center gap-2 text-gray-900 font-bold">
                                        <Briefcase className="w-4 h-4 text-violet-500" />
                                        {employee.employeeRole}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Main Stats */}
                    <div className="md:col-span-2 space-y-6">
                        <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm">
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <User className="w-5 h-5 text-violet-600" />
                                Employee Overview
                            </h2>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Date Joined</p>
                                    <div className="flex items-center gap-2 font-bold text-gray-900">
                                        <Calendar className="w-4 h-4 text-gray-400" />
                                        {new Date(employee.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' })}
                                    </div>
                                </div>

                                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Employment Status</p>
                                    <div className="flex items-center gap-2 font-bold text-green-600">
                                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                        Active Administrator
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 pt-8 border-t border-gray-100">
                                <h3 className="text-sm font-bold text-gray-900 mb-4">Permissions & Access</h3>
                                <div className="space-y-3">
                                    {[
                                        "Can post and edit job listings",
                                        "Can view and download applicant CVs",
                                        "Can update application statuses",
                                        "Can communicate with candidates"
                                    ].map((perm, i) => (
                                        <div key={i} className="flex items-center gap-3 text-sm text-gray-600 font-medium">
                                            <div className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                                            {perm}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
                            <h2 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-4">Security Details</h2>
                            <div className="space-y-4">
                                <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl">
                                    <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-1 italic">Note to Owner</p>
                                    <p className="text-xs text-amber-800 font-medium leading-relaxed">
                                        This employee has full administrative access to your company dashboard. Keep their credentials secure.
                                    </p>
                                </div>

                                <div className="flex items-center justify-between text-xs font-bold text-gray-400 px-1 pt-2">
                                    <span>ACCOUNT ID</span>
                                    <span className="font-mono text-[10px]">{employee._id.slice(-8).toUpperCase()}</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 shadow-xl text-white">
                            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mb-4 border border-white/10">
                                <Building2 className="w-5 h-5 text-violet-300" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">Company Link</h3>
                            <p className="text-gray-400 text-xs leading-relaxed mb-4">
                                This employee account is tethered to your company and cannot be transferred to another organization.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
