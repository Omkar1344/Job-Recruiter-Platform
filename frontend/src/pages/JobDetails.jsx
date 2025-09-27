import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Briefcase, MapPin, Building2, FileText, Upload, CheckCircle, AlertCircle, User, Shield } from "lucide-react";


const JobDetails = ({ user }) => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applied, setApplied] = useState(false);
  const [resume, setResume] = useState(null);
  const [applicationStatus, setApplicationStatus] = useState(null);


  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/jobs/${id}`, { withCredentials: true });
        setJob(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  useEffect(() => {
  const checkApplicationStatus = async () => {
    if (user?.role === "jobseeker" && id) {
      try {
        const res = await axios.get(`http://localhost:5000/api/applications/status/${id}`, { 
          withCredentials: true 
        });
        setApplicationStatus(res.data);
        if (res.data.applied) {
          setApplied(true);
        }
      } catch (err) {
        console.error("Error checking application status:", err);
      }
    }
};
if (job) {
    checkApplicationStatus();
  }
}, [user, id, job]);

const handleApply = async () => {
  if (!user) return alert("Please login to apply");
  if (user.role !== "jobseeker") return alert("Only job seekers can apply");
  if (!resume) return alert("Please upload your resume.");

  try {
    const formData = new FormData();
    formData.append("jobId", id);
    formData.append("resume", resume);

    const res = await axios.post(
      "http://localhost:5000/api/applications",
      formData,
      {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" }
      }
    );

    console.log("Apply Response:", res.data);
    setApplied(true);
    // alert(res.data.message);

  } catch (err) {
    console.error("Apply Error:", err.response?.data || err.message);
    alert(err.response?.data?.message || "Failed to apply.");
  }
};


   if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-800 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 font-medium">Loading job details...</p>
        </div>
      </div>
    );
  }
  if (!job) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-pink-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-12 h-12 text-red-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Job Not Found</h2>
          <p className="text-lg text-gray-600">The job you're looking for doesn't exist or has been removed.</p>
        </div>
      </div>
    );
  }

  const jobData = job;

 return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-pink-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-8">
          {/* Job Header */}
          <div className="bg-gradient-to-r from-purple-800 to-pink-400 p-8">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h1 className="text-4xl font-bold text-white mb-4">{jobData.title}</h1>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-pink-100">
                  <div className="flex items-center">
                    <Building2 className="w-5 h-5 mr-3" />
                    <span className="text-lg font-medium">{jobData.company}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 mr-3" />
                    <span className="text-lg">{jobData.location}</span>
                  </div>
                </div>
              </div>
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>

          {/* Job Description */}
          <div className="p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <FileText className="w-6 h-6 mr-3 text-purple-600" />
                Job Description
              </h2>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border border-purple-100">
                <p className="text-gray-700 leading-relaxed text-lg">{jobData.description}</p>
              </div>
            </div>

            {/* Application Section */}
            <div className="bg-gradient-to-r from-gray-50 to-pink-25 rounded-xl p-6 border border-gray-200">
              {/* Job Seeker Application Form */}
              {user?.role === "jobseeker" && !applied && (
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                    <User className="w-6 h-6 mr-3 text-purple-600" />
                    Apply for This Position
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Upload Your Resume
                      </label>
                      <div className="relative">
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={e => setResume(e.target.files[0])}
                          required
                          className="block w-full text-sm text-gray-500 file:mr-4 file:py-3 file:px-6 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r file:from-purple-800 file:to-pink-400 file:text-white hover:file:from-purple-900 hover:file:to-pink-500 file:cursor-pointer file:transition-all file:duration-300"
                        />
                        <Upload className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                      </div>
                      {resume && (
                        <p className="mt-2 text-sm text-green-600 flex items-center">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          {resume.name} selected
                        </p>
                      )}
                    </div>
                    
                    <button
                      type="button"
                      onClick={handleApply}
                      className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-purple-800 to-pink-400 text-white font-bold text-lg rounded-xl hover:from-purple-900 hover:to-pink-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:translate-y-[-2px]"
                    >
                      <Briefcase className="w-6 h-6 mr-3" />
                      Submit Application
                    </button>
                  </div>
                </div>
              )}

              
              {user?.role === "jobseeker" && applied && (
  <div className="text-center py-8">
    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
      <CheckCircle className="w-10 h-10 text-green-600" />
    </div>
    <h3 className="text-2xl font-bold text-green-600 mb-4">
      {applicationStatus?.status === 'reviewed' ? 'Application Reviewed!' : 'Application Submitted!'}
    </h3>
    <p className="text-lg text-gray-600">
      {applicationStatus?.status === 'reviewed' 
        ? 'Your application has been reviewed by the recruiter.' 
        : 'You have successfully applied for this position. We\'ll review your application and get back to you soon.'
      }
    </p>
    <div className="mt-4">
      <span className={`px-4 py-2 rounded-full text-sm font-medium ${
        applicationStatus?.status === 'reviewed' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
      }`}>
        Status: {applicationStatus?.status || 'Applied'}
      </span>
    </div>
  </div>
)}

              {/* Recruiter Notice */}
              {user?.role === "recruiter" && (
                <div className="text-center py-8">
                  <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Shield className="w-10 h-10 text-purple-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-purple-600 mb-4">Recruiter View</h3>
                  <p className="text-lg text-gray-600">
                    As a recruiter, you can view job details but cannot apply for positions. Use the Applications section to manage candidate applications.
                  </p>
                </div>
              )}

              {/* Not Logged In */}
              {!user && (
                <div className="text-center py-8">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <User className="w-10 h-10 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-blue-600 mb-4">Login Required</h3>
                  <p className="text-lg text-gray-600 mb-6">
                    Please log in to your account to apply for this position.
                  </p>
                  <button className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-800 to-pink-400 text-white font-semibold rounded-xl hover:from-purple-900 hover:to-pink-500 transition-all duration-300">
                    <User className="w-5 h-5 mr-2" />
                    Login to Apply
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Additional Info Section */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-purple-100">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to Join Our Team?</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We're looking for passionate individuals who want to make a difference. If this opportunity excites you, don't wait – apply today!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
