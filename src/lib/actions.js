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

export async function loginAction(email, password, role) {
    await connectDB();
    const user = await User.findOne({ email, password }).lean();
    if (!user) throw new Error("Invalid credentials");

    // Ensure the user actually has the role they selected on the login page
    if (role && user.role !== role) {
        throw new Error(`This account is registered as a ${user.role}, not an ${role}.`);
    }

    const cookieStore = await cookies();
    const sessionData = { userId: user._id.toString(), role: user.role };
    // For employees, embed their company's ID so actions can use it without extra DB hits
    if (user.role === 'employee' && user.employeeOf) {
        sessionData.companyId = user.employeeOf.toString();
    }
    cookieStore.set("job_portal_auth", JSON.stringify(sessionData), {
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
    if (filters.search) {
        const matchingCompanies = await User.find({ role: 'company', companyName: { $regex: filters.search, $options: "i" } }).select('_id');
        const companyIds = matchingCompanies.map(c => c._id);

        const keywords = filters.search.split(/\s+/).filter(k => k.length > 1);

        query.$or = [];

        // Match the full phrase first (higher precision)
        query.$or.push({ title: { $regex: filters.search, $options: "i" } });
        query.$or.push({ requiredSkills: { $regex: filters.search, $options: "i" } });
        query.$or.push({ description: { $regex: filters.search, $options: "i" } });

        // Match individual words if there are multiple
        if (keywords.length > 1) {
            keywords.forEach(word => {
                query.$or.push({ title: { $regex: word, $options: "i" } });
                query.$or.push({ requiredSkills: { $regex: word, $options: "i" } });
            });
        }

        if (companyIds.length > 0) {
            query.$or.push({ companyId: { $in: companyIds } });
        }
    }
    if (filters.location) query.location = { $regex: filters.location, $options: "i" };
    if (filters.jobType) query.jobType = filters.jobType;

    const auth = await getAuth();
    const hasSearch = !!(filters.search || filters.location || filters.jobType);
    let user = null;

    if (auth && auth.role === 'seeker') {
        if (hasSearch) {
            // Use findByIdAndUpdate to bypass potential validation issues on other fields during history updates
            user = await User.findByIdAndUpdate(
                auth.userId,
                {
                    $push: {
                        searchHistory: {
                            $each: [{
                                term: (filters.search || "").trim(),
                                location: (filters.location || "").trim(),
                                jobType: filters.jobType || ""
                            }],
                            $slice: -50 // Keep last 50
                        }
                    }
                },
                { new: true }
            );
        } else {
            user = await User.findById(auth.userId).lean();
        }
    }

    const jobs = await Job.find(query).populate('companyId', 'companyName profilePic').lean();

    const serializedJobs = jobs.map(job => ({
        ...job,
        _id: job._id.toString(),
        companyId: job.companyId ? { ...job.companyId, _id: job.companyId._id.toString() } : null
    }));

    const seekerSkills = (user?.skills || []).map(s => s.toLowerCase());
    const seekerDesignation = (user?.designation || "").toLowerCase();
    const searchHistory = user?.searchHistory || [];

    // Calculate relevance for all results
    const scoredJobs = serializedJobs.map(job => {
        let score = 0;
        const title = (job.title || "").toLowerCase();
        const desc = (job.description || "").toLowerCase();
        const jobSkills = (job.requiredSkills || []).map(s => s.toLowerCase());
        const companyName = (job.companyId?.companyName || "").toLowerCase();

        // 1. ACTIVE SEARCH INTENT (Primary Driver)
        if (filters.search) {
            const searchTerms = filters.search.toLowerCase().split(/\s+/).filter(t => t.length > 1);
            const fullTerm = filters.search.toLowerCase();
            if (title.includes(fullTerm)) score += 200;
            else if (jobSkills.some(s => s.includes(fullTerm))) score += 150;
            searchTerms.forEach(term => {
                if (title.includes(term)) score += 60;
                if (jobSkills.some(s => s.includes(term))) score += 40;
                if (companyName.includes(term)) score += 30;
            });
        }

        // 2. PROFILE RELEVANCE
        if (user) {
            seekerSkills.forEach(skill => {
                if (title.includes(skill)) score += 20;
                if (jobSkills.includes(skill)) score += 25;
            });
            if (seekerDesignation && title.includes(seekerDesignation)) score += 40;
        }

        // 3. SEARCH HISTORY (Personalized Memory)
        // We look at the last 20 history items and match them against the job
        searchHistory.slice(-20).forEach(h => {
            let historyBoost = 0;

            // Keyword Match (split search term into tokens for fuzzy match)
            if (h.term) {
                const hKeywords = h.term.toLowerCase().split(/\s+/).filter(t => t.length > 1);
                hKeywords.forEach(kw => {
                    if (title.includes(kw)) historyBoost += 20;
                    if (jobSkills.some(s => s.includes(kw))) historyBoost += 15;
                    if (companyName.includes(kw)) historyBoost += 10;
                });
                // Bonus for exact phrase match
                if (title.includes(h.term.toLowerCase())) historyBoost += 30;
            }

            // Location Match
            if (h.location && (job.location || "").toLowerCase().includes(h.location.toLowerCase())) {
                historyBoost += 40;
            }

            // Job Type Match
            if (h.jobType && job.jobType === h.jobType) {
                historyBoost += 25;
            }

            score += historyBoost;
        });

        return { ...job, relevanceScore: score };
    });

    // Final Sort: Relevance Score -> Date
    scoredJobs.sort((a, b) => {
        if (b.relevanceScore !== a.relevanceScore) {
            return b.relevanceScore - a.relevanceScore;
        }
        return new Date(b.createdAt) - new Date(a.createdAt);
    });

    return scoredJobs;
}

export async function getJobAction(id) {
    await connectDB();
    const job = await Job.findById(id).populate('companyId', 'companyName description profilePic').lean();
    if (!job) return null;
    return { ...job, _id: job._id.toString(), companyId: { ...job.companyId, _id: job.companyId._id.toString() } };
}

export async function createJobAction(data) {
    const auth = await getAuth();
    if (!auth || (auth.role !== 'company' && auth.role !== 'employee')) throw new Error("Unauthorized");
    await connectDB();

    // Employees post jobs on behalf of their company
    const companyOwnerId = auth.role === 'employee' ? auth.companyId : auth.userId;
    const jobData = { ...data, companyId: companyOwnerId };
    if (jobData.requiredSkills && typeof jobData.requiredSkills === 'string') {
        jobData.requiredSkills = jobData.requiredSkills.split(',').map(s => s.trim()).filter(Boolean);
    }

    await Job.create(jobData);
    revalidatePath('/company/dashboard');
}

export async function updateJobAction(id, data) {
    const auth = await getAuth();
    if (!auth || (auth.role !== 'company' && auth.role !== 'employee')) throw new Error("Unauthorized");
    await connectDB();

    const companyOwnerId = auth.role === 'employee' ? auth.companyId : auth.userId;
    const job = await Job.findOne({ _id: id, companyId: companyOwnerId });
    if (!job) throw new Error("Job not found or unauthorized");

    const jobData = { ...data };
    if (jobData.requiredSkills !== undefined) {
        if (typeof jobData.requiredSkills === 'string' && jobData.requiredSkills.trim() !== '') {
            jobData.requiredSkills = jobData.requiredSkills.split(',').map(s => s.trim()).filter(Boolean);
        } else {
            jobData.requiredSkills = [];
        }
    }

    await Job.findByIdAndUpdate(id, jobData);
    revalidatePath('/company/dashboard');
    revalidatePath(`/jobs/${id}`);
}

export async function deleteJobAction(id) {
    const auth = await getAuth();
    if (!auth || (auth.role !== 'company' && auth.role !== 'employee')) throw new Error("Unauthorized");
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

    // Check deadline
    const job = await Job.findById(jobId);
    if (!job) throw new Error("Job not found");
    if (job.deadline) {
        // We set deadline to End Of Day of that UTC date to be fair
        const deadlineDate = new Date(job.deadline);
        deadlineDate.setUTCHours(23, 59, 59, 999);
        if (new Date() > deadlineDate) {
            throw new Error("Application deadline has passed");
        }
    }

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
        const safeName = cvFile.name.replace(/[^a-zA-Z0-9.\-_]/g, '_');
        const filename = `${Date.now()}-${safeName}`;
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
        populate: { path: 'companyId', select: 'companyName profilePic' }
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
        populate: { path: 'companyId', select: 'companyName profilePic' }
    }).sort({ createdAt: -1 }).lean();

    return apps.map(a => ({
        ...a,
        _id: a._id.toString(),
        jobId: a.jobId ? { ...a.jobId, _id: a.jobId._id.toString(), companyId: a.jobId.companyId ? { companyName: a.jobId.companyId.companyName, profilePic: a.jobId.companyId.profilePic } : null } : null,
        seekerId: a.seekerId.toString()
    }));
}

export async function getCompanyJobsAction() {
    const auth = await getAuth();
    if (!auth || (auth.role !== 'company' && auth.role !== 'employee')) throw new Error("Unauthorized");
    await connectDB();
    const companyOwnerId = auth.role === 'employee' ? auth.companyId : auth.userId;
    const jobs = await Job.find({ companyId: companyOwnerId }).sort({ createdAt: -1 }).lean();
    return jobs.map(j => ({ ...j, _id: j._id.toString(), companyId: j.companyId.toString() }));
}

export async function getJobApplicantsAction(jobId) {
    const auth = await getAuth();
    if (!auth || (auth.role !== 'company' && auth.role !== 'employee')) throw new Error("Unauthorized");
    await connectDB();

    // Verify job belongs to company (or employee's company)
    const companyOwnerId = auth.role === 'employee' ? auth.companyId : auth.userId;
    const job = await Job.findOne({ _id: jobId, companyId: companyOwnerId });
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
    if (!auth || (auth.role !== 'company' && auth.role !== 'employee')) throw new Error("Unauthorized");
    await connectDB();
    await Application.findByIdAndUpdate(appId, { status: 'approved', interviewMessage: message });
    revalidatePath('/company/dashboard');
}

export async function updateApplicantMessageAction(appId, message) {
    const auth = await getAuth();
    if (!auth || (auth.role !== 'company' && auth.role !== 'employee')) throw new Error("Unauthorized");
    await connectDB();
    await Application.findByIdAndUpdate(appId, { interviewMessage: message });
    revalidatePath('/company/dashboard');
}

export async function deleteApplicantMessageAction(appId) {
    const auth = await getAuth();
    if (!auth || (auth.role !== 'company' && auth.role !== 'employee')) throw new Error("Unauthorized");
    await connectDB();
    await Application.findByIdAndUpdate(appId, { $unset: { interviewMessage: "" } });
    revalidatePath('/company/dashboard');
}

export async function rejectApplicantAction(appId) {
    const auth = await getAuth();
    if (!auth || (auth.role !== 'company' && auth.role !== 'employee')) throw new Error("Unauthorized");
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

    const data = { ...user, _id: user._id.toString() };
    if (data.employeeOf) data.employeeOf = data.employeeOf.toString();

    // Ensure all internal ObjectIDs in arrays are strings
    if (data.savedJobs) data.savedJobs = data.savedJobs.map(id => id.toString());
    if (data.searchHistory) {
        data.searchHistory = data.searchHistory.map(item => ({
            ...item,
            _id: item._id ? item._id.toString() : undefined,
            timestamp: item.timestamp ? item.timestamp.toISOString() : undefined
        }));
    }

    // Remove irrelevant fields based on role
    if (data.role === 'company' || data.role === 'employee') {
        const seekerFields = ['skills', 'education', 'gender', 'dateOfBirth', 'sectors', 'designation', 'aboutMe', 'cvUrl', 'projects', 'experience', 'achievements', 'training', 'languages', 'savedJobs', 'searchHistory'];
        seekerFields.forEach(field => delete data[field]);
    } else if (data.role === 'seeker') {
        const companyFields = ['companyName', 'description', 'location', 'employeeOf', 'employeeRole', 'companyEmail', 'companyPhone', 'website'];
        companyFields.forEach(field => delete data[field]);
    }

    return data;
}

export async function updateUserProfileAction(formData) {
    const auth = await getAuth();
    if (!auth) throw new Error("Unauthorized");
    await connectDB();

    // We filter out any sensitive fields that should not be updated
    const updates = {};
    for (const [key, value] of formData.entries()) {
        if (!['email', 'password', 'role', 'profilePic'].includes(key) && value !== '') {
            updates[key] = value;
        }
    }

    if (updates.skills && typeof updates.skills === 'string') {
        updates.skills = updates.skills.split(',').map(s => s.trim());
    }

    if (updates.sectors && typeof updates.sectors === 'string') {
        updates.sectors = updates.sectors.split(',').map(s => s.trim());
    }

    ['projects', 'experience', 'achievements', 'training', 'languages'].forEach(field => {
        if (updates[field] && typeof updates[field] === 'string') {
            try {
                updates[field] = JSON.parse(updates[field]);
            } catch (e) {
                console.error("Failed to parse", field, updates[field]);
            }
        }
    });

    const profilePicFile = formData.get("profilePic");
    if (profilePicFile && profilePicFile.size > 0) {
        const bytes = await profilePicFile.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const { writeFile, mkdir } = await import('fs/promises');
        const path = await import('path');
        const uploadDir = path.join(process.cwd(), 'public/uploads');
        try {
            await mkdir(uploadDir, { recursive: true });
        } catch (e) { }
        const filename = `${Date.now()}-pic-${profilePicFile.name.replace(/[^a-zA-Z0-9.\-_]/g, '')}`;
        await writeFile(path.join(uploadDir, filename), buffer);
        updates.profilePic = `/uploads/${filename}`;
    }

    await User.findByIdAndUpdate(auth.userId, updates);
    revalidatePath('/profile');
    return { success: true };
}

// ─── EMPLOYEE MANAGEMENT ───────────────────────────────────────────────────

export async function getCompanyEmployeesAction() {
    const auth = await getAuth();
    if (!auth || auth.role !== 'company') throw new Error("Unauthorized");
    await connectDB();
    const employees = await User.find({ employeeOf: auth.userId, role: 'employee' })
        .select('name email employeeRole createdAt')
        .sort({ createdAt: -1 })
        .lean();
    return employees.map(e => ({ ...e, _id: e._id.toString() }));
}

export async function addEmployeeAction(data) {
    const auth = await getAuth();
    if (!auth || auth.role !== 'company') throw new Error("Unauthorized");
    await connectDB();

    const { name, email, password, employeeRole } = data;
    if (!name || !email || !password) throw new Error("Name, email and password are required");

    const existing = await User.findOne({ email });
    if (existing) throw new Error("An account with this email already exists");

    await User.create({
        name,
        email,
        password,
        role: 'employee',
        employeeOf: auth.userId,
        employeeRole: employeeRole || '',
    });
    revalidatePath('/company/dashboard');
    return { success: true };
}

export async function removeEmployeeAction(employeeId) {
    const auth = await getAuth();
    if (!auth || auth.role !== 'company') throw new Error("Unauthorized");
    await connectDB();

    // Safety: only delete if they actually belong to this company
    const employee = await User.findOne({ _id: employeeId, employeeOf: auth.userId, role: 'employee' });
    if (!employee) throw new Error("Employee not found");

    await User.findByIdAndDelete(employeeId);
    revalidatePath('/company/dashboard');
    return { success: true };
}

// Returns the company details + the employee's role title for employee accounts
export async function getMyCompanyInfoAction() {
    const auth = await getAuth();
    if (!auth || auth.role !== 'employee') return null;
    await connectDB();

    // Fetch the employee themselves (to get their title)
    const me = await User.findById(auth.userId).select('name email employeeRole employeeOf').lean();
    if (!me || !me.employeeOf) return null;

    // Fetch the company they belong to
    const company = await User.findById(me.employeeOf)
        .select('companyName name location profilePic description')
        .lean();
    if (!company) return null;

    return {
        companyId: company._id.toString(),
        companyName: company.companyName || company.name,
        companyLocation: company.location || '',
        companyPic: company.profilePic || null,
        companyDescription: company.description || '',
        myName: me.name,
        myEmail: me.email,
        myTitle: me.employeeRole || '',
    };
}

export async function getPortalStatsAction() {
    await connectDB();
    const activeJobs = await Job.countDocuments();
    const companies = await User.countDocuments({ role: 'company' });
    const candidates = await User.countDocuments({ role: 'seeker' });
    return { activeJobs, companies, candidates };
}

export async function getPublicCompanyAction(companyId) {
    await connectDB();
    const company = await User.findById(companyId).lean();
    if (!company || company.role !== 'company') return null;
    const jobs = await Job.find({ companyId }).sort({ createdAt: -1 }).lean();
    return JSON.parse(JSON.stringify({
        ...company,
        _id: company._id.toString(),
        postedJobs: jobs.map(j => ({ ...j, _id: j._id.toString(), companyId: j.companyId.toString() }))
    }));
}

export async function getPublicSeekerAction(seekerId) {
    await connectDB();
    const seeker = await User.findById(seekerId).lean();
    if (!seeker || seeker.role !== 'seeker') return null;
    return { ...seeker, _id: seeker._id.toString() };
}

export async function deleteAccountAction() {
    const auth = await getAuth();
    if (!auth) throw new Error("Unauthorized");
    await connectDB();

    const userId = auth.userId;
    const role = auth.role;

    if (role === 'seeker') {
        // Delete all applications submitted by this seeker
        await Application.deleteMany({ seekerId: userId });
        // Delete the user record
        await User.findByIdAndDelete(userId);
    } else if (role === 'company') {
        // 1. Find all jobs posted by this company
        const companyJobs = await Job.find({ companyId: userId }).select('_id');
        const jobIds = companyJobs.map(j => j._id);

        // 2. Delete all applications for those jobs
        if (jobIds.length > 0) {
            await Application.deleteMany({ jobId: { $in: jobIds } });
        }

        // 3. Delete all jobs
        await Job.deleteMany({ companyId: userId });

        // 4. Delete all employees of this company
        await User.deleteMany({ employeeOf: userId });

        // 5. Finally delete the company account
        await User.findByIdAndDelete(userId);
    } else if (role === 'employee') {
        // Employees deleting their account won't affect company jobs
        await User.findByIdAndDelete(userId);
    }

    // Logout and redirect
    const cookieStore = await cookies();
    cookieStore.delete("job_portal_auth");
    redirect("/");
}

export async function getEmployeeProfileAction(employeeId) {
    const auth = await getAuth();
    if (!auth) throw new Error("Unauthorized");
    await connectDB();
    const employee = await User.findById(employeeId).lean();
    if (!employee || employee.role !== 'employee') return null;

    // Verify ownership or self-view
    const isOwner = auth.role === 'company' && employee.employeeOf.toString() === auth.userId;
    const isSelf = auth.role === 'employee' && employee._id.toString() === auth.userId;

    if (!isOwner && !isSelf) {
        throw new Error("You do not have permission to view this profile");
    }

    const data = { ...employee, _id: employee._id.toString() };
    if (data.employeeOf) data.employeeOf = data.employeeOf.toString();

    return data;
}
