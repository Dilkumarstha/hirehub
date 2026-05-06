"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { User, Settings, LogOut, ChevronDown, LayoutDashboard, UserCircle } from "lucide-react";
import { logoutAction } from "@/lib/actions";

export default function ProfileDropdown({ user }) {
    const [isOpen, setIsOpen] = useState(false);

    const menuVariants = {
        hidden: {
            opacity: 0,
            y: 10,
            scale: 0.95,
            transition: { duration: 0.2, ease: "easeIn" }
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                type: "spring",
                stiffness: 300,
                damping: 24
            }
        }
    };

    const itemVariants = {
        hidden: { x: -10, opacity: 0 },
        visible: i => ({
            x: 0,
            opacity: 1,
            transition: {
                delay: i * 0.05,
                duration: 0.3
            }
        })
    };

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-3 p-1 pr-3 rounded-full hover:bg-gray-50 transition-all border border-transparent hover:border-gray-100 group"
            >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center text-white font-black shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform overflow-hidden border-2 border-white">
                    {user?.profilePic ? (
                        <img src={user.profilePic} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                        <User className="w-5 h-5" />
                    )}
                </div>
                <div className="hidden sm:block text-left">
                    <p className="text-xs font-black text-gray-900 leading-none mb-1">{user?.name || "Member"}</p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{user?.role}</p>
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop for closing */}
                        <div
                            className="fixed inset-0 z-40"
                            onClick={() => setIsOpen(false)}
                        />

                        <motion.div
                            variants={menuVariants}
                            initial="hidden"
                            animate="visible"
                            exit="hidden"
                            className="absolute right-0 mt-3 w-64 bg-white/90 backdrop-blur-xl rounded-3xl shadow-premium border border-white z-50 overflow-hidden"
                        >
                            <div className="p-5 border-b border-gray-100 bg-gray-50/50">
                                <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Signed in as</p>
                                <p className="text-sm font-black text-gray-900 truncate">{user?.email}</p>
                            </div>

                            <div className="p-2">
                                {[
                                    {
                                        label: 'Dashboard',
                                        href: user?.role === 'seeker' ? '/seeker/dashboard' : '/company/dashboard',
                                        icon: LayoutDashboard
                                    },
                                    {
                                        label: 'Profile',
                                        href: '/profile',
                                        icon: UserCircle
                                    },
                                    {
                                        label: 'Public View',
                                        href: user?.role === 'seeker' ? `/seeker/${user._id}` : `/company/${user._id}`,
                                        icon: User
                                    }
                                ].map((item, i) => (
                                    <motion.div key={item.label} custom={i} variants={itemVariants}>
                                        <Link
                                            href={item.href}
                                            onClick={() => setIsOpen(false)}
                                            className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold text-gray-600 hover:text-primary hover:bg-soft transition-all group"
                                        >
                                            <item.icon className="w-4 h-4 text-gray-400 group-hover:text-primary transition-colors" />
                                            {item.label}
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="p-2 border-t border-gray-100">
                                <motion.button
                                    onClick={() => logoutAction()}
                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all group"
                                >
                                    <LogOut className="w-4 h-4 text-red-300 group-hover:text-red-500 transition-colors" />
                                    Sign Out
                                </motion.button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
