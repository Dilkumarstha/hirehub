"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { User, Settings, LogOut, Briefcase } from "lucide-react";
import { logoutAction } from "@/lib/actions";

export default function ProfileDropdown({ user }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : (user?.role === 'company' ? 'C' : 'S');

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 text-white font-bold text-lg shadow-md hover:shadow-lg transition-transform hover:scale-105"
            >
                {userInitial}
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl py-2 border border-gray-100 z-[100] overflow-hidden">
                    <div className="px-4 py-3 border-b border-gray-50 bg-gray-50/50">
                        <p className="text-sm font-bold text-gray-900 truncate">{user?.name || "User"}</p>
                        <p className="text-xs font-medium text-gray-500 capitalize">{user?.role} Account</p>
                    </div>

                    <div className="py-2">
                        {user.role === 'company' ? (
                            <Link
                                href="/company/dashboard"
                                onClick={() => setIsOpen(false)}
                                className="flex items-center px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                            >
                                <Briefcase className="w-4 h-4 mr-3" /> Dashboard
                            </Link>
                        ) : (
                            <Link
                                href="/seeker/dashboard"
                                onClick={() => setIsOpen(false)}
                                className="flex items-center px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                            >
                                <Briefcase className="w-4 h-4 mr-3" /> My Applications
                            </Link>
                        )}

                        <Link
                            href="/profile"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                        >
                            <Settings className="w-4 h-4 mr-3" /> Edit Profile
                        </Link>
                    </div>

                    <div className="border-t border-gray-50 py-1">
                        <form action={logoutAction}>
                            <button
                                type="submit"
                                className="flex w-full items-center px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                            >
                                <LogOut className="w-4 h-4 mr-3" /> Sign out
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
