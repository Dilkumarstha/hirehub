"use client";
import { useState } from "react";
import { deleteAccountAction } from "@/lib/actions";
import { Trash2, AlertTriangle, X, ShieldAlert } from "lucide-react";

export default function DeleteAccountButton({ role }) {
    const [showConfirm, setShowConfirm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const isCompany = role === 'company';

    async function handleDelete() {
        setLoading(true);
        setError("");
        try {
            await deleteAccountAction();
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    }

    return (
        <>
            <button
                onClick={() => setShowConfirm(true)}
                className="w-full sm:w-auto px-6 py-3 border border-red-200 text-red-600 hover:bg-red-50 font-bold rounded-xl transition-all flex items-center justify-center gap-2"
            >
                <Trash2 className="w-4 h-4" />
                Delete Account & Data
            </button>

            {showConfirm && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-gray-900/60 backdrop-blur-md animate-in fade-in duration-300"
                        onClick={() => !loading && setShowConfirm(false)}
                    ></div>

                    {/* Modal Content */}
                    <div className="relative bg-white rounded-[2rem] shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200 border border-gray-100">
                        {/* Header Warning */}
                        <div className="bg-red-50 py-4 flex justify-end px-6 border-b border-red-100/50">
                            <button
                                onClick={() => setShowConfirm(false)}
                                disabled={loading}
                                className="p-2 text-red-400 hover:text-red-600 hover:bg-red-100/50 rounded-full transition-all"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-10 pt-6 text-center">
                            <div className="w-24 h-24 bg-red-100/50 rounded-full flex items-center justify-center border border-red-200 mx-auto mb-8 relative">
                                <div className="absolute inset-0 bg-red-500/10 rounded-full animate-ping"></div>
                                <ShieldAlert className="w-12 h-12 text-red-600 relative z-10" />
                            </div>

                            <h3 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">Delete Account Permanently?</h3>

                            <div className="bg-red-50/50 border border-red-100 rounded-2xl p-5 mb-8 text-left">
                                <div className="flex gap-3 text-red-700">
                                    <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                                    <div className="text-sm font-medium leading-relaxed">
                                        {isCompany ? (
                                            <p>This will permanently delete your <span className="font-bold underline">Company Profile</span>, all <span className="font-bold underline">Job Listings</span>, associated <span className="font-bold underline">Applications</span>, and revoke access for all your <span className="font-bold underline">Employees</span>.</p>
                                        ) : (
                                            <p>This will permanently delete your <span className="font-bold underline">Profile</span> and all your <span className="font-bold underline">Job Applications</span>. You will not be able to recover this data.</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {error && (
                                <div className="mb-6 p-4 bg-orange-50 border border-orange-200 text-orange-700 rounded-xl text-sm font-bold flex items-center gap-2">
                                    <AlertTriangle className="w-4 h-4" />
                                    {error}
                                </div>
                            )}

                            <div className="flex flex-col gap-3">
                                <button
                                    onClick={handleDelete}
                                    disabled={loading}
                                    className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-black rounded-2xl transition-all shadow-xl shadow-red-500/30 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3"
                                >
                                    {loading ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                            Processing...
                                        </>
                                    ) : (
                                        "Yes, Delete Everything"
                                    )}
                                </button>
                                <button
                                    onClick={() => setShowConfirm(false)}
                                    disabled={loading}
                                    className="w-full py-4 bg-gray-50 hover:bg-gray-100 text-gray-600 font-bold rounded-2xl transition-all border border-gray-100"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>

                        {/* Footer Status */}
                        <div className="bg-gray-50 py-3 px-8 text-center border-t border-gray-100">
                            <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em]">This action is IRREVERSIBLE</p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
