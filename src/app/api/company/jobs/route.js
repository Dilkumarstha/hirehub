import connectDB from "@/lib/mongodb";
import Job from "@/models/Job";
import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";

export async function GET(req) {
    const auth = await getAuth();
    if (!auth || auth.role !== 'company') return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    await connectDB();

    const jobs = await Job.find({ companyId: auth.userId }).sort({ createdAt: -1 }).lean();
    return NextResponse.json(jobs.map(j => ({ ...j, _id: j._id.toString(), companyId: j.companyId.toString() })));
}
