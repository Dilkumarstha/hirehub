import { getJobAction } from "@/lib/actions";
import { redirect } from "next/navigation";
import EditJobClient from "./EditJobClient";

export default async function EditJobPage({ params }) {
    const id = (await params).id;
    const job = await getJobAction(id);
    if (!job) {
        redirect("/company/dashboard");
    }
    return <EditJobClient job={job} />;
}
