import { getUserProfileAction, updateUserProfileAction } from "@/lib/actions";
import { User, Building2, Settings, Sparkles, ChevronRight, Save } from "lucide-react";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
    const user = await getUserProfileAction();

    if (!user) {
        redirect("/login");
    }

    const isSeeker = user.role === 'seeker';

    return (
        <div className="bg-gray-50 min-h-[calc(100vh-4rem)] pb-20">
            {/* Header with Deep Modern Gradient */}
            <div className="relative bg-gradient-to-br from-blue-900 via-indigo-800 to-violet-900 text-white pt-16 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                    <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] rounded-full bg-violet-500/20 blur-[120px]" />
                </div>

                <div className="max-w-4xl mx-auto flex items-center gap-6 relative z-10">
                    <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center border border-white/20 shadow-xl overflow-hidden relative group">
                        <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <span className="text-white font-black text-5xl uppercase drop-shadow-md">
                            {user.name ? user.name.charAt(0) : (isSeeker ? <User className="w-12 h-12" /> : <Building2 className="w-12 h-12" />)}
                        </span>
                    </div>
                    <div>
                        <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-xs font-bold text-indigo-100 uppercase tracking-widest mb-2">
                            {isSeeker ? 'Candidate Profile' : 'Employer Profile'}
                        </div>
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight drop-shadow-sm">{user.name}</h1>
                        <p className="text-indigo-200 font-medium text-lg mt-1 group-hover:text-white transition-colors">{user.email}</p>
                    </div>
                </div>
            </div>

            {/* Main Form Content */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 -mt-16">
                <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 overflow-hidden">
                    <div className="p-8 md:p-12">
                        <form action={async (formData) => {
                            "use server";
                            await updateUserProfileAction(formData);
                        }} className="space-y-12">

                            {/* General Details Section */}
                            <div className="group relative">
                                <div className="absolute -inset-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-sm -z-10"></div>
                                <h3 className="text-xl font-bold text-gray-900 flex items-center mb-6">
                                    <div className="bg-indigo-100 text-indigo-600 p-2 rounded-xl mr-3 shadow-sm group-hover:shadow-indigo-200 transition-all"><Settings className="w-5 h-5" /></div>
                                    General Details
                                    <div className="ml-4 h-px bg-gray-100 flex-1"></div>
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                                    <div className="space-y-2">
                                        <label className="block text-sm font-bold text-gray-700 ml-1">Full Name</label>
                                        <input name="name" defaultValue={user.name} required className="w-full px-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all shadow-sm font-medium text-gray-800" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-sm font-bold text-gray-700 ml-1">Email <span className="text-gray-400 font-medium text-xs ml-2">(Read Only)</span></label>
                                        <input disabled value={user.email} className="w-full px-5 py-3.5 bg-gray-100/80 border border-gray-200 rounded-2xl text-gray-500 cursor-not-allowed font-medium" />
                                    </div>
                                </div>
                            </div>

                            {/* Seeker Specific section */}
                            {isSeeker && (
                                <div className="group relative">
                                    <div className="absolute -inset-2 bg-gradient-to-r from-indigo-50 to-violet-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-sm -z-10"></div>
                                    <h3 className="text-xl font-bold text-gray-900 flex items-center mb-6">
                                        <div className="bg-violet-100 text-violet-600 p-2 rounded-xl mr-3 shadow-sm group-hover:shadow-violet-200 transition-all"><Sparkles className="w-5 h-5" /></div>
                                        Professional Profile
                                        <div className="ml-4 h-px bg-gray-100 flex-1"></div>
                                    </h3>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-gray-700 ml-1">Current Designation</label>
                                            <input name="designation" placeholder="e.g. Senior Frontend Engineer" defaultValue={user.designation || ''} className="w-full px-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all shadow-sm font-medium text-gray-800" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-gray-700 ml-1">Highest Education</label>
                                            <input name="education" placeholder="e.g. BSc Computer Science" defaultValue={user.education || ''} className="w-full px-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all shadow-sm font-medium text-gray-800" />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-gray-700 ml-1">Skills <span className="text-indigo-500 font-normal italic text-xs ml-1">Comma separated</span></label>
                                            <input name="skills" placeholder="React, Node.js, Python..." defaultValue={user.skills ? user.skills.join(', ') : ''} className="w-full px-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all shadow-sm font-medium text-gray-800" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-gray-700 ml-1">Preferred Sectors <span className="text-indigo-500 font-normal italic text-xs ml-1">Comma separated</span></label>
                                            <input name="sectors" placeholder="Fintech, Healthcare, AI..." defaultValue={user.sectors ? user.sectors.join(', ') : ''} className="w-full px-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all shadow-sm font-medium text-gray-800" />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-gray-700 ml-1">Gender</label>
                                            <select name="gender" defaultValue={user.gender || ''} className="w-full px-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all shadow-sm font-medium text-gray-800 appearance-none">
                                                <option value="">Select Gender</option>
                                                <option value="Male">Male</option>
                                                <option value="Female">Female</option>
                                                <option value="Other">Other</option>
                                                <option value="Prefer not to say">Prefer not to say</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-gray-700 ml-1">Date of Birth</label>
                                            <input name="dateOfBirth" type="date" defaultValue={user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : ''} className="w-full px-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all shadow-sm font-medium text-gray-800" />
                                        </div>

                                        <div className="md:col-span-2 space-y-2">
                                            <label className="block text-sm font-bold text-gray-700 ml-1">About Me Summary</label>
                                            <textarea name="aboutMe" rows={5} placeholder="Tell recruiters what makes you unique..." defaultValue={user.aboutMe || ''} className="w-full px-5 py-4 bg-gray-50/50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all shadow-sm font-medium text-gray-800 resize-y" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Company Specific section */}
                            {!isSeeker && (
                                <div className="group relative">
                                    <div className="absolute -inset-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-sm -z-10"></div>
                                    <h3 className="text-xl font-bold text-gray-900 flex items-center mb-6">
                                        <div className="bg-indigo-100 text-indigo-600 p-2 rounded-xl mr-3 shadow-sm group-hover:shadow-indigo-200 transition-all"><Building2 className="w-5 h-5" /></div>
                                        Company Details
                                        <div className="ml-4 h-px bg-gray-100 flex-1"></div>
                                    </h3>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-gray-700 ml-1">Company Registered Name</label>
                                            <input name="companyName" defaultValue={user.companyName || ''} className="w-full px-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all shadow-sm font-medium text-gray-800" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-gray-700 ml-1">Primary Headquarters Location</label>
                                            <input name="location" defaultValue={user.location || ''} className="w-full px-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all shadow-sm font-medium text-gray-800" />
                                        </div>
                                        <div className="md:col-span-2 space-y-2">
                                            <label className="block text-sm font-bold text-gray-700 ml-1">Company Overview & Culture</label>
                                            <textarea name="description" rows={5} placeholder="Describe what makes your company a great place to work..." defaultValue={user.description || ''} className="w-full px-5 py-4 bg-gray-50/50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all shadow-sm font-medium text-gray-800 resize-y" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="pt-8 border-t border-gray-100 flex justify-end">
                                <button type="submit" className="group flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 transition-all hover:-translate-y-0.5 text-lg w-full md:w-auto justify-center">
                                    <Save className="w-5 h-5 flex-shrink-0" /> Save Profile Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
