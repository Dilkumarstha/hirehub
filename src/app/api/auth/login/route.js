import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const { email, password } = await req.json();
        await connectDB();

        const user = await User.findOne({ email, password }).lean();
        if (!user) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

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
