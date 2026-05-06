"use client";

import { Trash2, AlertTriangle } from "lucide-react";
import { useTransition, useState, useEffect } from "react";
import { createPortal } from "react-dom";

export default function DeleteJobButton({ deleteAction, jobTitle }) {
    const [isPending, startTransition] = useTransition();
    const [showModal, setShowModal] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const confirmDelete = () => {
        startTransition(() => {
            deleteAction();
            setShowModal(false);
        });
    };

    const Modal = () => (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" onClick={() => !isPending && setShowModal(false)}></div>
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden relative z-10 animate-in zoom-in-95 duration-200">
                <div className="p-6">
                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-5 mx-auto">
                        <AlertTriangle className="w-6 h-6 text-red-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 text-center mb-2 leading-tight">Delete "{jobTitle}"?</h3>
                    <p className="text-gray-500 text-sm text-center leading-relaxed">
                        This action is permanent. All candidate applications tied to this listing will be erased permanently.
                    </p>
                </div>
                <div className="px-6 py-4 bg-gray-50 flex gap-3 border-t border-gray-100">
                    <button
                        onClick={() => setShowModal(false)}
                        disabled={isPending}
                        className="flex-1 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 font-bold rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={confirmDelete}
                        disabled={isPending}
                        className={`flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors flex justify-center items-center shadow-sm ${isPending ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                        {isPending ? 'Deleting...' : 'Yes, Delete'}
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <>
            <button
                type="button"
                onClick={() => setShowModal(true)}
                disabled={isPending}
                title="Delete Job"
                className={`text-gray-400 hover:text-red-600 p-1.5 rounded-md hover:bg-red-50 transition-colors ${isPending ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
                <Trash2 className="w-4 h-4" />
            </button>
            {mounted && showModal && createPortal(<Modal />, document.body)}
        </>
    );
}
