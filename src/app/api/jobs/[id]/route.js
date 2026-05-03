import connectDB from "@/lib/mongodb";
import Job from "@/models/Job";
import Application from "@/models/Application";
import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";

export async function GET(req, context) {
    const { params } = context;
    const p = await params;
    await connectDB();

    const job = await Job.findById(p.id).populate('companyId', 'companyName description').lean();
    if (!job) return NextResponse.json({ error: "Not found" }, { status: 404 });

    return NextResponse.json({
        ...job,
        _id: job._id.toString(),
        companyId: job.companyId ? { ...job.companyId, _id: job.companyId._id.toString() } : null
    });
}

export async function DELETE(req, context) {
    const auth = await getAuth();
    if (!auth || auth.role !== 'company') return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { params } = context;
    const p = await params;
    await connectDB();

    await Job.findOneAndDelete({ _id: p.id, companyId: auth.userId });
    await Application.deleteMany({ jobId: p.id });

    return NextResponse.json({ success: true });
}
