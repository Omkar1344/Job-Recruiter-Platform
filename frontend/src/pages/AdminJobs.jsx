
import { useEffect, useState } from "react";
import { Building2, MapPin, FileText, Edit3, Trash2, X } from "lucide-react";
import axios from "axios";

const AdminJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [editFormData, setEditFormData] = useState({});
  const [isUpdating, setIsUpdating] = useState(false);

const fetchJobs = async () => {
  try {
    const res = await axios.get("http://localhost:5000/api/jobs/my", { withCredentials: true });
    setJobs(res.data);
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchJobs();
  }, []);

 const handleCreateJob = async (e) => {
  e.preventDefault();
  setIsCreating(true);
  try {
    const res = await axios.post(
      "http://localhost:5000/api/jobs",
      { title, company, location, description },
      { withCredentials: true }
    );
    setJobs([...jobs, res.data]);
    setTitle(""); 
    setCompany(""); 
    setLocation(""); 
    setDescription("");
    alert("Job created successfully!");
  } catch (err) {
    console.error(err);
    alert("Failed to create job.");
  } finally {
    setIsCreating(false);
  }
};

  const handleEditJob = (job) => {
    setEditingJob(job._id);
    setEditFormData({
      title: job.title,
      company: job.company,
      location: job.location,
      description: job.description
    });
  };

  const handleUpdateJob = async (jobId) => {
  if (!editFormData.title || !editFormData.company || !editFormData.location || !editFormData.description) {
    alert("Please fill all fields");
    return;
  }

  setIsUpdating(true);
  try {
    await axios.put(`http://localhost:5000/api/jobs/${jobId}`, editFormData, { 
      withCredentials: true 
    });
    setEditingJob(null);
    fetchJobs(); // Refresh the jobs list
    alert("Job updated successfully!");
  } catch (err) {
    console.error("Error updating job:", err);
    alert("Failed to update job.");
  } finally {
    setIsUpdating(false);
  }
};

  const handleDeleteJob = async (jobId) => {
  if (window.confirm("Are you sure you want to delete this job? This action cannot be undone.")) {
    try {
      await axios.delete(`http://localhost:5000/api/jobs/${jobId}`, { 
        withCredentials: true 
      });
      fetchJobs(); // Refresh the jobs list
      alert("Job deleted successfully!");
    } catch (err) {
      console.error("Error deleting job:", err);
      alert("Failed to delete job.");
    }
  }
};

  const handleCancelEdit = () => {
    setEditingJob(null);
    setEditFormData({});
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl border border-purple-100 p-8 text-center">
          <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-800 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-purple-800 font-medium">Loading jobs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-pink-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-pink-200 to-purple-300 rounded-full opacity-10 animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-900 to-pink-600 rounded-xl flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-900 to-pink-600 bg-clip-text text-transparent mb-2">
            Jobs Management
          </h1>
          <p className="text-gray-600">Create and manage job postings for your company</p>
        </div>

        {/* Create Job Form */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl border border-purple-100 p-6 mb-8">
          <div className="flex items-center mb-6">
            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-3">
              <Building2 className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800">Create New Job</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
              <input
                type="text"
                placeholder="e.g. Senior Frontend Developer"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm hover:bg-white/80 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
              <input
                type="text"
                placeholder="e.g. TechCorp Inc."
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm hover:bg-white/80 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <input
                type="text"
                placeholder="e.g. San Francisco, CA"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm hover:bg-white/80 focus:bg-white"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Job Description</label>
              <textarea
                placeholder="Describe the role, responsibilities, requirements, and benefits..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows="4"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm hover:bg-white/80 focus:bg-white resize-none"
              />
            </div>

            <div className="md:col-span-2">
              <button
                onClick={handleCreateJob}
                disabled={isCreating}
                className="w-full bg-gradient-to-r from-purple-900 to-purple-700 hover:from-purple-800 hover:to-purple-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isCreating ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Creating Job...</span>
                  </div>
                ) : (
                  <span>Create Job Posting</span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Jobs List */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl border border-purple-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                <FileText className="w-4 h-4 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-gray-800">All Job Postings</h2>
            </div>
            <div className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
              {jobs.length} {jobs.length === 1 ? 'Job' : 'Jobs'}
            </div>
          </div>

          {jobs.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs posted yet</h3>
              <p className="text-gray-500">Create your first job posting to get started!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {jobs.map((job) => (
                <div key={job._id}>
                  {/* Regular Job Card */}
                  {editingJob !== job._id && (
                    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-gray-100 hover:shadow-lg hover:bg-white/80 transition-all duration-300 group">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white font-semibold text-sm mr-4">
                              {job.company?.charAt(0)}
                            </div>
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-purple-700 transition-colors duration-300">
                                {job.title}
                              </h3>
                              <div className="flex items-center text-sm text-gray-600 space-x-4">
                                <div className="flex items-center">
                                  <Building2 className="w-4 h-4 mr-1" />
                                  {job.company}
                                </div>
                                <div className="flex items-center">
                                  <MapPin className="w-4 h-4 mr-1" />
                                  {job.location}
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          {job.description && (
                            <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                              {job.description.length > 150 
                                ? `${job.description.substring(0, 150)}...` 
                                : job.description
                              }
                            </p>
                          )}
                        </div>

                        <div className="flex items-center space-x-2 ml-4">
                          <button 
                            onClick={() => handleEditJob(job)} 
                            className="inline-flex items-center px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors duration-300 text-sm font-medium"
                          >
                            <Edit3 className="w-4 h-4 mr-2" />
                            Edit
                          </button>
                          <button 
                            onClick={() => handleDeleteJob(job._id)} 
                            className="inline-flex items-center px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors duration-300 text-sm font-medium"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Edit Form Card */}
                  {editingJob === job._id && (
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 border-2 border-blue-200 shadow-lg">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                            <Edit3 className="w-4 h-4 text-white" />
                          </div>
                          <h3 className="text-xl font-semibold text-gray-800">Edit Job</h3>
                        </div>
                        <button
                          onClick={handleCancelEdit}
                          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
                          <input
                            type="text"
                            value={editFormData.title || ''}
                            onChange={(e) => setEditFormData({...editFormData, title: e.target.value})}
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                          <input
                            type="text"
                            value={editFormData.company || ''}
                            onChange={(e) => setEditFormData({...editFormData, company: e.target.value})}
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                          <input
                            type="text"
                            value={editFormData.location || ''}
                            onChange={(e) => setEditFormData({...editFormData, location: e.target.value})}
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white"
                          />
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Job Description</label>
                          <textarea
                            value={editFormData.description || ''}
                            onChange={(e) => setEditFormData({...editFormData, description: e.target.value})}
                            rows="4"
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 bg-white resize-none"
                          />
                        </div>

                        <div className="md:col-span-2 flex items-center space-x-3">
                          <button
                            onClick={() => handleUpdateJob(job._id)}
                            disabled={isUpdating}
                            className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                          >
                            {isUpdating ? (
                              <div className="flex items-center space-x-2">
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                <span>Updating...</span>
                              </div>
                            ) : (
                              'Update Job'
                            )}
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-300 font-semibold"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminJobs;