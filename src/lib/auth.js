import { cookies } from "next/headers";

export async function getAuth() {
    const cookieStore = await cookies();
    const authCookie = cookieStore.get("job_portal_auth")?.value;
    if (!authCookie) return null;
    return JSON.parse(authCookie);
}
