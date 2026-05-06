import connectDB from "@/lib/mongodb";
import Application from "@/models/Application";
import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";

export async function POST(req) {
    const auth = await getAuth();
    if (!auth || auth.role !== 'seeker') return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    await connectDB();

    try {
        const formData = await req.formData();
        const jobId = formData.get("jobId");

        let existing = await Application.findOne({ jobId, seekerId: auth.userId });
        if (existing) {
            if (existing.status === 'rejected') {
                await Application.findByIdAndDelete(existing._id);
            } else {
                return NextResponse.json({ error: "Already applied" }, { status: 400 });
            }
        }

        const cvFile = formData.get("cv");
        let cvUrl = "";
        if (cvFile && cvFile.size > 0) {
            const bytes = await cvFile.arrayBuffer();
            const buffer = Buffer.from(bytes);
            const { writeFile, mkdir } = await import('fs/promises');
            const path = await import('path');
            const uploadDir = path.join(process.cwd(), 'public/uploads');
            try {
                await mkdir(uploadDir, { recursive: true });
            } catch (e) { }
            const safeName = cvFile.name.replace(/[^a-zA-Z0-9.\-_]/g, '_');
            const filename = `${Date.now()}-${safeName}`;
            await writeFile(path.join(uploadDir, filename), buffer);
            cvUrl = `/uploads/${filename}`;
        }

        const coverLetter = formData.get("coverLetter");

        await Application.create({ jobId, seekerId: auth.userId, cvUrl, coverLetter });
        return NextResponse.json({ success: true });
    } catch (e) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
