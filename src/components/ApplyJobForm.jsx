"use client";

import { useState, useEffect } from "react";
import { applyJobAction } from "@/lib/actions";
import { createPortal } from "react-dom";
import { CheckCircle, X, UploadCloud, FileText } from "lucide-react";

export default function ApplyJobForm({ jobId }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");
    const [mounted, setMounted] = useState(false);
    const [cvFile, setCvFile] = useState(null);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError("");

        try {
            const formData = new FormData(e.target);
            const result = await applyJobAction(formData);

            if (result?.error) {
                setError(result.error);
            } else if (result?.success) {
                setSuccess(true);
            }
        } catch (err) {
            setError(err.message || "An error occurred");
        } finally {
            setIsSubmitting(false);
        }
    };

    const modalContent = success ? (
        <div className="fixed inset-0 flex items-center justify-center z-[9999] bg-slate-900/40 backdrop-blur-md px-4">
            <div className="bg-white rounded-3xl p-10 max-w-sm w-full shadow-2xl text-center border border-white">
                <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                    <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-extrabold text-gray-900 mb-2">Success!</h3>
                <p className="text-gray-500 font-medium mb-8">Your application has been beautifully submitted to the employer.</p>
                <button onClick={() => setSuccess(false)} className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 px-4 rounded-xl transition-all shadow-lg shadow-green-500/30 hover:-translate-y-0.5">
                    Close
                </button>
            </div>
        </div>
    ) : isOpen ? (
        <div className="fixed inset-0 flex items-center justify-center z-[9999] bg-slate-900/60 backdrop-blur-md px-4">
            <div className="bg-white rounded-3xl p-8 sm:p-10 max-w-xl w-full shadow-2xl border border-white overflow-y-auto max-h-[90vh] relative">
                <div className="absolute top-6 right-6">
                    <button onClick={() => setIsOpen(false)} className="w-10 h-10 bg-gray-50 hover:bg-gray-100 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="mb-8 pr-12">
                    <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Job Application</h2>
                    <p className="text-gray-500 font-medium text-sm">Fill out the details below to complete your submission.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <input type="hidden" name="jobId" value={jobId} />

                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-gray-700 ml-1">Cover Letter (Required)</label>
                        <div className="relative">
                            <div className="absolute top-4 left-0 pl-4 flex items-start pointer-events-none">
                                <FileText className="h-5 w-5 text-indigo-400" />
                            </div>
                            <textarea
                                name="coverLetter"
                                required
                                rows={5}
                                placeholder="Why are you a perfect fit for this role?"
                                className="block w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all font-medium resize-y"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-gray-700 ml-1">Upload CV (Optional, PDF/Word)</label>
                        <div className="relative border-2 border-dashed border-gray-200 bg-gray-50/50 rounded-2xl p-4 transition-colors hover:border-indigo-300 hover:bg-indigo-50/30">
                            <input
                                type="file"
                                name="cv"
                                accept=".pdf,.doc,.docx"
                                onChange={(e) => setCvFile(e.target.files[0])}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                            <div className="flex flex-col items-center justify-center text-center pointer-events-none py-2">
                                <UploadCloud className="w-8 h-8 text-indigo-400 mb-2" />
                                {cvFile ? (
                                    <div className="bg-indigo-50 px-4 py-2 rounded-lg border border-indigo-100 animate-in fade-in zoom-in duration-300">
                                        <span className="text-sm font-bold text-indigo-700 flex items-center">
                                            <FileText className="w-4 h-4 mr-2" />
                                            {cvFile.name}
                                        </span>
                                    </div>
                                ) : (
                                    <>
                                        <span className="text-sm font-bold text-indigo-600">Click to upload or drag and drop</span>
                                        <span className="text-xs text-gray-400 font-medium mt-1">PDF, DOC, DOCX up to 5MB</span>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    {error && (
                        <div className="bg-red-50 text-red-600 text-sm font-bold p-4 rounded-xl border border-red-100 flex items-center">
                            <span className="mr-2">⚠️</span> {error}
                        </div>
                    )}

                    <div className="flex gap-4 pt-4">
                        <button type="button" onClick={() => setIsOpen(false)} className="flex-1 py-4 px-4 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl text-gray-700 font-bold transition-colors">
                            Cancel
                        </button>
                        <button type="submit" disabled={isSubmitting} className="flex-[2] py-4 px-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-xl font-bold shadow-lg shadow-indigo-500/30 transition-all hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0 disabled:cursor-not-allowed">
                            {isSubmitting ? "Submitting..." : "Submit Application 🚀"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    ) : null;

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="w-full bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-400 hover:to-violet-400 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-indigo-500/30 transition-all hover:-translate-y-0.5 whitespace-nowrap"
            >
                Apply Now ✨
            </button>

            {mounted && createPortal(modalContent, document.body)}
        </>
    );
}
