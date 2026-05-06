"use client";

import { useState } from "react";
import { Edit2, Trash2, X, Check } from "lucide-react";

export default function ApplicantMessage({ appId, initialMessage, updateAction, deleteAction }) {
    const [isEditing, setIsEditing] = useState(false);
    const [message, setMessage] = useState(initialMessage || "");

    async function handleUpdate(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        await updateAction(formData);
        setIsEditing(false);
        setMessage(formData.get("message"));
    }

    async function handleDeleteClick() {
        const formData = new FormData();
        formData.append("appId", appId);
        await deleteAction(formData);
        setIsEditing(false);
        setMessage("");
    }

    if (!message && !isEditing) {
        return (
            <div className="mt-4">
                <button
                    onClick={() => setIsEditing(true)}
                    className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                    + Add Message
                </button>
            </div>
        );
    }

    if (isEditing) {
        return (
            <div className="mt-4 bg-gray-50 p-3 rounded border border-gray-200">
                <form onSubmit={handleUpdate} className="flex flex-col gap-2">
                    <input type="hidden" name="appId" value={appId} />
                    <textarea
                        name="message"
                        defaultValue={message}
                        className="w-full text-sm border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500 px-3 py-2 outline-none shadow-sm min-h-[60px]"
                        placeholder="Interview details/Msg..."
                        required
                    />
                    <div className="flex justify-end gap-2 shrink-0">
                        <button type="button" onClick={() => setIsEditing(false)} className="text-gray-500 hover:text-gray-700 px-2 py-1 text-sm flex items-center">
                            <X className="w-4 h-4 mr-1" /> Cancel
                        </button>
                        <button type="button" onClick={handleDeleteClick} className="text-red-500 hover:text-red-700 px-2 py-1 text-sm flex items-center">
                            <Trash2 className="w-4 h-4 mr-1" /> Delete
                        </button>
                        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm font-medium flex items-center transition-colors">
                            <Check className="w-4 h-4 mr-1" /> Save
                        </button>
                    </div>
                </form>
            </div>
        );
    }

    return (
        <div className="mt-4 bg-gray-50 p-3 rounded border border-gray-100 group relative">
            <span className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">Your Message:</span>
            <p className="text-sm text-gray-800 whitespace-pre-wrap">{message}</p>

            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                <button onClick={() => setIsEditing(true)} className="p-1.5 bg-white text-gray-500 hover:text-blue-600 rounded shadow-sm border border-gray-200 transition-colors">
                    <Edit2 className="w-3.5 h-3.5" />
                </button>
                <form action={async (formData) => { await deleteAction(formData); setMessage(""); }}>
                    <input type="hidden" name="appId" value={appId} />
                    <button type="submit" className="p-1.5 bg-white text-gray-500 hover:text-red-600 rounded shadow-sm border border-gray-200 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                    </button>
                </form>
            </div>
        </div>
    );
}
