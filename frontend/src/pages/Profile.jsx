import { useState, useEffect } from "react";
import axios from "axios";
import { User, Phone, Award, Briefcase, GraduationCap, Save, Loader2, CheckCircle } from "lucide-react";


const Profile = ({ user, setUser }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    skills: "",
    experience: "",
    education: "",
  });

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        phone: user.phone || "",
        skills: user.skills ? user.skills.join(", ") : "",
        experience: user.experience || "",
        education: user.education || "",
      });
      setLoading(false);
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      const res = await axios.put(
        "http://localhost:5000/api/users/profile",
        {
          ...formData,
          skills: formData.skills.split(",").map((skill) => skill.trim()),
        },
        { withCredentials: true }
      );

      setUser(res.data); // update user in App state
      alert("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update profile.");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-800 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 font-medium">Loading profile...</p>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-pink-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-800 to-pink-400 rounded-2xl flex items-center justify-center mr-4">
              <User className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-800 to-pink-400 bg-clip-text text-transparent">
              My Profile
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-md mx-auto">
            Keep your profile up-to-date to showcase your skills and experience to potential employers.
          </p>
        </div>

        {/* Profile Form */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Form Header */}
          <div className="bg-gradient-to-r from-purple-800 to-pink-400 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Update Your Information</h2>
                <p className="text-pink-100">Make sure your details are current and complete</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <User className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          {/* Form Content */}
          <div className="p-8">
            <div className="space-y-8">
              {/* Name Field */}
              <div>
                <label className="flex items-center text-sm font-semibold text-gray-700 mb-3">
                  <User className="w-5 h-5 mr-2 text-purple-600" />
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gradient-to-r from-gray-50 to-pink-25 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-gray-800 placeholder-gray-500"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Phone Field */}
              <div>
                <label className="flex items-center text-sm font-semibold text-gray-700 mb-3">
                  <Phone className="w-5 h-5 mr-2 text-purple-600" />
                  Phone Number
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gradient-to-r from-gray-50 to-pink-25 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-gray-800 placeholder-gray-500"
                  placeholder="Enter your phone number"
                />
              </div>

              {/* Skills Field */}
              <div>
                <label className="flex items-center text-sm font-semibold text-gray-700 mb-3">
                  <Award className="w-5 h-5 mr-2 text-purple-600" />
                  Skills
                </label>
                <input
                  type="text"
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gradient-to-r from-gray-50 to-pink-25 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-gray-800 placeholder-gray-500"
                  placeholder="e.g., JavaScript, React, Node.js, Python"
                />
                <p className="text-sm text-gray-500 mt-2">Separate skills with commas</p>
              </div>

              {/* Experience Field */}
              <div>
                <label className="flex items-center text-sm font-semibold text-gray-700 mb-3">
                  <Briefcase className="w-5 h-5 mr-2 text-purple-600" />
                  Experience
                </label>
                <input
                  type="text"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gradient-to-r from-gray-50 to-pink-25 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-gray-800 placeholder-gray-500"
                  placeholder="e.g., 3 years as Frontend Developer at TechCorp"
                />
              </div>

              {/* Education Field */}
              <div>
                <label className="flex items-center text-sm font-semibold text-gray-700 mb-3">
                  <GraduationCap className="w-5 h-5 mr-2 text-purple-600" />
                  Education
                </label>
                <input
                  type="text"
                  name="education"
                  value={formData.education}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gradient-to-r from-gray-50 to-pink-25 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-gray-800 placeholder-gray-500"
                  placeholder="e.g., Bachelor's in Computer Science"
                />
              </div>

              {/* Update Button */}
              <div className="pt-6">
                <button
                  type="button"
                  onClick={handleUpdate}
                  disabled={updating}
                  className={`w-full inline-flex items-center justify-center px-8 py-4 text-white font-bold text-lg rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:translate-y-[-2px] ${
                    updating
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-purple-800 to-pink-400 hover:from-purple-900 hover:to-pink-500'
                  }`}
                >
                  {updating ? (
                    <>
                      <Loader2 className="w-6 h-6 mr-3 animate-spin" />
                      Updating Profile...
                    </>
                  ) : (
                    <>
                      <Save className="w-6 h-6 mr-3" />
                      Update Profile
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Tips */}
        <div className="mt-8 bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-purple-100">
          <div className="flex items-start">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-800 to-pink-400 rounded-full flex items-center justify-center mr-4 mt-1">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Profile Tips</h3>
              <ul className="text-gray-600 space-y-1">
                <li>• Keep your contact information current and professional</li>
                <li>• List relevant skills that match job requirements</li>
                <li>• Include specific experience details and achievements</li>
                <li>• Update your education with degrees, certifications, and courses</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
