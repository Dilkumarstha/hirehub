"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { loginAction } from "@/lib/actions";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogIn, Mail, Lock, User, Briefcase, Building2 } from "lucide-react";

const roles = [
    { key: "seeker", label: "Seeker", icon: User },
    { key: "employee", label: "Employee", icon: Briefcase },
    { key: "company", label: "Owner", icon: Building2 },
];

export default function Login() {
    const [selectedRole, setSelectedRole] = useState("seeker");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setError("");
        const formData = new FormData(e.target);
        const { email, password } = Object.fromEntries(formData.entries());

        try {
            const res = await loginAction(email, password, selectedRole);

            // Redirect based on role
            if (res.role === 'seeker') {
                router.push('/seeker/dashboard');
            } else {
                router.push('/company/dashboard');
            }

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

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="sm:mx-auto sm:w-full sm:max-w-md relative z-10"
            >
                <div className="flex justify-center mb-6">
                    <motion.div
                        key={selectedRole}
                        initial={{ rotate: -8, scale: 0.9 }}
                        animate={{ rotate: 3, scale: 1 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center border border-indigo-50"
                    >
                        {selectedRole === "seeker" && <User className="w-8 h-8 text-indigo-600" />}
                        {selectedRole === "employee" && <Briefcase className="w-8 h-8 text-indigo-600" />}
                        {selectedRole === "company" && <Building2 className="w-8 h-8 text-indigo-600" />}
                    </motion.div>
                </div>
                <h2 className="text-center text-4xl font-extrabold text-gray-900 tracking-tight">
                    Welcome back
                </h2>
                <AnimatePresence mode="wait">
                    <motion.p
                        key={selectedRole}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="mt-2 text-center text-sm text-gray-500 font-medium"
                    >
                        Log in as a {selectedRole} to continue
                    </motion.p>
                </AnimatePresence>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10"
            >
                <div className="bg-white/80 backdrop-blur-xl py-10 px-4 shadow-2xl sm:rounded-3xl sm:px-10 border border-white">

                    {/* Role Selector with layoutId animation */}
                    <div className="mb-8 p-1.5 bg-gray-100 rounded-2xl flex relative">
                        {roles.map((role) => {
                            const Icon = role.icon;
                            const isActive = selectedRole === role.key;
                            return (
                                <button
                                    key={role.key}
                                    onClick={() => setSelectedRole(role.key)}
                                    className="flex-1 relative z-10 flex items-center justify-center gap-2 py-2.5 text-xs font-bold transition-colors"
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="roleIndicator"
                                            className="absolute inset-0 bg-white rounded-xl shadow-md"
                                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                        />
                                    )}
                                    <motion.span
                                        animate={{ scale: isActive ? 1.15 : 1 }}
                                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                        className={`relative z-10 flex items-center gap-2 ${isActive ? 'text-indigo-600' : 'text-gray-500'}`}
                                    >
                                        <Icon className="w-3.5 h-3.5" /> {role.label}
                                    </motion.span>
                                </button>
                            );
                        })}
                    </div>

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-gray-700 ml-1">Email address</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-gray-400" />
                                </div>
                                <input name="email" type="email" required className="block w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all font-medium" placeholder="you@example.com" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-gray-700 ml-1">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-gray-400" />
                                </div>
                                <input name="password" type="password" required className="block w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all font-medium" placeholder="••••••••" />
                            </div>
                        </div>

                        {error && (
                            <div className="bg-red-50 text-red-500 text-sm font-medium p-4 rounded-xl border border-red-100 flex items-center">
                                <span className="mr-2">⚠️</span> {error}
                            </div>
                        )}

                        <div>
                            <motion.button
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.97 }}
                                disabled={loading}
                                type="submit"
                                className="w-full flex justify-center py-4 px-4 rounded-2xl text-base font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/30 shadow-lg shadow-indigo-500/20 transition-all disabled:opacity-70 uppercase tracking-wide"
                            >
                                {loading ? "Signing in..." : `Sign in as ${selectedRole}`}
                            </motion.button>
                        </div>
                    </form>


                    <div className="mt-8 pt-6 border-t border-gray-100 text-center text-sm font-medium text-gray-500">
                        Don't have an account?{' '}
                        <Link href="/register" className="text-indigo-600 hover:text-indigo-500 font-bold transition-colors">
                            Create one now
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
