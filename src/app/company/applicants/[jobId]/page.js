import { getJobApplicantsAction, getJobAction, approveApplicantAction, rejectApplicantAction, updateApplicantMessageAction, deleteApplicantMessageAction } from "@/lib/actions";
import Link from "next/link";
import { ArrowLeft, CheckCircle, XCircle, Clock, UploadCloud, FileText } from "lucide-react";
import { revalidatePath } from "next/cache";
import ApplicantMessage from "@/components/ApplicantMessage";
import { AnimatedHeader, AnimatedList, AnimatedItem, AnimatedSection } from "@/components/PageAnimations";

export default async function JobApplicants({ params }) {
    const p = await params;
    const job = await getJobAction(p.jobId);
    const applicants = await getJobApplicantsAction(p.jobId);

    async function approve(formData) {
        "use server";
        const appId = formData.get("appId");
        const message = formData.get("message");
        await approveApplicantAction(appId, message);
    }

    async function reject(formData) {
        "use server";
        const appId = formData.get("appId");
        await rejectApplicantAction(appId);
    }

    async function updateMessage(formData) {
        "use server";
        const appId = formData.get("appId");
        const message = formData.get("message");
        await updateApplicantMessageAction(appId, message);
    }

    async function deleteMessage(formData) {
        "use server";
        const appId = formData.get("appId");
        await deleteApplicantMessageAction(appId);
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link href="/company/dashboard" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-700 mb-6 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-1" />
                Back to Dashboard
            </Link>

            <AnimatedHeader className="mb-8 border-b border-gray-100 pb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Applicants for: {job?.title}</h1>
                <p className="text-gray-500 text-lg">Total Applicants: {applicants.length}</p>
            </AnimatedHeader>

            {applicants.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center text-gray-500">
                    No one has applied for this job yet.
                </div>
            ) : (
                <AnimatedList className="grid gap-6">
                    {applicants.map((app) => (
                        <AnimatedItem key={app._id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-gray-900 mb-1 flex items-center">
                                        <Link href={`/seeker/${app.seekerId._id}`} className="hover:text-blue-600 transition-colors">
                                            {app.seekerId.name}
                                        </Link>
                                    </h3>
                                    <p className="text-blue-600 font-medium mb-3">{app.seekerId.email}</p>

                                    {app.seekerId.education && (
                                        <div className="mb-2">
                                            <span className="text-gray-500 font-medium mr-2">Education:</span>
                                            <span className="text-gray-800">{app.seekerId.education}</span>
                                        </div>
                                    )}

                                    {app.seekerId.skills && app.seekerId.skills.length > 0 && (
                                        <div>
                                            <span className="text-gray-500 font-medium mr-2 block mb-1">Skills:</span>
                                            <div className="flex flex-wrap gap-2">
                                                {app.seekerId.skills.map(s => (
                                                    <span key={s} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium">
                                                        {s}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {app.coverLetter && (
                                        <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                                            <span className="text-sm font-bold text-gray-700 block mb-2">Cover Letter:</span>
                                            <p className="text-gray-600 text-sm whitespace-pre-wrap">{app.coverLetter}</p>
                                        </div>
                                    )}

                                    {app.cvUrl && (
                                        <div className="mt-4">
                                            <a
                                                href={app.cvUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-bold hover:bg-indigo-100 transition-colors border border-indigo-200"
                                            >
                                                <UploadCloud className="w-4 h-4 mr-2" />
                                                Download CV / Resume
                                            </a>
                                        </div>
                                    )}
                                </div>

                                <div className="md:border-l border-gray-100 md:pl-6 w-full md:w-80">
                                    <div className="mb-4">
                                        <span className="block text-sm font-medium text-gray-500 mb-1">Status</span>
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium border capitalize
                      ${app.status === 'approved' ? 'bg-green-50 text-green-700 border-green-200' :
                                                app.status === 'rejected' ? 'bg-red-50 text-red-700 border-red-200' :
                                                    'bg-yellow-50 text-yellow-700 border-yellow-200'}
                    `}>
                                            {app.status === 'approved' && <CheckCircle className="w-4 h-4 mr-1" />}
                                            {app.status === 'rejected' && <XCircle className="w-4 h-4 mr-1" />}
                                            {app.status === 'pending' && <Clock className="w-4 h-4 mr-1" />}
                                            {app.status}
                                        </span>
                                    </div>

                                    {app.status === 'pending' && (
                                        <div className="space-y-3">
                                            <form action={approve} className="space-y-2">
                                                <input type="hidden" name="appId" value={app._id} />
                                                <input
                                                    name="message"
                                                    required
                                                    placeholder="Interview details/Msg..."
                                                    className="w-full text-sm border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500 px-3 py-2 outline-none shadow-sm"
                                                />
                                                <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-medium text-sm transition-colors">
                                                    Approve & Send Message
                                                </button>
                                            </form>
                                            <form action={reject}>
                                                <input type="hidden" name="appId" value={app._id} />
                                                <button type="submit" className="w-full bg-red-50 hover:bg-red-100 text-red-700 px-4 py-2 rounded font-medium text-sm transition-colors border border-red-200">
                                                    Reject Candidate
                                                </button>
                                            </form>
                                        </div>
                                    )}

                                    {app.status === 'approved' && (
                                        <ApplicantMessage
                                            appId={app._id}
                                            initialMessage={app.interviewMessage}
                                            updateAction={updateMessage}
                                            deleteAction={deleteMessage}
                                        />
                                    )}
                                </div>
                            </div>
                        </AnimatedItem>
                    ))}
                </AnimatedList>
            )}
        </div>
    );
}
