import connectDB from "@/lib/mongodb";
import Job from "@/models/Job";
import Application from "@/models/Application";
import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";

export async function GET(req, context) {
    const auth = await getAuth();
    if (!auth || auth.role !== 'company') return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { params } = context;
    const p = await params;
    await connectDB();

    const job = await Job.findOne({ _id: p.jobId, companyId: auth.userId });
    if (!job) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const apps = await Application.find({ jobId: p.jobId }).populate('seekerId', 'name email skills education').sort({ createdAt: -1 }).lean();
    const data = apps.map(a => ({
        ...a,
        _id: a._id.toString(),
        jobId: a.jobId.toString(),
        seekerId: { ...a.seekerId, _id: a.seekerId._id.toString() }
    }));

    return NextResponse.json(data);
}
