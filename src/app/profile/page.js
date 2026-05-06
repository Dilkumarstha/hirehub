import { getUserProfileAction, getMyCompanyInfoAction } from "@/lib/actions";
import { User, Building2, MapPin, BadgeCheck, UserCheck, Mail, ShieldCheck, Briefcase } from "lucide-react";


import { redirect } from "next/navigation";
import ProfileForm from "@/components/ProfileForm";
import DeleteAccountButton from "@/components/DeleteAccountButton";
import Link from "next/link";


export default async function ProfilePage() {
    const user = await getUserProfileAction();

    if (!user) {
        redirect("/login");
    }

    const isSeeker = user.role === 'seeker';
    const isEmployee = user.role === 'employee';

    // Fetch company info in parallel only if needed
    const companyInfo = isEmployee ? await getMyCompanyInfoAction() : null;

    // Label for the role badge
    const roleLabel = isSeeker ? 'Candidate Profile' : isEmployee ? 'Employee Profile' : 'Employer Profile';

    return (
        <div className="bg-gray-50 min-h-screen pb-12">
            <div className="bg-white border-b border-gray-200 pt-12 pb-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto flex items-center gap-6">
                    <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200 overflow-hidden shrink-0 shadow-sm">
                        {user.profilePic ? (
                            <img src={user.profilePic} alt={user.name} className="w-full h-full object-cover" />
                        ) : (
                            <span className="text-gray-500 font-bold text-3xl uppercase">
                                {user.name ? user.name.charAt(0) : (isSeeker ? <User className="w-8 h-8" /> : <Building2 className="w-8 h-8" />)}
                            </span>
                        )}
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-[10px] font-black uppercase tracking-widest border border-indigo-100 shadow-sm">
                                {roleLabel}
                            </div>
                            {user.role === 'company' && (
                                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-700 rounded-lg text-[10px] font-black uppercase tracking-widest border border-amber-100 shadow-sm">
                                    <BadgeCheck className="w-3 h-3" /> Company Owner
                                </div>
                            )}
                        </div>

                        <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight leading-tight">
                            {user.role === 'company' ? (user.companyName && user.companyName !== '' ? user.companyName : user.name) : user.name}
                        </h1>

                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2">
                            {user.role === 'company' && user.companyName && (
                                <p className="text-gray-600 font-bold text-sm flex items-center gap-1.5 bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100">
                                    <UserCheck className="w-4 h-4 text-gray-400" /> {user.name}
                                    <span className="text-gray-400 font-normal ml-0.5">(Administrator)</span>
                                </p>
                            )}
                            {user.role === 'employee' && (
                                <p className="text-gray-600 font-bold text-sm flex items-center gap-1.5 bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100">
                                    <Briefcase className="w-4 h-4 text-violet-400" /> {user.employeeRole || 'Employee'}
                                </p>
                            )}
                            <p className="text-gray-500 font-medium text-sm flex items-center gap-1.5">
                                <Mail className="w-4 h-4 text-gray-400" /> {user.email}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-5">

                {/* Employee Company Info Banner */}
                {isEmployee && companyInfo && (
                    <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4 shadow-md">
                        {/* Icon */}
                        <div className="w-12 h-12 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center shrink-0 overflow-hidden">
                            {companyInfo.companyPic ? (
                                <img src={companyInfo.companyPic} alt={companyInfo.companyName} className="w-full h-full object-cover" />
                            ) : (
                                <Building2 className="w-6 h-6 text-white/80" />
                            )}
                        </div>

                        {/* Company details */}
                        <div className="flex-1 min-w-0">
                            <p className="text-violet-200 text-xs font-bold uppercase tracking-widest mb-0.5">Employed at</p>
                            <div className="flex items-center gap-2">
                                <Link href={`/company/${companyInfo.companyId}`} className="text-white font-extrabold text-lg hover:underline truncate">
                                    {companyInfo.companyName}
                                </Link>
                                <BadgeCheck className="w-5 h-5 text-violet-300 shrink-0" />
                            </div>
                            {companyInfo.companyLocation && (
                                <div className="flex items-center gap-1.5 text-violet-200 text-xs mt-0.5">
                                    <MapPin className="w-3 h-3" />
                                    {companyInfo.companyLocation}
                                </div>
                            )}
                        </div>

                        {/* Divider */}
                        <div className="hidden sm:block w-px h-12 bg-white/20"></div>

                        {/* My designation */}
                        <div className="shrink-0 text-right">
                            <p className="text-violet-200 text-xs font-bold uppercase tracking-widest mb-1">Your Role</p>
                            <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 text-white text-sm font-bold px-3 py-1.5 rounded-full">
                                <UserCheck className="w-3.5 h-3.5 text-violet-300" />
                                {companyInfo.myTitle || 'Employee'}
                            </div>
                        </div>
                    </div>
                )}

                <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="p-6 md:p-10">
                        {isEmployee ? (
                            /* Employees only need basic info — show a simple read-only info block */
                            <div className="space-y-8">
                                <div className="flex items-center gap-3 p-4 bg-violet-50 border border-violet-100 rounded-2xl">
                                    <ShieldCheck className="w-5 h-5 text-violet-600" />
                                    <div>
                                        <h2 className="text-sm font-bold text-violet-900">Verified Employment Account</h2>
                                        <p className="text-xs text-violet-700/80 mt-0.5">Your profile is managed by your company administrator. Contact them for identity changes.</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-1.5">
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Full Identity Name</label>
                                        <div className="px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 font-bold flex items-center gap-3">
                                            <User className="w-4 h-4 text-gray-400" />
                                            {user.name}
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Company Email</label>
                                        <div className="px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 font-bold flex items-center gap-3">
                                            <Mail className="w-4 h-4 text-gray-400" />
                                            {user.email}
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Assigned Designation</label>
                                        <div className="px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 font-bold flex items-center gap-3">
                                            <Briefcase className="w-4 h-4 text-gray-400" />
                                            {user.employeeRole || 'General Employee'}
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Parent Organization</label>
                                        <div className="px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl text-gray-900 font-extrabold flex items-center gap-3">
                                            <Building2 className="w-4 h-4 text-gray-400" />
                                            {companyInfo?.companyName || '—'}
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-8 border-t border-gray-100 flex items-center gap-4">
                                    <Link href="/company/dashboard" className="px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-2xl text-sm transition-all shadow-lg shadow-violet-500/20 active:scale-[0.98]">
                                        Back to Dashboard
                                    </Link>
                                    <div className="text-xs text-gray-400 font-bold uppercase tracking-widest">
                                        Member Since {new Date(user.createdAt).getFullYear()}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <ProfileForm isSeeker={isSeeker} user={user} />
                        )}
                    </div>
                </div>

                {/* Danger Zone */}
                <div className="bg-white rounded-lg border border-red-100 shadow-sm overflow-hidden">
                    <div className="p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">Danger Zone</h3>
                            <p className="text-gray-500 text-sm mt-1">Permanently delete your account and all associated data.</p>
                        </div>
                        <DeleteAccountButton role={user.role} />
                    </div>
                </div>
            </div>
        </div>

    );
}
