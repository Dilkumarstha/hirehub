"use server";

import connectDB from "./mongodb";
import User from "@/models/User";
import Job from "@/models/Job";
import Application from "@/models/Application";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// A simple utility to parse the session cookie for this demo
async function getAuth() {
    const cookieStore = await cookies();
    const authCookie = cookieStore.get("job_portal_auth")?.value;
    if (!authCookie) return null;
    return JSON.parse(authCookie);
}

export async function loginAction(email, password) {
    await connectDB();
    const user = await User.findOne({ email, password }).lean();
    if (!user) throw new Error("Invalid credentials");

    const cookieStore = await cookies();
    cookieStore.set("job_portal_auth", JSON.stringify({ userId: user._id.toString(), role: user.role }), {
        httpOnly: true,
        path: "/",
    });
    return { userId: user._id.toString(), role: user.role };
}

export async function registerAction(data) {
    await connectDB();
    const existing = await User.findOne({ email: data.email });
    if (existing) throw new Error("Email already used");

    const user = await User.create(data);
    const cookieStore = await cookies();
    cookieStore.set("job_portal_auth", JSON.stringify({ userId: user._id.toString(), role: user.role }), {
        httpOnly: true,
        path: "/",
    });
    return { userId: user._id.toString(), role: user.role };
}

export async function logoutAction() {
    const cookieStore = await cookies();
    cookieStore.delete("job_portal_auth");
    redirect("/");
}

export async function getJobsAction(filters = {}) {
    await connectDB();
    const query = {};
    if (filters.search) query.title = { $regex: filters.search, $options: "i" };
    if (filters.location) query.location = { $regex: filters.location, $options: "i" };
    if (filters.jobType) query.jobType = filters.jobType;

    // Returning lean() objects which are JSON serializable
    const jobs = await Job.find(query).populate('companyId', 'companyName').sort({ createdAt: -1 }).lean();
    // Stringify ObjectIds
    return jobs.map(j => ({ ...j, _id: j._id.toString(), companyId: j.companyId ? { ...j.companyId, _id: j.companyId._id.toString() } : null }));
}

export async function getJobAction(id) {
    await connectDB();
    const job = await Job.findById(id).populate('companyId', 'companyName description').lean();
    if (!job) return null;
    return { ...job, _id: job._id.toString(), companyId: { ...job.companyId, _id: job.companyId._id.toString() } };
}

export async function createJobAction(data) {
    const auth = await getAuth();
    if (!auth || auth.role !== 'company') throw new Error("Unauthorized");
    await connectDB();
    await Job.create({ ...data, companyId: auth.userId });
    revalidatePath('/company/dashboard');
}

export async function deleteJobAction(id) {
    const auth = await getAuth();
    if (!auth || auth.role !== 'company') throw new Error("Unauthorized");
    await connectDB();
    await Job.findByIdAndDelete(id);
    // Also delete applications
    await Application.deleteMany({ jobId: id });
    revalidatePath('/company/dashboard');
}

export async function checkApplicationAction(jobId) {
    const auth = await getAuth();
    if (!auth || auth.role !== 'seeker') return false;
    await connectDB();
    const existing = await Application.findOne({ jobId, seekerId: auth.userId });

    // If an application exists but was rejected, we pretend they haven't applied so they can retry.
    if (existing && existing.status === 'rejected') {
        return false;
    }
    return !!existing;
}

export async function applyJobAction(formData) {
    const auth = await getAuth();
    if (!auth || auth.role !== 'seeker') throw new Error("Unauthorized");
    await connectDB();

    const jobId = formData.get("jobId");
    const existing = await Application.findOne({ jobId, seekerId: auth.userId });

    if (existing) {
        if (existing.status === 'rejected') {
            // Delete the old rejected application to allow a fresh retry
            await Application.findByIdAndDelete(existing._id);
        } else {
            return { error: "Already applied" };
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
        } catch (e) { } // ignore if exists
        const filename = `${Date.now()}-${cvFile.name}`;
        await writeFile(path.join(uploadDir, filename), buffer);
        cvUrl = `/uploads/${filename}`;
    }

    const coverLetter = formData.get("coverLetter");

    await Application.create({ jobId, seekerId: auth.userId, cvUrl, coverLetter });
    revalidatePath('/seeker/dashboard');
    revalidatePath(`/jobs/${jobId}`);
    return { success: true };
}

export async function toggleSaveJobAction(jobId) {
    const auth = await getAuth();
    if (!auth || auth.role !== 'seeker') throw new Error("Unauthorized");
    await connectDB();

    const user = await User.findById(auth.userId);
    if (!user) throw new Error("User not found");

    const isSaved = user.savedJobs?.includes(jobId);
    if (isSaved) {
        user.savedJobs = user.savedJobs.filter(id => id.toString() !== jobId);
    } else {
        if (!user.savedJobs) user.savedJobs = [];
        user.savedJobs.push(jobId);
    }

    await user.save();
    revalidatePath('/');
    revalidatePath(`/jobs/${jobId}`);
    return { isSaved: !isSaved };
}

export async function getSavedJobsAction() {
    const auth = await getAuth();
    if (!auth || auth.role !== 'seeker') throw new Error("Unauthorized");
    await connectDB();

    const user = await User.findById(auth.userId).populate({
        path: 'savedJobs',
        populate: { path: 'companyId', select: 'companyName' }
    }).lean();

    return user.savedJobs?.map(j => ({
        ...j,
        _id: j._id.toString(),
        companyId: j.companyId ? { ...j.companyId, _id: j.companyId._id.toString() } : null
    })) || [];
}

export async function getSeekerApplicationsAction() {
    const auth = await getAuth();
    if (!auth || auth.role !== 'seeker') throw new Error("Unauthorized");
    await connectDB();
    const apps = await Application.find({ seekerId: auth.userId }).populate({
        path: 'jobId',
        populate: { path: 'companyId', select: 'companyName' }
    }).sort({ createdAt: -1 }).lean();

    return apps.map(a => ({
        ...a,
        _id: a._id.toString(),
        jobId: a.jobId ? { ...a.jobId, _id: a.jobId._id.toString(), companyId: a.jobId.companyId ? { companyName: a.jobId.companyId.companyName } : null } : null,
        seekerId: a.seekerId.toString()
    }));
}

export async function getCompanyJobsAction() {
    const auth = await getAuth();
    if (!auth || auth.role !== 'company') throw new Error("Unauthorized");
    await connectDB();
    const jobs = await Job.find({ companyId: auth.userId }).sort({ createdAt: -1 }).lean();
    return jobs.map(j => ({ ...j, _id: j._id.toString(), companyId: j.companyId.toString() }));
}

export async function getJobApplicantsAction(jobId) {
    const auth = await getAuth();
    if (!auth || auth.role !== 'company') throw new Error("Unauthorized");
    await connectDB();

    // Verify job belongs to company
    const job = await Job.findOne({ _id: jobId, companyId: auth.userId });
    if (!job) throw new Error("Unauthorized");

    const apps = await Application.find({ jobId }).populate('seekerId', 'name email skills education').sort({ createdAt: -1 }).lean();
    return apps.map(a => ({
        ...a,
        _id: a._id.toString(),
        jobId: a.jobId.toString(),
        seekerId: { ...a.seekerId, _id: a.seekerId._id.toString() }
    }));
}

export async function approveApplicantAction(appId, message) {
    const auth = await getAuth();
    if (!auth || auth.role !== 'company') throw new Error("Unauthorized");
    await connectDB();
    await Application.findByIdAndUpdate(appId, { status: 'approved', interviewMessage: message });
    revalidatePath('/company/dashboard');
}

export async function rejectApplicantAction(appId) {
    const auth = await getAuth();
    if (!auth || auth.role !== 'company') throw new Error("Unauthorized");
    await connectDB();
    await Application.findByIdAndUpdate(appId, { status: 'rejected' });
    revalidatePath('/company/dashboard');
}

export async function getUserProfileAction() {
    const auth = await getAuth();
    if (!auth) return null;
    await connectDB();
    const user = await User.findById(auth.userId).lean();
    if (!user) return null;
    return { ...user, _id: user._id.toString() };
}

export async function updateUserProfileAction(formData) {
    const auth = await getAuth();
    if (!auth) throw new Error("Unauthorized");
    await connectDB();

    // We filter out any sensitive fields that should not be updated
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

    await User.findByIdAndUpdate(auth.userId, updates);
    revalidatePath('/profile');
    return { success: true };
}
