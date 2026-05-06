"use client";

import { useState } from "react";
import { addEmployeeAction, removeEmployeeAction } from "@/lib/actions";
import { Users, UserPlus, Trash2, Mail, Briefcase, Lock, UserCircle, X, CheckCircle2, AlertCircle, ExternalLink } from "lucide-react";
import Link from "next/link";


export default function TeamManager({ initialEmployees }) {
    const [employees, setEmployees] = useState(initialEmployees || []);
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ name: "", email: "", password: "", employeeRole: "" });
    const [loading, setLoading] = useState(false);
    const [removingId, setRemovingId] = useState(null);
    const [confirmRemoveId, setConfirmRemoveId] = useState(null);
    const [employeeToRemove, setEmployeeToRemove] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const showToast = (msg, isError = false) => {
        if (isError) { setError(msg); setTimeout(() => setError(""), 4000); }
        else { setSuccess(msg); setTimeout(() => setSuccess(""), 4000); }
    };

    async function handleAdd(e) {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            await addEmployeeAction(form);
            // Optimistically add to list with a temp id
            setEmployees(prev => [...prev, {
                _id: `tmp-${Date.now()}`,
                name: form.name,
                email: form.email,
                employeeRole: form.employeeRole,
                createdAt: new Date().toISOString()
            }]);
            setForm({ name: "", email: "", password: "", employeeRole: "" });
            setShowModal(false);
            showToast(`${form.name} has been added to your team!`);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    function handleRemoveClick(employee) {
        setEmployeeToRemove(employee);
        setConfirmRemoveId(employee._id);
    }

    async function performRemove() {
        if (!confirmRemoveId) return;
        const employeeId = confirmRemoveId;
        const employeeName = employeeToRemove?.name;

        setRemovingId(employeeId);
        setConfirmRemoveId(null);
        setEmployeeToRemove(null);

        try {
            await removeEmployeeAction(employeeId);
            setEmployees(prev => prev.filter(e => e._id !== employeeId));
            showToast(`${employeeName} has been removed.`);
        } catch (err) {
            showToast(err.message, true);
        } finally {
            setRemovingId(null);
        }
    }

    return (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            {/* Header */}
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-violet-50 rounded-lg flex items-center justify-center border border-violet-100">
                        <Users className="w-5 h-5 text-violet-600" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-gray-900">Team Members</h2>
                        <p className="text-xs text-gray-500 font-medium">{employees.length} employee{employees.length !== 1 ? 's' : ''} have portal access</p>
                    </div>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm"
                >
                    <UserPlus className="w-4 h-4" />
                    Add Employee
                </button>
            </div>

            {/* Employee List */}
            <div className="divide-y divide-gray-50">
                {employees.length === 0 ? (
                    <div className="px-6 py-12 text-center">
                        <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center border border-gray-200 mx-auto mb-3">
                            <Users className="w-6 h-6 text-gray-400" />
                        </div>
                        <p className="text-gray-500 font-medium text-sm">No team members yet.</p>
                        <p className="text-gray-400 text-xs mt-1">Add employees so they can post jobs and manage applicants.</p>
                    </div>
                ) : (
                    employees.map(emp => (
                        <div key={emp._id} className="px-6 py-4 flex items-center gap-4 hover:bg-gray-50/50 transition-colors group">
                            <div className="w-10 h-10 bg-gradient-to-br from-violet-100 to-indigo-100 rounded-full flex items-center justify-center border border-violet-100 shrink-0">
                                <span className="text-violet-700 font-bold text-sm uppercase">{emp.name.charAt(0)}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="font-semibold text-gray-900 text-sm truncate">{emp.name}</p>
                                <p className="text-xs text-gray-500 truncate">{emp.email}</p>
                            </div>
                            <div className="hidden sm:block">
                                {emp.employeeRole ? (
                                    <span className="inline-block bg-violet-50 text-violet-700 border border-violet-100 text-xs font-semibold px-2.5 py-1 rounded-md">
                                        {emp.employeeRole}
                                    </span>
                                ) : (
                                    <span className="text-xs text-gray-400 italic">No title set</span>
                                )}
                            </div>
                            <p className="hidden md:block text-xs text-gray-400 whitespace-nowrap">
                                Added {new Date(emp.createdAt).toLocaleDateString()}
                            </p>
                            <div className="flex items-center gap-2">
                                <Link
                                    href={`/company/team/${emp._id}`}
                                    className="p-1.5 text-gray-400 hover:text-violet-600 hover:bg-violet-50 rounded-md transition-all shrink-0"
                                    title="View Profile"
                                >
                                    <UserCircle className="w-4 h-4" />
                                </Link>
                                <button
                                    onClick={() => handleRemoveClick(emp)}
                                    disabled={removingId === emp._id}
                                    className="opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-all disabled:opacity-50 shrink-0"
                                    title="Remove employee"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Add Employee Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
                        <div className="bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-5 flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-bold text-white">Add Team Member</h3>
                                <p className="text-violet-200 text-sm mt-0.5">Create an employee account for your company</p>
                            </div>
                            <button onClick={() => { setShowModal(false); setError(""); }} className="text-white/70 hover:text-white transition-colors p-1">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleAdd} className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="col-span-2 space-y-1.5">
                                    <label className="text-xs font-bold text-gray-700 ml-1">Full Name <span className="text-red-500">*</span></label>
                                    <div className="relative">
                                        <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <input
                                            required
                                            value={form.name}
                                            onChange={e => setForm({ ...form, name: e.target.value })}
                                            placeholder="Team Member Name"
                                            className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-violet-500 focus:bg-white transition-all font-medium"
                                        />
                                    </div>
                                </div>

                                <div className="col-span-2 space-y-1.5">
                                    <label className="text-xs font-bold text-gray-700 ml-1">Email Address <span className="text-red-500">*</span></label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <input
                                            required
                                            type="email"
                                            value={form.email}
                                            onChange={e => setForm({ ...form, email: e.target.value })}
                                            placeholder="member@company.com"
                                            className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-violet-500 focus:bg-white transition-all font-medium"
                                        />
                                    </div>
                                </div>

                                <div className="col-span-2 space-y-1.5">
                                    <label className="text-xs font-bold text-gray-700 ml-1">Login Password <span className="text-red-500">*</span></label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <input
                                            required
                                            type="password"
                                            value={form.password}
                                            onChange={e => setForm({ ...form, password: e.target.value })}
                                            placeholder="Set a password for them"
                                            className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-violet-500 focus:bg-white transition-all font-medium"
                                        />
                                    </div>
                                </div>

                                <div className="col-span-2 space-y-1.5">
                                    <label className="text-xs font-bold text-gray-700 ml-1">Job Title / Role <span className="text-gray-400 font-normal">(optional)</span></label>
                                    <div className="relative">
                                        <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <input
                                            value={form.employeeRole}
                                            onChange={e => setForm({ ...form, employeeRole: e.target.value })}
                                            placeholder="e.g. HR Manager, Recruiter"
                                            className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-violet-500 focus:bg-white transition-all font-medium"
                                        />
                                    </div>
                                </div>
                            </div>

                            {error && (
                                <div className="flex items-center gap-2 bg-red-50 border border-red-100 text-red-600 text-sm font-medium px-4 py-3 rounded-xl">
                                    <AlertCircle className="w-4 h-4 shrink-0" />
                                    {error}
                                </div>
                            )}

                            <div className="bg-violet-50 border border-violet-100 rounded-xl px-4 py-3 text-xs text-violet-700 font-medium">
                                💡 The employee will log in at <strong>/login</strong> with these credentials. They can post jobs and review applicants on behalf of your company.
                            </div>

                            <div className="flex gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => { setShowModal(false); setError(""); }}
                                    className="flex-1 py-2.5 border border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-50 transition-colors text-sm"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex-1 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl transition-colors text-sm disabled:opacity-70 flex items-center justify-center gap-2"
                                >
                                    <UserPlus className="w-4 h-4" />
                                    {loading ? "Adding..." : "Add Employee"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Premium Confirm Delete Modal */}
            {confirmRemoveId && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setConfirmRemoveId(null)}></div>

                    {/* Modal Content */}
                    <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="p-8 text-center">
                            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center border border-red-100 mx-auto mb-6 animate-pulse">
                                <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center">
                                    <Trash2 className="w-8 h-8 text-red-600" />
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-2">Revoke Portal Access?</h3>
                            <p className="text-gray-500 text-sm mb-8 leading-relaxed">
                                You are about to remove <span className="font-bold text-gray-900">{employeeToRemove?.name}</span>.
                                They will lose all access to post jobs and manage applicants immediately.
                            </p>

                            <div className="flex flex-col gap-3">
                                <button
                                    onClick={performRemove}
                                    className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-500/20 active:scale-[0.98]"
                                >
                                    Remove & Revoke Access
                                </button>
                                <button
                                    onClick={() => setConfirmRemoveId(null)}
                                    className="w-full py-3.5 bg-gray-50 hover:bg-gray-100 text-gray-600 font-bold rounded-2xl transition-all border border-gray-100"
                                >
                                    Keep Team Member
                                </button>
                            </div>
                        </div>

                        <div className="bg-gray-50 border-t border-gray-100 py-3 px-6 text-[10px] text-gray-400 uppercase font-bold tracking-widest">
                            Irreversible Action
                        </div>
                    </div>
                </div>
            )}


            {/* Global Toast Notifications */}
            <div className={`fixed bottom-8 right-8 z-[200] transition-all duration-500 ${success ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'}`}>
                <div className="bg-green-500 text-white px-5 py-3.5 rounded-2xl shadow-xl flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span className="font-semibold text-sm">{success}</span>
                </div>
            </div>
            <div className={`fixed bottom-8 right-8 z-[200] transition-all duration-500 ${error && !showModal ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'}`}>
                <div className="bg-red-500 text-white px-5 py-3.5 rounded-2xl shadow-xl flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span className="font-semibold text-sm">{error}</span>
                </div>
            </div>
        </div>
    );
}
