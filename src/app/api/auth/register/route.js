import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const data = await req.json();
        await connectDB();

        const existing = await User.findOne({ email: data.email });
        if (existing) return NextResponse.json({ error: "Email already used" }, { status: 400 });

        const user = await User.create(data);
        const cookieStore = await cookies();
        cookieStore.set("job_portal_auth", JSON.stringify({ userId: user._id.toString(), role: user.role }), {
            httpOnly: true,
            path: "/",
        });

        return NextResponse.json({ success: true, role: user.role });
    } catch (err) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
