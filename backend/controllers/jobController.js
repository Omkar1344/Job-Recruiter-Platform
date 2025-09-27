
import Job from "../models/Job.js";

// Get all jobs
export const getAllJobs = async (req, res) => {
  const jobs = await Job.find();
  res.json(jobs);
};

export const getJobs = async (req, res) => {
  try {
    // Fetch only jobs posted by the logged-in recruiter
    const jobs = await Job.find({ postedBy: req.user._id });
    console.log("Fetching jobs for recruiter:", req.user._id, "=> Found:", jobs.length);

    res.status(200).json(jobs);
  } catch (err) {
    console.error("Error fetching jobs:", err);
    res.status(500).json({ message: "Server error" });
  }
};


// Get job by id
export const getJobById = async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ message: "Job not found" });
  res.json(job);
};

// Create job (admin only)
export const createJob = async (req, res) => {
  try {
    const job = await Job.create({
      title: req.body.title,
      location: req.body.location,
      company: req.body.company, 
      description: req.body.description,
      postedBy: req.user._id, // ← assign recruiter ID here
    });
    res.status(201).json(job);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Update job (recruiter only)
export const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    
    // Check if the job belongs to the logged-in recruiter
    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this job" });
    }
    
    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      { 
        title: req.body.title,
        description: req.body.description,
        location: req.body.location,
        company: req.body.company 
      },
      { new: true }
    );
    
    res.status(200).json(updatedJob);
  } catch (err) {
    console.error("Error updating job:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete job (recruiter only)
export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    
    // Check if the job belongs to the logged-in recruiter
    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this job" });
    }
    
    // Delete associated applications first (optional - or you might want to keep them)
    // await Application.deleteMany({ job: req.params.id });
    
    await Job.findByIdAndDelete(req.params.id);
    
    res.status(200).json({ message: "Job deleted successfully" });
  } catch (err) {
    console.error("Error deleting job:", err);
    res.status(500).json({ message: "Server error" });
  }
};