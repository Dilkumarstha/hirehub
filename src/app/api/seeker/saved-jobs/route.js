import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";

export async function GET(req) {
    const auth = await getAuth();
    if (!auth || auth.role !== 'seeker') return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    await connectDB();

    const user = await User.findById(auth.userId).populate({
        path: 'savedJobs',
        populate: { path: 'companyId', select: 'companyName' }
    }).lean();

    const savedJobs = user.savedJobs?.map(j => ({
        ...j,
        _id: j._id.toString(),
        companyId: j.companyId ? { ...j.companyId, _id: j.companyId._id.toString() } : null
    })) || [];

    return NextResponse.json(savedJobs);
}
