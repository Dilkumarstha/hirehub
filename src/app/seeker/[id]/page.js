import { getPublicSeekerAction } from "@/lib/actions";
import { notFound } from "next/navigation";
import { UserCircle, Mail, Briefcase, GraduationCap, Download, Phone, Rocket, Trophy, BookOpen, Languages, Calendar, ExternalLink, Lightbulb } from "lucide-react";
import Link from "next/link";
import { AnimatedHeader, AnimatedSection } from "@/components/PageAnimations";

export default async function SeekerProfile({ params }) {
    const p = await params;
    const seeker = await getPublicSeekerAction(p.id);

    if (!seeker) return notFound();

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <AnimatedHeader className="bg-white border-b border-gray-200 pt-16 pb-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
                    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center border border-gray-200 mb-6 overflow-hidden shadow-sm">
                        {seeker.profilePic ? (
                            <img src={seeker.profilePic} alt={seeker.name} className="w-full h-full object-cover" />
                        ) : (
                            <span className="text-gray-500 font-bold text-4xl uppercase">
                                {seeker.name?.charAt(0) || <UserCircle className="w-12 h-12" />}
                            </span>
                        )}
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-1">{seeker.name}</h1>
                    <p className="text-lg text-gray-600 mt-1 font-medium">{seeker.designation || 'Job Seeker'}</p>
                    <div className="flex flex-wrap justify-center gap-3 mt-4">
                        <div className="flex items-center text-gray-600 bg-gray-50 px-4 py-2 rounded-md border border-gray-200 shadow-sm text-sm">
                            <Mail className="w-4 h-4 mr-2" /> {seeker.email}
                        </div>
                        {seeker.phone && (
                            <div className="flex items-center text-gray-600 bg-gray-50 px-4 py-2 rounded-md border border-gray-200 shadow-sm text-sm">
                                <Phone className="w-4 h-4 mr-2" /> {seeker.phone}
                            </div>
                        )}
                    </div>
                </div>
            </AnimatedHeader>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20 space-y-6">

                {/* About & General Info */}
                <AnimatedSection delay={0.1} className="bg-white rounded-3xl shadow-xl border border-gray-100 py-8 px-6 md:px-10">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center border-b pb-4"><UserCircle className="mr-2 w-6 h-6 text-indigo-500" /> About Me</h2>
                    <div className="prose max-w-none text-gray-600 leading-relaxed whitespace-pre-wrap mb-8">
                        {seeker.aboutMe || "No about information provided."}
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 pt-4 border-t border-gray-50">
                        <div>
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">General Details</h3>
                            <ul className="space-y-4">
                                {seeker.gender && (
                                    <li className="flex text-gray-700 items-start">
                                        <span className="w-24 shrink-0 font-medium text-gray-500 text-sm">Gender</span>
                                        <span className="font-semibold">{seeker.gender}</span>
                                    </li>
                                )}
                                {seeker.dateOfBirth && (
                                    <li className="flex text-gray-700 items-start">
                                        <span className="w-24 shrink-0 font-medium text-gray-500 text-sm">Born</span>
                                        <span className="font-semibold">{new Date(seeker.dateOfBirth).toLocaleDateString()}</span>
                                    </li>
                                )}
                                {!seeker.gender && !seeker.dateOfBirth && (
                                    <li className="text-gray-400 italic text-sm">Not specified</li>
                                )}
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Professional</h3>
                            <ul className="space-y-4">
                                {seeker.education && (
                                    <li className="flex text-gray-700 items-start">
                                        <span className="w-24 shrink-0 font-medium text-gray-500 text-sm flex items-center"><GraduationCap className="w-4 h-4 mr-1" /> Degree</span>
                                        <span className="font-semibold">{seeker.education}</span>
                                    </li>
                                )}
                                {seeker.sectors && seeker.sectors.length > 0 && (
                                    <li className="flex text-gray-700 items-start">
                                        <span className="w-24 shrink-0 font-medium text-gray-500 text-sm flex items-center"><Briefcase className="w-4 h-4 mr-1" /> Sectors</span>
                                        <span className="font-semibold">{seeker.sectors.join(', ')}</span>
                                    </li>
                                )}
                                {!seeker.education && (!seeker.sectors || seeker.sectors.length === 0) && (
                                    <li className="text-gray-400 italic text-sm">Not specified</li>
                                )}
                            </ul>
                        </div>
                    </div>
                </AnimatedSection>

                {/* Experience Section */}
                {seeker.experience && seeker.experience.length > 0 && (
                    <AnimatedSection delay={0.2} className="bg-white rounded-3xl shadow-xl border border-gray-100 py-8 px-6 md:px-10">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4 flex items-center"><Briefcase className="mr-2 w-6 h-6 text-indigo-500" /> Experience</h2>
                        <div className="space-y-8">
                            {seeker.experience.map((exp, idx) => (
                                <div key={idx} className="relative pl-8 before:absolute before:left-[11px] before:top-2 before:bottom-[-2rem] before:w-px before:bg-indigo-100 last:before:hidden">
                                    <div className="absolute w-6 h-6 bg-indigo-50 border-2 border-indigo-200 rounded-full left-0 top-0 flex items-center justify-center">
                                        <div className="w-2 h-2 bg-indigo-500 rounded-full" />
                                    </div>
                                    <h3 className="font-bold text-gray-900 text-xl">{exp.role}</h3>
                                    <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mt-1 mb-3">
                                        <span className="text-indigo-600 font-bold">{exp.company}</span>
                                        <span className="hidden sm:inline text-gray-300">•</span>
                                        <span className="flex items-center"><Calendar className="w-3.5 h-3.5 mr-1" /> {exp.duration}</span>
                                    </div>
                                    {exp.description && <p className="text-gray-600 text-sm whitespace-pre-wrap leading-relaxed">{exp.description}</p>}
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>
                )}

                {/* Projects Section */}
                {seeker.projects && seeker.projects.length > 0 && (
                    <AnimatedSection delay={0.3} className="bg-white rounded-3xl shadow-xl border border-gray-100 py-8 px-6 md:px-10">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4 flex items-center"><Rocket className="mr-2 w-6 h-6 text-indigo-500" /> Projects</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {seeker.projects.map((proj, idx) => (
                                <div key={idx} className="bg-gray-50 border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-shadow group">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-bold text-gray-900 text-lg group-hover:text-indigo-600 transition-colors">{proj.title}</h3>
                                        {proj.link && (
                                            <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noreferrer" className="text-indigo-500 hover:text-indigo-700 bg-indigo-50 p-2 rounded-xl">
                                                <ExternalLink className="w-4 h-4" />
                                            </a>
                                        )}
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap">{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>
                )}

                {/* Skills & Languages */}
                <AnimatedSection delay={0.35} className="grid md:grid-cols-2 gap-6">
                    {/* Skills */}
                    {seeker.skills && seeker.skills.length > 0 && (
                        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 py-8 px-6 md:px-10">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center"><Lightbulb className="mr-2 w-6 h-6 text-indigo-500" /> Skills</h2>
                            <div className="flex flex-wrap gap-2">
                                {seeker.skills.map(skill => (
                                    <span key={skill} className="bg-indigo-50 border border-indigo-100 text-indigo-700 px-4 py-2 rounded-xl text-sm font-bold shadow-sm">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                    {/* Languages */}
                    {seeker.languages && seeker.languages.length > 0 && (
                        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 py-8 px-6 md:px-10">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center"><Languages className="mr-2 w-6 h-6 text-indigo-500" /> Languages</h2>
                            <div className="flex flex-col gap-3">
                                {seeker.languages.map((lang, idx) => (
                                    <div key={idx} className="flex items-center text-gray-700 font-medium bg-gray-50 border border-gray-100 px-4 py-3 rounded-xl">
                                        <span className="w-2 h-2 rounded-full bg-indigo-400 mr-3"></span>
                                        {lang}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </AnimatedSection>

                {/* Training and Achievements */}
                <AnimatedSection delay={0.4} className="grid md:grid-cols-2 gap-6">
                    {seeker.training && seeker.training.length > 0 && (
                        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 py-8 px-6 md:px-10">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4 flex items-center"><BookOpen className="mr-2 w-6 h-6 text-indigo-500" /> Training</h2>
                            <ul className="space-y-5">
                                {seeker.training.map((tr, idx) => (
                                    <li key={idx} className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <h3 className="font-bold text-gray-900 mb-1">{tr.title}</h3>
                                        <div className="flex items-center gap-2 text-sm text-gray-500">
                                            <span className="font-medium text-indigo-600">{tr.institution}</span>
                                            {tr.year && (
                                                <>
                                                    <span>•</span>
                                                    <span>{tr.year}</span>
                                                </>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {seeker.achievements && seeker.achievements.length > 0 && (
                        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 py-8 px-6 md:px-10">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4 flex items-center"><Trophy className="mr-2 w-6 h-6 text-indigo-500" /> Achievements</h2>
                            <ul className="space-y-3">
                                {seeker.achievements.map((ach, idx) => (
                                    <li key={idx} className="flex items-start text-gray-700 font-medium">
                                        <Trophy className="w-5 h-5 text-yellow-500 mr-3 shrink-0 mt-0.5" />
                                        <span>{ach}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </AnimatedSection>

                {/* CV Download */}
                {seeker.cvUrl && (
                    <div className="bg-indigo-50 border-2 border-indigo-100 rounded-3xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                                <Download className="w-7 h-7 text-indigo-600" />
                            </div>
                            <div>
                                <h3 className="font-extrabold text-indigo-900 text-xl">Curriculum Vitae</h3>
                                <p className="text-indigo-600 text-sm mt-1 font-medium">Download the candidate's full resume</p>
                            </div>
                        </div>
                        <a href={seeker.cvUrl} target="_blank" rel="noreferrer" className="flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-bold xl:text-lg transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
                            Download Attached CV
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
}
