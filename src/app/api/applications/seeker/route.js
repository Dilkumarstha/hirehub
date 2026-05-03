import connectDB from "@/lib/mongodb";
import Application from "@/models/Application";
import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";

export async function GET(req) {
    const auth = await getAuth();
    if (!auth || auth.role !== 'seeker') return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    await connectDB();

    const apps = await Application.find({ seekerId: auth.userId }).populate({
        path: 'jobId',
        populate: { path: 'companyId', select: 'companyName' }
    }).sort({ createdAt: -1 }).lean();

    const data = apps.map(a => ({
        ...a,
        _id: a._id.toString(),
        jobId: a.jobId ? { ...a.jobId, _id: a.jobId._id.toString(), companyId: a.jobId.companyId ? { companyName: a.jobId.companyId.companyName } : null } : null,
        seekerId: a.seekerId.toString()
    }));

    return NextResponse.json(data);
}
