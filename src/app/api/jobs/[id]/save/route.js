import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";

export async function POST(req, context) {
    const auth = await getAuth();
    if (!auth || auth.role !== 'seeker') return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { params } = context;
    const p = await params;
    const jobId = p.id;
    await connectDB();

    const user = await User.findById(auth.userId);
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    const isSaved = user.savedJobs?.includes(jobId);
    if (isSaved) {
        user.savedJobs = user.savedJobs.filter(id => id.toString() !== jobId);
    } else {
        if (!user.savedJobs) user.savedJobs = [];
        user.savedJobs.push(jobId);
    }

    await user.save();
    return NextResponse.json({ success: true, isSaved: !isSaved });
}
