import Link from "next/link";
import { Briefcase } from "lucide-react";
import { getUserProfileAction } from "@/lib/actions";
import ProfileDropdown from "./ProfileDropdown";

export default async function Navbar() {
    const user = await getUserProfileAction();

    return (
        <nav className="sticky top-0 z-[100] px-4 py-4 pointer-events-none">
            <div className="max-w-7xl mx-auto glass rounded-huge shadow-glass px-6 sm:px-8 pointer-events-auto border border-white/50 ring-1 ring-black/5">
                <div className="flex justify-between items-center h-16 sm:h-20">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center gap-3 group transition-all">
                            <div className="bg-gradient-to-br from-primary to-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                                <Briefcase className="w-5 h-5 sm:w-6 sm:h-6" />
                            </div>
                            <span className="font-black text-xl sm:text-2xl text-gray-900 tracking-tightest">
                                Hire<span className="text-primary">Hub</span>
                            </span>
                        </Link>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-8">
                        <div className="hidden md:flex items-center space-x-8">
                            {user?.role === 'seeker' && (
                                <>
                                    <Link href="/" className="text-sm font-black uppercase tracking-widest text-gray-400 hover:text-primary transition-all">
                                        Exploration
                                    </Link>
                                    <Link href="/seeker/saved-jobs" className="text-sm font-black uppercase tracking-widest text-gray-400 hover:text-primary transition-all">
                                        Saved
                                    </Link>
                                </>
                            )}
                            {(user?.role === 'company' || user?.role === 'employee') && (
                                <Link href="/company/dashboard" className="text-sm font-black uppercase tracking-widest text-gray-400 hover:text-primary transition-all">
                                    Control Panel
                                </Link>
                            )}
                        </div>

                        <div className="flex items-center gap-4 pl-4 border-l border-gray-100">
                            {user ? (
                                <ProfileDropdown user={user} />
                            ) : (
                                <>
                                    <Link href="/login" className="text-sm font-black uppercase tracking-widest text-gray-400 hover:text-gray-900 hidden sm:block transition-all">
                                        Log In
                                    </Link>
                                    <Link href="/register" className="inline-flex items-center justify-center px-6 py-3 text-xs font-black uppercase tracking-widest rounded-button text-white bg-primary hover:bg-indigo-600 transition-all shadow-lg shadow-primary/25 active:scale-95">
                                        Join Pulse
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
