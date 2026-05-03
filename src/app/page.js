import { getJobsAction, getUserProfileAction } from "@/lib/actions";
import Link from "next/link";
import { Search, MapPin, Briefcase, DollarSign, Calendar, TrendingUp, Users, Building2, ChevronRight } from "lucide-react";
import SaveJobButton from "@/components/SaveJobButton";
import { cookies } from "next/headers";

export default async function Home({ searchParams }) {
  const p = await searchParams;
  const search = p?.search || '';
  const location = p?.location || '';
  const jobType = p?.jobType || '';

  const jobs = await getJobsAction({ search, location, jobType });

  // Check auth to see if we can show saved state
  const cookieStore = await cookies();
  const authCookie = cookieStore.get("job_portal_auth")?.value;
  const auth = authCookie ? JSON.parse(authCookie) : null;
  const isSeeker = auth?.role === 'seeker';

  // Get user profile if seeker to check saved jobs
  let userProfile = null;
  if (isSeeker) {
    userProfile = await getUserProfileAction();
  }

  const savedJobsMap = new Set((userProfile?.savedJobs || []).map(id => id.toString()));

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Hero Section - Deep Modern Gradient & Glassmorphism */}
      <div className="relative bg-gradient-to-br from-blue-900 via-indigo-800 to-violet-900 text-white pt-24 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-500/20 blur-[100px]" />
          <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] rounded-full bg-violet-500/20 blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-sm font-medium mb-8 animate-fade-in-up">
            <span className="flex h-2 w-2 rounded-full bg-green-400 mr-2 animate-pulse"></span>
            Over {Math.max(jobs.length, 1200)}+ active jobs waiting for you
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">Dream Job</span> Today
          </h1>
          <p className="text-xl text-blue-100/90 max-w-2xl mx-auto mb-10 font-light hidden md:block">
            Discover opportunities from top companies around the world. Connect with employers who value your unique skills and build the career you deserve.
          </p>

          {/* Search Form - Glassmorphic */}
          <form className="max-w-5xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 p-2 md:p-3 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2 mt-8">
            <div className="flex-1 relative flex items-center bg-white/90 rounded-xl overflow-hidden">
              <Search className="absolute left-4 w-5 h-5 text-indigo-500" />
              <input
                name="search"
                defaultValue={search}
                placeholder="Job title, skills, or keywords"
                className="w-full pl-12 pr-4 py-4 text-gray-800 bg-transparent focus:outline-none placeholder-gray-500 font-medium"
              />
            </div>
            <div className="flex-1 relative flex items-center bg-white/90 rounded-xl overflow-hidden">
              <MapPin className="absolute left-4 w-5 h-5 text-indigo-500" />
              <input
                name="location"
                defaultValue={location}
                placeholder="City, state, or 'Remote'"
                className="w-full pl-12 pr-4 py-4 text-gray-800 bg-transparent focus:outline-none placeholder-gray-500 font-medium"
              />
            </div>
            <div className="flex-[0.8] relative flex items-center bg-white/90 rounded-xl overflow-hidden">
              <Briefcase className="absolute left-4 w-5 h-5 text-indigo-500" />
              <select name="jobType" defaultValue={jobType} className="w-full pl-12 pr-4 py-4 text-gray-800 bg-transparent focus:outline-none cursor-pointer appearance-none font-medium">
                <option value="">Any Type</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-indigo-500/30 whitespace-nowrap">
              Find Jobs
            </button>
          </form>

          {/* Quick Tags */}
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
            <span className="text-white/60">Popular:</span>
            {['Software Engineer', 'Product Manager', 'Remote', 'Marketing', 'React'].map((tag) => (
              <Link key={tag} href={`/?search=${tag}`} className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full transition-colors border border-white/10">
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Stats Bar */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 mb-16 hidden md:block">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 flex justify-around">
          <div className="flex items-center gap-4">
            <div className="bg-blue-50 p-4 rounded-xl text-blue-600"><Briefcase className="w-8 h-8" /></div>
            <div><p className="text-3xl font-bold text-gray-900">10k+</p><p className="text-sm font-medium text-gray-500">Active Jobs</p></div>
          </div>
          <div className="w-px bg-gray-100"></div>
          <div className="flex items-center gap-4">
            <div className="bg-indigo-50 p-4 rounded-xl text-indigo-600"><Building2 className="w-8 h-8" /></div>
            <div><p className="text-3xl font-bold text-gray-900">2,500+</p><p className="text-sm font-medium text-gray-500">Companies</p></div>
          </div>
          <div className="w-px bg-gray-100"></div>
          <div className="flex items-center gap-4">
            <div className="bg-emerald-50 p-4 rounded-xl text-emerald-600"><Users className="w-8 h-8" /></div>
            <div><p className="text-3xl font-bold text-gray-900">1.2M</p><p className="text-sm font-medium text-gray-500">Candidates</p></div>
          </div>
        </div>
      </div>

      {/* Job Listings */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 md:mt-0">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              {jobs.length > 0 ? "Recommended For You" : "No jobs found"}
            </h2>
            <p className="text-gray-500 mt-2 font-medium">Based on your recent activity and preferences</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map(job => (
            <div key={job._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col hover:shadow-xl hover:border-indigo-100 transition-all duration-300 group hover:-translate-y-1 relative">
              <div className="flex justify-between items-start mb-5">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl flex items-center justify-center border border-indigo-100/50 shadow-inner group-hover:bg-indigo-600 transition-colors duration-300">
                    <span className="text-indigo-600 font-bold text-xl group-hover:text-white transition-colors">{job.companyId?.companyName?.charAt(0) || <Building2 className="w-6 h-6" />}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 line-clamp-1 mb-1 group-hover:text-indigo-600 transition-colors">
                      {job.title}
                    </h3>
                    <p className="text-gray-500 text-sm font-medium flex items-center">
                      {job.companyId?.companyName || 'Unknown Company'}
                    </p>
                  </div>
                </div>
                {/* Save Job Button */}
                {isSeeker && <SaveJobButton jobId={job._id} initialSaved={savedJobsMap.has(job._id)} />}
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg text-xs font-bold">
                  {job.jobType}
                </span>
                {job.salary && (
                  <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-lg text-xs font-bold flex items-center">
                    <DollarSign className="w-3 h-3 mr-0.5" />
                    {job.salary}
                  </span>
                )}
                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-xs font-bold flex items-center">
                  <MapPin className="w-3 h-3 mr-1" />
                  {job.location}
                </span>
              </div>

              <div className="mt-auto pt-5 border-t border-gray-50 flex items-center justify-between">
                <div className="flex items-center text-gray-400 text-xs font-medium">
                  <Calendar className="w-3.5 h-3.5 mr-1.5" />
                  {new Date(job.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                </div>
                <Link href={`/jobs/${job._id}`} className="text-indigo-600 font-bold text-sm flex items-center hover:text-indigo-800 transition-colors group/btn">
                  View Role <ChevronRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
