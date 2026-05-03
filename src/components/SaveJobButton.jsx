"use client";

import { useState } from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { toggleSaveJobAction } from "@/lib/actions";

export default function SaveJobButton({ jobId, initialSaved = false, className = "" }) {
    const [isSaved, setIsSaved] = useState(initialSaved);
    const [isLoading, setIsLoading] = useState(false);

    const handleToggle = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (isLoading) return;

        setIsLoading(true);
        try {
            const result = await toggleSaveJobAction(jobId);
            setIsSaved(result.isSaved);
        } catch (error) {
            console.error("Failed to save job:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <button
            onClick={handleToggle}
            disabled={isLoading}
            className={`p-2 rounded-full transition-all duration-200 group flex items-center justify-center ${isSaved ? "bg-indigo-50 text-indigo-600" : "bg-gray-50 text-gray-400 hover:bg-indigo-50 hover:text-indigo-500"
                } ${className}`}
            title={isSaved ? "Remove from saved" : "Save this job"}
        >
            {isSaved ? (
                <BookmarkCheck className="w-5 h-5 fill-indigo-100" />
            ) : (
                <Bookmark className="w-5 h-5 group-hover:scale-110 transition-transform" />
            )}
        </button>
    );
}
