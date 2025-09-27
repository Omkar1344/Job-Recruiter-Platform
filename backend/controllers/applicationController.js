import Application from "../models/Application.js";
import Job from "../models/Job.js";

// Apply for a job
export const applyJob = async (req, res) => {
  try {
    // Check if user is logged in
    if (!req.user) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    // Check role
    if (req.user.role !== "jobseeker") {
      return res.status(403).json({ message: "Only job seekers can apply" });
    }

    const jobId = req.body.jobId;
    const resumeFile = req.file;

    // Validate input
    if (!jobId || !resumeFile) {
      return res.status(400).json({ message: "Job ID and resume are required" });
    }

    // Check if user already applied
    const existing = await Application.findOne({ user: req.user._id, job: jobId });
    if (existing) {
      return res.status(400).json({ message: "You have already applied for this job" });
    }

    // Create application
    const application = await Application.create({
      user: req.user._id,
      job: jobId,
      resumeUrl: resumeFile.filename,  // also update field name to match schema
  status: "applied"  
    });

    return res.status(201).json({ message: "Application submitted successfully", application });

  } catch (err) {
    console.error("Apply Job Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};





// Get applications for recruiter
export const getApplications = async (req, res) => {
  try {
    if (req.user.role !== "recruiter") {
      return res.status(403).json({ message: "Only recruiters can view applications" });
    }
    console.log("Fetching jobs for recruiter:", req.user._id);
    // Fetch jobs posted by this recruiter
    const jobs = await Job.find({ postedBy: req.user._id });
    console.log("Jobs found:", jobs);

    // For each job, get applications
    const jobsWithApplications = await Promise.all(
      jobs.map(async (job) => {
        const applications = await Application.find({ job: job._id }).populate(
          "user",
          "name email skills"
        );
        console.log("Fetching jobs for recruiter:", req.user._id);
        return { job, applications };
      })
    );
    console.log("Final jobswithApplication array:",jobsWithApplications);
    res.status(200).json(jobsWithApplications);
  } catch (err) {
    console.error("Error fetching applications:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Update application status
export const updateApplicationStatus = async (req, res) => {
  try {
    if (req.user.role !== "recruiter") {
      return res.status(403).json({ message: "Only recruiters can update status" });
    }

    const appId = req.params.id;
    const { status } = req.body;

    // Validate status
    if (!["applied", "reviewed", "rejected", "hired"].includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const application = await Application.findByIdAndUpdate(
      appId,
      { status },
      { new: true }
    );

    if (!application) return res.status(404).json({ message: "Application not found" });

    res.status(200).json(application);
  } catch (err) {
    console.error("Error updating application status:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Check if user has applied for a specific job
export const checkApplicationStatus = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "jobseeker") {
      return res.status(403).json({ message: "Only job seekers can check application status" });
    }

    const jobId = req.params.jobId;
    const application = await Application.findOne({ 
      user: req.user._id, 
      job: jobId 
    });

    if (!application) {
      return res.status(200).json({ applied: false });
    }

    return res.status(200).json({ 
      applied: true, 
      status: application.status,
      applicationId: application._id,
      appliedAt: application.createdAt 
    });

  } catch (err) {
    console.error("Error checking application status:", err);
    return res.status(500).json({ message: "Server error" });
  }
};
