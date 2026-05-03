"use client";

import { useState } from "react";
import { registerAction } from "@/lib/actions";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { UserPlus, User, Building2, Mail, Lock, UserCircle, Briefcase, MapPin, AlignLeft, GraduationCap } from "lucide-react";

export default function Register() {
    const [role, setRole] = useState("seeker");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setError("");
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        data.role = role;

        try {
            if (role === 'seeker' && data.skills) {
                data.skills = data.skills.split(',').map(s => s.trim());
            }
            await registerAction(data);
            router.push(role === 'company' ? '/company/dashboard' : '/seeker/dashboard');
            router.refresh();
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    }

    return (
        <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden bg-gray-50">
            {/* Background elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none" />

            <div className="sm:mx-auto sm:w-full sm:max-w-xl relative z-10">
                <div className="flex justify-center mb-6 text-indigo-600">
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center border border-indigo-50 transform -rotate-3">
                        <UserPlus className="w-8 h-8 transform rotate-3" />
                    </div>
                </div>
                <h2 className="text-center text-4xl font-extrabold text-gray-900 tracking-tight">
                    Create your account
                </h2>
                <p className="mt-2 text-center text-sm text-gray-500 font-medium">
                    Join thousands of professionals and top companies
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl relative z-10">
                <div className="bg-white/80 backdrop-blur-xl py-10 px-4 shadow-2xl sm:rounded-3xl sm:px-12 border border-white">
                    <form className="space-y-6" onSubmit={handleSubmit}>

                        {/* Role Selector */}
                        <div className="space-y-3">
                            <label className="block text-sm font-bold text-gray-700 ml-1">I am a...</label>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setRole("seeker")}
                                    className={`relative flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${role === 'seeker' ? 'border-indigo-600 bg-indigo-50/50 shadow-md shadow-indigo-500/10' : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50 bg-white'}`}
                                >
                                    <User className={`w-8 h-8 mb-2 ${role === 'seeker' ? 'text-indigo-600' : 'text-gray-400'}`} />
                                    <span className={`font-bold ${role === 'seeker' ? 'text-indigo-700' : 'text-gray-600'}`}>Job Seeker</span>
                                    {role === 'seeker' && <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-indigo-600"></div>}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRole("company")}
                                    className={`relative flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${role === 'company' ? 'border-violet-600 bg-violet-50/50 shadow-md shadow-violet-500/10' : 'border-gray-200 hover:border-violet-300 hover:bg-gray-50 bg-white'}`}
                                >
                                    <Building2 className={`w-8 h-8 mb-2 ${role === 'company' ? 'text-violet-600' : 'text-gray-400'}`} />
                                    <span className={`font-bold ${role === 'company' ? 'text-violet-700' : 'text-gray-600'}`}>Employer</span>
                                    {role === 'company' && <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-violet-600"></div>}
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                            {/* General Fields */}
                            <div className="space-y-2 md:col-span-2">
                                <label className="block text-sm font-bold text-gray-700 ml-1">Full Name</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <UserCircle className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input name="name" type="text" required className="block w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all font-medium" placeholder="John Doe" />
                                </div>
                            </div>

                            <div className="space-y-2 md:col-span-2">
                                <label className="block text-sm font-bold text-gray-700 ml-1">Email address</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input name="email" type="email" required className="block w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all font-medium" placeholder="you@example.com" />
                                </div>
                            </div>

                            <div className="space-y-2 md:col-span-2">
                                <label className="block text-sm font-bold text-gray-700 ml-1">Password</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input name="password" type="password" required className="block w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all font-medium" placeholder="••••••••" />
                                </div>
                            </div>

                            {/* Seeker Specific Fields */}
                            {role === 'seeker' && (
                                <>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="block text-sm font-bold text-gray-700 ml-1">Skills <span className="text-indigo-500 font-normal italic text-xs ml-1">Comma separated</span></label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                <Briefcase className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <input name="skills" type="text" placeholder="React, Node.js, Design..." className="block w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all font-medium" />
                                        </div>
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="block text-sm font-bold text-gray-700 ml-1">Highest Education</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                <GraduationCap className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <input name="education" type="text" placeholder="e.g. BSc Computer Science" className="block w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all font-medium" />
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Company Specific Fields */}
                            {role === 'company' && (
                                <>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="block text-sm font-bold text-gray-700 ml-1">Company Registered Name</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                <Building2 className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <input name="companyName" type="text" className="block w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-violet-500/20 focus:border-violet-500 focus:bg-white transition-all font-medium" placeholder="Acme Corp" />
                                        </div>
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="block text-sm font-bold text-gray-700 ml-1">Headquarters Location</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                <MapPin className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <input name="location" type="text" className="block w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-violet-500/20 focus:border-violet-500 focus:bg-white transition-all font-medium" placeholder="San Francisco, CA" />
                                        </div>
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="block text-sm font-bold text-gray-700 ml-1">Company Overview</label>
                                        <div className="relative">
                                            <div className="absolute top-4 left-0 pl-4 flex items-start pointer-events-none">
                                                <AlignLeft className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <textarea name="description" rows={3} placeholder="Describe your company culture and mission..." className="block w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-violet-500/20 focus:border-violet-500 focus:bg-white transition-all font-medium resize-y" />
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        {error && (
                            <div className="bg-red-50 text-red-500 text-sm font-medium p-4 rounded-xl border border-red-100 flex items-center">
                                <span className="mr-2">⚠️</span> {error}
                            </div>
                        )}

                        <div className="pt-2">
                            <button disabled={loading} type="submit" className={`w-full flex justify-center py-4 px-4 rounded-2xl text-base font-bold text-white transition-all shadow-lg hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0 ${role === 'seeker' ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 focus:ring-4 focus:ring-indigo-500/30 shadow-indigo-500/20 hover:shadow-indigo-500/40' : 'bg-gradient-to-r from-violet-600 to-violet-500 hover:from-violet-500 hover:to-violet-400 focus:ring-4 focus:ring-violet-500/30 shadow-violet-500/20 hover:shadow-violet-500/40'}`}>
                                {loading ? "Creating account..." : "Create Account"}
                            </button>
                        </div>
                    </form>

                    <div className="mt-8 pt-6 border-t border-gray-100 text-center text-sm font-medium text-gray-500">
                        Already have an account?{' '}
                        <Link href="/login" className={`${role === 'seeker' ? 'text-indigo-600 hover:text-indigo-500' : 'text-violet-600 hover:text-violet-500'} font-bold transition-colors`}>
                            Sign in here
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
