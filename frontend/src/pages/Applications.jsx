// import { useEffect, useState } from "react";
// import axios from "axios";

// const Applications = () => {
//   const [jobsWithApps, setJobsWithApps] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const fetchApplications = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/applications", { withCredentials: true });
//       console.log("raw api response:",res.data);
//       setJobsWithApps(res.data);
//     } catch (err) {
//       console.error("Error fetching applications:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchApplications();
//   }, []);

//   const handleStatusChange = async (appId, newStatus) => {
//     try {
//       await axios.put(
//         `http://localhost:5000/api/applications/${appId}`,
//         { status: newStatus },
//         { withCredentials: true }
//       );
//       fetchApplications(); // refresh after update
//     } catch (err) {
//       console.error("Error updating status:", err);
//     }
//   };

//   if (loading) return <div>Loading applications...</div>;

//   if (!jobsWithApps.length) return <div>No applications found for your jobs yet.</div>;

//   return (
//     <div style={{ padding: "30px", maxWidth: 800, margin: "auto" }}>
//       <h2>Your Job Applications</h2>
//       {jobsWithApps.map(({ job, applications }) => (
//         <div key={job._id} style={{ marginBottom: "30px", background: "#f8f9fa", padding: 20, borderRadius: 12 }}>
//           <h3>{job.title}</h3>
//           <p><strong>Location:</strong> {job.location}</p>
//           <p><strong>Description:</strong> {job.description}</p>

//           {applications.length === 0 ? (
//             <p>No applications yet for this job.</p>
//           ) : (
//             <ul style={{ listStyle: "none", padding: 0 }}>
//               {applications.map((app) => (
//                 <li key={app._id} style={{ background: "#fff", padding: 12, marginBottom: 12, borderRadius: 8, boxShadow: "0 1px 4px #ccc" }}>
//                   <p><strong>Candidate:</strong> {app.user.name} ({app.user.email})</p>
//                   <p><strong>Skills:</strong> {app.user.skills?.join(", ") || "N/A"}</p>
//                   <p><strong>Status:</strong> {app.status}</p>
//                   <p><strong>Resume:</strong> <a href={`http://localhost:5000/uploads/${app.resumeUrl}`} target="_blank">View</a></p>
//                   {app.status === "applied" && (
//                     <button
//                       onClick={() => handleStatusChange(app._id, "reviewed")}
//                       style={{ marginTop: 8, padding: "6px 12px", background: "green", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" }}
//                     >
//                       Mark as Reviewed
//                     </button>
//                   )}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Applications;


import { useEffect, useState } from "react";
import { Users, MapPin, FileText, Eye, CheckCircle, Clock, Mail, User } from "lucide-react";
import axios from "axios";

const Applications = () => {
  const [jobsWithApps, setJobsWithApps] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/applications", { withCredentials: true });
      console.log("raw api response:",res.data);
      setJobsWithApps(res.data);
    } catch (err) {
      console.error("Error fetching applications:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleStatusChange = async (appId, newStatus) => {
    try {
      await axios.put(
        `http://localhost:5000/api/applications/${appId}`,
        { status: newStatus },
        { withCredentials: true }
      );
      fetchApplications(); // refresh after update
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-800 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 font-medium">Loading applications...</p>
        </div>
      </div>
    );
  }

  if (!jobsWithApps.length) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-pink-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Users className="w-12 h-12 text-purple-800" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">No Applications Yet</h3>
          <p className="text-gray-600">Applications for your job postings will appear here once candidates start applying.</p>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'applied': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'reviewed': return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-pink-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-800 to-pink-400 rounded-xl flex items-center justify-center mr-3">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-800 to-pink-400 bg-clip-text text-transparent">
              Job Applications
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Manage and review applications for your job postings. Track candidate progress and make informed hiring decisions.
          </p>
        </div>

        {/* Applications Grid */}
        <div className="space-y-8">
          {jobsWithApps.map(({ job, applications }) => (
            <div key={job._id} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300">
              {/* Job Header */}
              <div className="bg-gradient-to-r from-purple-800 to-pink-400 p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-white mb-3">{job.title}</h2>
                    <div className="flex flex-wrap items-center gap-4 text-pink-100">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-2" />
                        <span>{applications.length} Application{applications.length !== 1 ? 's' : ''}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                  <p className="text-pink-50 leading-relaxed">{job.description}</p>
                </div>
              </div>

              {/* Applications Content */}
              <div className="p-6">
                {applications.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Clock className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-gray-500 text-lg">No applications yet for this job.</p>
                    <p className="text-gray-400 mt-2">Applications will appear here once candidates start applying.</p>
                  </div>
                ) : (
                  <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-1">
                    {applications.map((app) => (
                      <div key={app._id} className="bg-gradient-to-r from-gray-50 to-pink-25 rounded-xl p-6 border border-gray-200 hover:border-purple-200 transition-all duration-300 hover:shadow-lg">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center">
                            <div className="w-12 h-12 bg-gradient-to-r from-purple-800 to-pink-400 rounded-full flex items-center justify-center mr-4">
                              <User className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h3 className="text-xl font-semibold text-gray-800">{app.user.name}</h3>
                              <div className="flex items-center text-gray-600 mt-1">
                                <Mail className="w-4 h-4 mr-2" />
                                <span>{app.user.email}</span>
                              </div>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(app.status)}`}>
                            {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                          </span>
                        </div>

                        <div className="space-y-3 mb-6">
                          <div>
                            <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                              <FileText className="w-4 h-4 mr-2" />
                              Skills
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {app.user.skills?.length ? (
                                app.user.skills.map((skill, index) => (
                                  <span key={index} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                                    {skill}
                                  </span>
                                ))
                              ) : (
                                <span className="text-gray-500 text-sm italic">No skills listed</span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                          <a
                            href={`http://localhost:5000/uploads/${app.resumeUrl}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-800 to-pink-400 text-white rounded-lg hover:from-purple-900 hover:to-pink-500 transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            View Resume
                          </a>
                          
                          {app.status === "applied" && (
                            <button
                              onClick={() => handleStatusChange(app._id, "reviewed")}
                              className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
                            >
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Mark as Reviewed
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Applications;