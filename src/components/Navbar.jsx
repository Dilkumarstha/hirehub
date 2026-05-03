import Link from "next/link";
import { Briefcase } from "lucide-react";
import { getUserProfileAction } from "@/lib/actions";
import ProfileDropdown from "./ProfileDropdown";

export default async function Navbar() {
    const user = await getUserProfileAction();

    return (
        <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 transition-all">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="bg-gradient-to-tr from-indigo-600 to-violet-600 p-2.5 rounded-xl text-white shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
                                <Briefcase className="w-5 h-5" />
                            </div>
                            <span className="font-extrabold text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700">JobPortal</span>
                        </Link>
                    </div>
                    <div className="flex items-center space-x-6">
                        {user ? (
                            <>
                                {user.role === 'seeker' && (
                                    <>
                                        <Link href="/" className="text-sm font-bold text-gray-500 hover:text-indigo-600 transition-colors hidden sm:block">
                                            Find Jobs
                                        </Link>
                                        <Link href="/seeker/saved-jobs" className="text-sm font-bold text-gray-500 hover:text-indigo-600 transition-colors hidden sm:block">
                                            Saved
                                        </Link>
                                    </>
                                )}
                                <ProfileDropdown user={user} />
                            </>
                        ) : (
                            <>
                                <Link href="/login" className="text-sm font-bold text-gray-500 hover:text-indigo-600 transition-colors hidden sm:block">
                                    Login
                                </Link>
                                <Link href="/register" className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold rounded-xl text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 transition-all shadow-md shadow-indigo-200 hover:-translate-y-0.5 whitespace-nowrap">
                                    Sign up
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
