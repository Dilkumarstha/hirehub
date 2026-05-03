import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";

export async function GET(req) {
    const auth = await getAuth();
    if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    await connectDB();

    const user = await User.findById(auth.userId).lean();
    if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ ...user, _id: user._id.toString() });
}

export async function PATCH(req) {
    const auth = await getAuth();
    if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    await connectDB();

    try {
        const formData = await req.formData();
        const updates = {};
        for (const [key, value] of formData.entries()) {
            if (!['email', 'password', 'role'].includes(key) && value !== '') {
                updates[key] = value;
            }
        }

        if (updates.skills && typeof updates.skills === 'string') {
            updates.skills = updates.skills.split(',').map(s => s.trim());
        }
        if (updates.sectors && typeof updates.sectors === 'string') {
            updates.sectors = updates.sectors.split(',').map(s => s.trim());
        }

        const updated = await User.findByIdAndUpdate(auth.userId, updates, { new: true });
        return NextResponse.json({ success: true, user: updated });
    } catch (e) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
