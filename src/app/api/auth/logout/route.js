import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
    const cookieStore = await cookies();
    cookieStore.delete("job_portal_auth");
    return NextResponse.json({ success: true });
}
