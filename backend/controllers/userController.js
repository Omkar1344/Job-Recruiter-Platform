import User from "../models/User.js";

// Get user profile
export const getUserProfile = async (req, res) => {
  res.json(req.user);
};

// Update profile
export const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.name = req.body.name || user.name;
    user.phone = req.body.phone || user.phone;
    user.skills = req.body.skills || user.skills;
    user.experience = req.body.experience || user.experience;
    user.education = req.body.education || user.education;
    user.resumeUrl = req.body.resumeUrl || user.resumeUrl;
    user.profilePic = req.body.profilePic || user.profilePic;

    const updatedUser = await user.save();
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
