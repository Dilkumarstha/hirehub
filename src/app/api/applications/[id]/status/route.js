import connectDB from "@/lib/mongodb";
import Application from "@/models/Application";
import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";

export async function PATCH(req, context) {
    const auth = await getAuth();
    if (!auth || auth.role !== 'company') return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { params } = context;
    const p = await params;
    await connectDB();

    try {
        const { status, message } = await req.json();
        const updatePayload = { status };
        if (message !== undefined) updatePayload.interviewMessage = message;

        await Application.findByIdAndUpdate(p.id, updatePayload);
        return NextResponse.json({ success: true });
    } catch (e) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
