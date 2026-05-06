import { getPublicCompanyAction } from "@/lib/actions";
import { notFound } from "next/navigation";
import { Building2, MapPin, Globe, ChevronLeft, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { cookies } from "next/headers";
import { getUserProfileAction } from "@/lib/actions";
import CompanyProfileView from "@/components/CompanyProfileView";

export default async function CompanyProfile({ params }) {
    const p = await params;
    const company = await getPublicCompanyAction(p.id);

    if (!company) return notFound();

    const cookieStore = await cookies();
    const authCookie = cookieStore.get("job_portal_auth")?.value;
    const auth = authCookie ? JSON.parse(authCookie) : null;
    const isSeeker = auth?.role === 'seeker';

    let savedJobsMap = new Set();
    if (isSeeker) {
        const userProfile = await getUserProfileAction();
        if (userProfile?.savedJobs) {
            savedJobsMap = new Set(userProfile.savedJobs.map(id => id.toString()));
        }
    }

    return (
        <div className="bg-slate-50/50 min-h-screen pb-20">
            {/* Elegant Header with Grainy Gradient Backdrop */}
            <div className="bg-white border-b border-gray-200 pt-16 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-50 rounded-full blur-3xl opacity-50"></div>

                <div className="max-w-4xl mx-auto relative">
                    <Link href="/" className="inline-flex items-center text-xs font-black uppercase tracking-widest text-gray-400 hover:text-indigo-600 mb-8 transition-colors group">
                        <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" /> Back to Explorations
                    </Link>

                    <div className="flex flex-col items-center sm:items-start sm:flex-row gap-8">
                        <div className="w-32 h-32 bg-white rounded-[2rem] flex items-center justify-center border-4 border-white shrink-0 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] relative group">
                            {company.profilePic ? (
                                <img src={company.profilePic} alt={company.companyName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            ) : (
                                <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                                    <span className="text-white font-black text-5xl uppercase">
                                        {company.companyName?.charAt(0)}
                                    </span>
                                </div>
                            )}
                        </div>

                        <div className="text-center sm:text-left flex-1 pt-2">
                            <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4 tracking-tight leading-tight">
                                {company.companyName}
                            </h1>
                            <div className="flex flex-wrap justify-center sm:justify-start gap-3">
                                {company.location && (
                                    <div className="inline-flex items-center text-gray-500 bg-gray-50 px-4 py-2 rounded-2xl border border-gray-100 text-xs font-black uppercase tracking-wider">
                                        <MapPin className="w-3.5 h-3.5 mr-2 text-indigo-400" /> {company.location}
                                    </div>
                                )}
                                {company.website && (
                                    <a
                                        href={company.website.startsWith('http') ? company.website : `https://${company.website}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center text-indigo-600 bg-indigo-50 px-4 py-2 rounded-2xl border border-indigo-100 text-xs font-black uppercase tracking-wider hover:bg-indigo-100 transition-all shadow-sm hover:shadow-indigo-500/10 active:scale-95"
                                    >
                                        <Globe className="w-3.5 h-3.5 mr-2" /> Digital Presence
                                    </a>
                                )}
                                {company.companyEmail && (
                                    <div className="inline-flex items-center text-gray-500 bg-gray-50 px-4 py-2 rounded-2xl border border-gray-100 text-xs font-black uppercase tracking-wider">
                                        <Mail className="w-3.5 h-3.5 mr-2 text-indigo-400" /> {company.companyEmail}
                                    </div>
                                )}
                                {company.companyPhone && (
                                    <div className="inline-flex items-center text-gray-500 bg-gray-50 px-4 py-2 rounded-2xl border border-gray-100 text-xs font-black uppercase tracking-wider">
                                        <Phone className="w-3.5 h-3.5 mr-2 text-indigo-400" /> {company.companyPhone}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Dynamic Content View */}
            <CompanyProfileView
                company={company}
                isSeeker={isSeeker}
                savedJobsMap={Array.from(savedJobsMap)}
            />
        </div>
    );
}
