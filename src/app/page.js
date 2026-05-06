import { getJobsAction, getUserProfileAction, getPortalStatsAction } from "@/lib/actions";
import { cookies } from "next/headers";
import AnimatedHome from "@/components/AnimatedHome";

export default async function Home({ searchParams }) {
  const p = await searchParams;
  const search = p?.search || '';
  const location = p?.location || '';
  const jobType = p?.jobType || '';

  const jobs = await getJobsAction({ search, location, jobType });
  const stats = await getPortalStatsAction();

  const cookieStore = await cookies();
  const authCookie = cookieStore.get("job_portal_auth")?.value;
  const auth = authCookie ? JSON.parse(authCookie) : null;
  const isSeeker = auth?.role === 'seeker';

  let userProfile = null;
  if (isSeeker) {
    userProfile = await getUserProfileAction();
  }

  const savedJobIds = (userProfile?.savedJobs || []).map(id => id.toString());

  return (
    <AnimatedHome
      jobs={jobs}
      stats={stats}
      isSeeker={isSeeker}
      savedJobIds={savedJobIds}
      search={search}
      location={location}
      jobType={jobType}
    />
  );
}

