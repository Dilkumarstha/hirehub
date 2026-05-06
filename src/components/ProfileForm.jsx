"use client";

import { User, GraduationCap, Rocket, Briefcase, Lightbulb, Trophy, BookOpen, Languages, Smartphone, Building2, Settings, Sparkles, Save, CheckCircle2, Upload, Plus, Trash2,MapPin } from "lucide-react";
import { useState } from "react";
import { updateUserProfileAction } from "@/lib/actions";

export default function ProfileForm({ isSeeker, user }) {
    const [showSuccess, setShowSuccess] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // Seeker states
    const [activeTab, setActiveTab] = useState('About');
    const [projects, setProjects] = useState(user.projects || []);
    const [experience, setExperience] = useState(user.experience || []);
    const [achievements, setAchievements] = useState(user.achievements || []);
    const [training, setTraining] = useState(user.training || []);
    const [languages, setLanguages] = useState(user.languages || []);
    const [previewPic, setPreviewPic] = useState(user.profilePic || null);

    const handlePicChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setPreviewPic(URL.createObjectURL(file));
        }
    };

    const tabs = [
        { id: 'About', icon: User, label: 'About' },
        { id: 'Education', icon: GraduationCap, label: 'Education' },
        { id: 'Projects', icon: Rocket, label: 'Projects' },
        { id: 'Experience', icon: Briefcase, label: 'Experience' },
        { id: 'Skills', icon: Lightbulb, label: 'Skills' },
        { id: 'Achievement', icon: Trophy, label: 'Achievement' },
        { id: 'Training', icon: BookOpen, label: 'Training' },
        { id: 'Language', icon: Languages, label: 'Language' },
        { id: 'Contact', icon: Smartphone, label: 'Email and Phone' }
    ];

    async function handleAction(formData) {
        setIsSaving(true);
        try {
            if (isSeeker) {
                // Attach JSON arrays
                formData.set('projects', JSON.stringify(projects));
                formData.set('experience', JSON.stringify(experience));
                formData.set('achievements', JSON.stringify(achievements));
                formData.set('training', JSON.stringify(training));
                formData.set('languages', JSON.stringify(languages));
            }

            await updateUserProfileAction(formData);
            setShowSuccess(true);
            setTimeout(() => {
                setShowSuccess(false);
            }, 3000);
        } catch (error) {
            console.error("Failed to update profile", error);
        } finally {
            setIsSaving(false);
        }
    }

    const genderValue = user.gender ? user.gender.charAt(0).toUpperCase() + user.gender.slice(1).toLowerCase() : '';
    const normalizedGender = genderValue === 'Prefer not to say' ? 'Prefer not to say' : genderValue;

    if (!isSeeker) {
        // Company Profile (Kept similar to existing)
        return (
            <>
                <form action={handleAction} className="space-y-12 relative">
                    <div className="group relative">
                        <div className="absolute -inset-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-sm -z-10"></div>
                        <h3 className="text-xl font-bold text-gray-900 flex items-center mb-6">
                            <div className="bg-indigo-100 text-indigo-600 p-2 rounded-xl mr-3 shadow-sm group-hover:shadow-indigo-200 transition-all"><Settings className="w-5 h-5" /></div>
                            General Details
                            <div className="ml-4 h-px bg-gray-100 flex-1"></div>
                        </h3>

                        <div className="flex items-center gap-6 mb-8">
                            <div className="w-20 h-20 rounded-xl bg-gray-100 flex items-center justify-center border-2 border-dashed border-gray-300 overflow-hidden relative">
                                {previewPic ? (
                                    <img src={previewPic} alt="Company Logo" className="w-full h-full object-cover" />
                                ) : (
                                    <Building2 className="w-8 h-8 text-gray-400" />
                                )}
                            </div>
                            <label className="text-indigo-600 text-sm font-bold flex items-center gap-2 hover:text-indigo-700 transition-colors cursor-pointer">
                                <Upload className="w-4 h-4" /> Upload Company Logo
                                <input type="file" name="profilePic" accept="image/*" className="hidden" onChange={handlePicChange} />
                            </label>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">

                            <div className="space-y-2">
                                <label className="block text-sm font-bold text-gray-700 ml-1">Account Name</label>
                                <input name="name" defaultValue={user.name} required className="w-full px-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all shadow-sm font-medium text-gray-800" />
                            </div>
                            <div className="space-y-2">
                                <label className="block text-sm font-bold text-gray-700 ml-1">Email <span className="text-gray-400 font-medium text-xs ml-2">(Read Only)</span></label>
                                <input disabled value={user.email} className="w-full px-5 py-3.5 bg-gray-100/80 border border-gray-200 rounded-2xl text-gray-500 cursor-not-allowed font-medium" />
                            </div>
                        </div>
                    </div>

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
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input name="location" defaultValue={user.location || ''} className="w-full pl-11 pr-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all shadow-sm font-medium text-gray-800" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="block text-sm font-bold text-gray-700 ml-1">Official Company Email</label>
                                <div className="relative">
                                    <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 rotate-90" />
                                    <input name="companyEmail" type="email" defaultValue={user.companyEmail || ''} className="w-full pl-11 pr-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all shadow-sm font-medium text-gray-800" placeholder="contact@company.com" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="block text-sm font-bold text-gray-700 ml-1">Company Contact Phone</label>
                                <div className="relative">
                                    <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input name="companyPhone" defaultValue={user.companyPhone || ''} className="w-full pl-11 pr-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all shadow-sm font-medium text-gray-800" placeholder="+1..." />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="block text-sm font-bold text-gray-700 ml-1">Company Website URL</label>
                                <div className="relative">
                                    <Settings className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input name="website" type="url" defaultValue={user.website || ''} className="w-full pl-11 pr-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all shadow-sm font-medium text-gray-800" placeholder="https://..." />
                                </div>
                            </div>

                            <div className="md:col-span-2 space-y-2">
                                <label className="block text-sm font-bold text-gray-700 ml-1">Company Overview & Culture</label>
                                <textarea name="description" rows={5} placeholder="Describe what makes your company a great place to work..." defaultValue={user.description || ''} className="w-full px-5 py-4 bg-gray-50/50 border border-gray-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all shadow-sm font-medium text-gray-800 resize-y" />
                            </div>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-gray-100 flex justify-end">
                        <button disabled={isSaving} type="submit" className="group flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 transition-all text-lg w-full md:w-auto justify-center disabled:opacity-70">
                            <Save className={`w-5 h-5 flex-shrink-0 ${isSaving ? 'animate-pulse' : ''}`} />
                            {isSaving ? 'Saving...' : 'Save Profile Changes'}
                        </button>
                    </div>
                </form>

                <div className={`fixed top-12 left-0 right-0 mx-auto w-max max-w-[90vw] bg-green-500 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 transition-all duration-500 z-[100] ${showSuccess ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0 pointer-events-none'}`}>
                    <CheckCircle2 className="w-6 h-6 shrink-0" />
                    <div className="flex flex-col">
                        <span className="font-bold">Success!</span>
                        <span className="text-green-100 text-sm">Your profile has been updated.</span>
                    </div>
                </div>
            </>
        );
    }

    // Seeker Profile Custom Layout matching screenshot (but retaining system colors/aesthetic)
    return (
        <div className="flex flex-col md:flex-row -m-8 md:-m-12">
            {/* Sidebar Navigation */}
            <div className="w-full md:w-64 bg-gray-50/80 border-r border-gray-200/60 p-6 flex flex-col gap-2">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all text-left ${activeTab === tab.id ? 'bg-indigo-50 text-indigo-700 shadow-sm border border-indigo-100' : 'text-gray-600 hover:bg-gray-100/80 hover:text-gray-900'}`}
                    >
                        <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-indigo-600' : 'text-gray-400'}`} />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="flex-1 p-8 md:p-12 relative min-h-[500px]">
                <form action={handleAction} className="space-y-8 flex flex-col h-full">
                    <div className="flex-1">
                        {activeTab === 'About' && (
                            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                                <h2 className="text-2xl font-bold text-gray-900 mb-1">About yourself</h2>
                                <p className="text-gray-500 mb-8 font-medium">Fill out your primary information.</p>

                                <div className="flex items-center gap-6 mb-8">
                                    <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center border-2 border-dashed border-gray-300 overflow-hidden relative">
                                        {previewPic ? (
                                            <img src={previewPic} alt="Profile" className="w-full h-full object-cover" />
                                        ) : (
                                            <User className="w-8 h-8 text-gray-400" />
                                        )}
                                    </div>
                                    <label className="text-indigo-600 font-bold flex items-center gap-2 hover:text-indigo-700 transition-colors cursor-pointer">
                                        <Upload className="w-4 h-4" /> Upload Profile Picture
                                        <input type="file" name="profilePic" accept="image/*" className="hidden" onChange={handlePicChange} />
                                    </label>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="block text-sm font-bold text-gray-700 ml-1">Full Name<span className="text-red-500">*</span></label>
                                        <input name="name" defaultValue={user.name} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm text-gray-800 font-medium" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-sm font-bold text-gray-700 ml-1">Current Designation</label>
                                        <input name="designation" defaultValue={user.designation} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm text-gray-800 font-medium" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-sm font-bold text-gray-700 ml-1">Gender<span className="text-red-500">*</span></label>
                                        <select name="gender" defaultValue={normalizedGender} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm text-gray-800 font-medium appearance-none">
                                            <option value="">Select Gender</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                            <option value="Prefer not to say">Prefer not to say</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-sm font-bold text-gray-700 ml-1">Date Of Birth<span className="text-red-500">*</span></label>
                                        <input type="date" name="dateOfBirth" defaultValue={user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split('T')[0] : ''} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm text-gray-800 font-medium" />
                                    </div>
                                    <div className="md:col-span-2 space-y-2">
                                        <label className="block text-sm font-bold text-gray-700 ml-1">About Me<span className="text-red-500">*</span></label>
                                        <textarea name="aboutMe" rows={5} defaultValue={user.aboutMe} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm text-gray-800 font-medium resize-y" />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'Education' && (
                            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                                <h2 className="text-2xl font-bold text-gray-900 mb-1">Education</h2>
                                <p className="text-gray-500 mb-8 font-medium">Add your highest educational degree.</p>
                                <div className="space-y-2">
                                    <label className="block text-sm font-bold text-gray-700 ml-1">Highest Education</label>
                                    <input name="education" placeholder="e.g. BSc Computer Science from XYZ University" defaultValue={user.education} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm text-gray-800 font-medium" />
                                </div>
                            </div>
                        )}

                        {activeTab === 'Projects' && (
                            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="flex justify-between items-center mb-1">
                                    <h2 className="text-2xl font-bold text-gray-900">Projects</h2>
                                    <button type="button" onClick={() => setProjects([...projects, { title: '', description: '', link: '' }])} className="flex items-center gap-2 text-sm bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-lg font-bold hover:bg-indigo-100 transition-colors border border-indigo-200">
                                        <Plus className="w-4 h-4" /> Add Project
                                    </button>
                                </div>
                                <p className="text-gray-500 mb-8 font-medium">Showcase your best work.</p>

                                <div className="space-y-6">
                                    {projects.length === 0 && <p className="text-sm text-gray-400 italic">No projects added yet.</p>}
                                    {projects.map((proj, idx) => (
                                        <div key={idx} className="bg-gray-50 border border-gray-200 rounded-xl p-5 relative">
                                            <button type="button" onClick={() => setProjects(projects.filter((_, i) => i !== idx))} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"><Trash2 className="w-5 h-5" /></button>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-8">
                                                <div className="space-y-1">
                                                    <label className="text-xs font-bold text-gray-600">Project Title</label>
                                                    <input value={proj.title} onChange={e => {
                                                        const p = [...projects]; p[idx].title = e.target.value; setProjects(p);
                                                    }} className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
                                                </div>
                                                <div className="space-y-1">
                                                    <label className="text-xs font-bold text-gray-600">Link URL</label>
                                                    <input value={proj.link} onChange={e => {
                                                        const p = [...projects]; p[idx].link = e.target.value; setProjects(p);
                                                    }} className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
                                                </div>
                                                <div className="md:col-span-2 space-y-1">
                                                    <label className="text-xs font-bold text-gray-600">Description</label>
                                                    <textarea rows={2} value={proj.description} onChange={e => {
                                                        const p = [...projects]; p[idx].description = e.target.value; setProjects(p);
                                                    }} className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'Experience' && (
                            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="flex justify-between items-center mb-1">
                                    <h2 className="text-2xl font-bold text-gray-900">Experience</h2>
                                    <button type="button" onClick={() => setExperience([...experience, { company: '', role: '', duration: '', description: '' }])} className="flex items-center gap-2 text-sm bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-lg font-bold hover:bg-indigo-100 transition-colors border border-indigo-200">
                                        <Plus className="w-4 h-4" /> Add Experience
                                    </button>
                                </div>
                                <p className="text-gray-500 mb-8 font-medium">Add your professional work history.</p>

                                <div className="space-y-6">
                                    {experience.length === 0 && <p className="text-sm text-gray-400 italic">No experience added yet.</p>}
                                    {experience.map((exp, idx) => (
                                        <div key={idx} className="bg-gray-50 border border-gray-200 rounded-xl p-5 relative">
                                            <button type="button" onClick={() => setExperience(experience.filter((_, i) => i !== idx))} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"><Trash2 className="w-5 h-5" /></button>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-8">
                                                <div className="space-y-1">
                                                    <label className="text-xs font-bold text-gray-600">Company</label>
                                                    <input value={exp.company} onChange={e => {
                                                        const p = [...experience]; p[idx].company = e.target.value; setExperience(p);
                                                    }} className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
                                                </div>
                                                <div className="space-y-1">
                                                    <label className="text-xs font-bold text-gray-600">Role / Job Title</label>
                                                    <input value={exp.role} onChange={e => {
                                                        const p = [...experience]; p[idx].role = e.target.value; setExperience(p);
                                                    }} className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
                                                </div>
                                                <div className="space-y-1">
                                                    <label className="text-xs font-bold text-gray-600">Duration</label>
                                                    <input placeholder="e.g. Jan 2020 - Present" value={exp.duration} onChange={e => {
                                                        const p = [...experience]; p[idx].duration = e.target.value; setExperience(p);
                                                    }} className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
                                                </div>
                                                <div className="md:col-span-2 space-y-1">
                                                    <label className="text-xs font-bold text-gray-600">Description / Achievements</label>
                                                    <textarea rows={2} value={exp.description} onChange={e => {
                                                        const p = [...experience]; p[idx].description = e.target.value; setExperience(p);
                                                    }} className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'Skills' && (
                            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                                <h2 className="text-2xl font-bold text-gray-900 mb-1">Skills & Sectors</h2>
                                <p className="text-gray-500 mb-8 font-medium">Define your specialties.</p>

                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="block text-sm font-bold text-gray-700 ml-1">Skills <span className="text-indigo-500 font-normal italic text-xs ml-1">Comma separated</span></label>
                                        <input name="skills" placeholder="React, Node.js, Python..." defaultValue={user.skills ? user.skills.join(', ') : ''} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm text-gray-800 font-medium" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-sm font-bold text-gray-700 ml-1">Preferred Sectors <span className="text-indigo-500 font-normal italic text-xs ml-1">Comma separated</span></label>
                                        <input name="sectors" placeholder="Fintech, Healthcare, AI..." defaultValue={user.sectors ? user.sectors.join(', ') : ''} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm text-gray-800 font-medium" />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'Achievement' && (
                            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="flex justify-between items-center mb-1">
                                    <h2 className="text-2xl font-bold text-gray-900">Achievements</h2>
                                    <button type="button" onClick={() => setAchievements([...achievements, ""])} className="flex items-center gap-2 text-sm bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-lg font-bold hover:bg-indigo-100 transition-colors border border-indigo-200">
                                        <Plus className="w-4 h-4" /> Add Achievement
                                    </button>
                                </div>
                                <p className="text-gray-500 mb-8 font-medium">List awards and notable honors.</p>

                                <div className="space-y-3">
                                    {achievements.length === 0 && <p className="text-sm text-gray-400 italic">No achievements added.</p>}
                                    {achievements.map((ach, idx) => (
                                        <div key={idx} className="flex gap-2">
                                            <input value={ach} onChange={e => {
                                                const p = [...achievements]; p[idx] = e.target.value; setAchievements(p);
                                            }} className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm" placeholder="e.g. Employee of the Year 2021" />
                                            <button type="button" onClick={() => setAchievements(achievements.filter((_, i) => i !== idx))} className="text-gray-400 hover:text-red-500 px-2 transition-colors"><Trash2 className="w-5 h-5" /></button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'Training' && (
                            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="flex justify-between items-center mb-1">
                                    <h2 className="text-2xl font-bold text-gray-900">Training & Certifications</h2>
                                    <button type="button" onClick={() => setTraining([...training, { title: '', institution: '', year: '' }])} className="flex items-center gap-2 text-sm bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-lg font-bold hover:bg-indigo-100 transition-colors border border-indigo-200">
                                        <Plus className="w-4 h-4" /> Add Training
                                    </button>
                                </div>
                                <p className="text-gray-500 mb-8 font-medium">Any additional courses or certs you hold.</p>

                                <div className="space-y-4">
                                    {training.length === 0 && <p className="text-sm text-gray-400 italic">No training added.</p>}
                                    {training.map((tr, idx) => (
                                        <div key={idx} className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex gap-4 items-center">
                                            <div className="grid grid-cols-3 gap-3 flex-1">
                                                <input placeholder="Course/Cert Title" value={tr.title} onChange={e => {
                                                    const p = [...training]; p[idx].title = e.target.value; setTraining(p);
                                                }} className="px-3 py-2 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
                                                <input placeholder="Institution" value={tr.institution} onChange={e => {
                                                    const p = [...training]; p[idx].institution = e.target.value; setTraining(p);
                                                }} className="px-3 py-2 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
                                                <input placeholder="Year" value={tr.year} onChange={e => {
                                                    const p = [...training]; p[idx].year = e.target.value; setTraining(p);
                                                }} className="px-3 py-2 bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
                                            </div>
                                            <button type="button" onClick={() => setTraining(training.filter((_, i) => i !== idx))} className="text-gray-400 hover:text-red-500 px-2 transition-colors"><Trash2 className="w-5 h-5" /></button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'Language' && (
                            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="flex justify-between items-center mb-1">
                                    <h2 className="text-2xl font-bold text-gray-900">Languages</h2>
                                    <button type="button" onClick={() => setLanguages([...languages, ""])} className="flex items-center gap-2 text-sm bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-lg font-bold hover:bg-indigo-100 transition-colors border border-indigo-200">
                                        <Plus className="w-4 h-4" /> Add Language
                                    </button>
                                </div>
                                <p className="text-gray-500 mb-8 font-medium">Languages you are proficient in.</p>

                                <div className="space-y-3">
                                    {languages.length === 0 && <p className="text-sm text-gray-400 italic">No languages added.</p>}
                                    {languages.map((lang, idx) => (
                                        <div key={idx} className="flex gap-2">
                                            <input value={lang} onChange={e => {
                                                const p = [...languages]; p[idx] = e.target.value; setLanguages(p);
                                            }} className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 text-sm" placeholder="e.g. English, Spanish (Fluent)" />
                                            <button type="button" onClick={() => setLanguages(languages.filter((_, i) => i !== idx))} className="text-gray-400 hover:text-red-500 px-2 transition-colors"><Trash2 className="w-5 h-5" /></button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'Contact' && (
                            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                                <h2 className="text-2xl font-bold text-gray-900 mb-1">Email and Phone</h2>
                                <p className="text-gray-500 mb-8 font-medium">Your contact details.</p>

                                <div className="max-w-md space-y-6">
                                    <div className="space-y-2">
                                        <label className="block text-sm font-bold text-gray-700 ml-1">Email <span className="text-gray-400 font-medium text-xs ml-2">(Read Only)</span></label>
                                        <input disabled value={user.email} className="w-full px-4 py-3 bg-gray-100/80 border border-gray-200 rounded-xl text-gray-500 cursor-not-allowed font-medium shadow-sm" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-sm font-bold text-gray-700 ml-1">Phone Number</label>
                                        <input name="phone" defaultValue={user.phone} placeholder="+1 234 567 890" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm text-gray-800 font-medium" />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="pt-6 border-t border-gray-200/60 mt-auto flex justify-end">
                        <button disabled={isSaving} type="submit" className="group flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3.5 rounded-xl font-bold shadow-md shadow-indigo-500/20 transition-all text-sm w-full sm:w-auto justify-center disabled:opacity-70">
                            <Save className={`w-4 h-4 flex-shrink-0 ${isSaving ? 'animate-pulse' : ''}`} />
                            {isSaving ? 'Saving...' : 'Save Profile Changes'}
                        </button>
                    </div>
                </form>
            </div>

            {/* Success Popup */}
            <div className={`fixed bottom-8 right-8 bg-green-500 text-white px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3 transition-all duration-500 z-[100] ${showSuccess ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}`}>
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                <div className="flex flex-col">
                    <span className="font-bold">Success!</span>
                    <span className="text-green-100 text-sm">Your profile has been updated.</span>
                </div>
            </div>
        </div>
    );
}
