import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Briefcase, MapPin, Building2, Eye, Lock, Search, ArrowRight } from "lucide-react";
import axios from "axios";

const Jobs = ({ user }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/jobs", { withCredentials: true });
        setJobs(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-800 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 font-medium">Loading jobs...</p>
        </div>
      </div>
    );
  }
  console.log("User:", user);
  if (!user || user.role !== "jobseeker") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-pink-50 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center p-8">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lock className="w-12 h-12 text-red-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Access Denied</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Only job seekers can view and apply for jobs. Please ensure you're logged in with the correct account type.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-pink-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-800 to-pink-400 rounded-2xl flex items-center justify-center mr-4">
              <Briefcase className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-800 to-pink-400 bg-clip-text text-transparent">
              Available Jobs
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover amazing career opportunities and find your perfect match. Start your journey to success today.
          </p>
        </div>

        {/* Jobs Count Badge */}
        {jobs.length > 0 && (
          <div className="flex justify-center mb-8">
            <div className="bg-white px-6 py-3 rounded-full shadow-lg border border-purple-100">
              <div className="flex items-center text-purple-800">
                <Search className="w-5 h-5 mr-2" />
                <span className="font-semibold">{jobs.length} Job{jobs.length !== 1 ? 's' : ''} Available</span>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {jobs.length === 0 && (
          <div className="text-center py-16">
            <div className="w-32 h-32 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <Briefcase className="w-16 h-16 text-purple-600" />
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-4">No Jobs Available</h3>
            <p className="text-xl text-gray-600 max-w-md mx-auto">
              There are no job openings at the moment. Please check back later for new opportunities.
            </p>
          </div>
        )}

        {/* Jobs Grid */}
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
          {jobs.map((job) => (
            <div key={job._id} className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:scale-105">
              {/* Job Card Header */}
              <div className="bg-gradient-to-r from-purple-800 to-pink-400 p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-pink-100 transition-colors">
                      {job.title}
                    </h3>
                    <div className="flex flex-col space-y-2">
                      <div className="flex items-center text-pink-100">
                        <Building2 className="w-4 h-4 mr-2" />
                        <span className="font-medium">{job.company}</span>
                      </div>
                      <div className="flex items-center text-pink-100">
                        <MapPin className="w-4 h-4 mr-2" />
                        <span>{job.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>

              {/* Job Card Content */}
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-gray-600 mb-4">
                      Discover this exciting opportunity to grow your career with {job.company}.
                    </p>
                  </div>
                </div>

                {/* Action Button */}
                <a
                  href={`/jobs/${job._id}`}
                  className="group inline-flex items-center justify-center w-full px-6 py-4 bg-gradient-to-r from-purple-800 to-pink-400 text-white font-bold rounded-xl hover:from-purple-900 hover:to-pink-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:translate-y-[-2px] text-decoration-none"
                  style={{ textDecoration: 'none' }}
                >
                  <Eye className="w-5 h-5 mr-3" />
                  View Details & Apply
                  <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/10 to-transparent rounded-full blur-2xl"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-full blur-xl"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        {jobs.length > 0 && (
          <div className="text-center mt-16 p-8 bg-white/60 backdrop-blur-sm rounded-2xl border border-purple-100">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Ready to Take the Next Step?
            </h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Don't miss out on these amazing opportunities. Click on any job to learn more and submit your application.
            </p>
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-800 to-pink-400 text-white rounded-full font-semibold">
              <Briefcase className="w-5 h-5 mr-2" />
              Good luck with your applications!
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;
