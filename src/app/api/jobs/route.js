import connectDB from "@/lib/mongodb";
import Job from "@/models/Job";
import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";

export async function GET(req) {
    await connectDB();
    const url = new URL(req.url);
    const search = url.searchParams.get("search");
    const location = url.searchParams.get("location");
    const jobType = url.searchParams.get("jobType");

    const query = {};
    if (search) query.title = { $regex: search, $options: "i" };
    if (location) query.location = { $regex: location, $options: "i" };
    if (jobType) query.jobType = jobType;

    const jobs = await Job.find(query).populate('companyId', 'companyName').sort({ createdAt: -1 }).lean();
    return NextResponse.json(jobs.map(j => ({ ...j, _id: j._id.toString(), companyId: j.companyId ? { ...j.companyId, _id: j.companyId._id.toString() } : null })));
}

export async function POST(req) {
    const auth = await getAuth();
    if (!auth || auth.role !== 'company') return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    await connectDB();

    try {
        const data = await req.json();
        const job = await Job.create({ ...data, companyId: auth.userId });
        return NextResponse.json({ success: true, job });
    } catch (e) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
