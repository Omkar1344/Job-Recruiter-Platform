

import express from "express";
import { getJobs, getJobById, createJob, getAllJobs,  updateJob, deleteJob } from "../controllers/jobController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route to get all jobs
// router.get("/", getJobs);
router.get("/my", authMiddleware, getJobs);
router.get("/", getAllJobs)

// Public route to get job details
router.get("/:id", getJobById);

// Admin route to create job
router.post("/", authMiddleware, (req, res, next) => {
  if (req.user.role !== "recruiter") return res.status(403).json({ message: "Not authorized" });
  next();
}, createJob);

router.put("/:id", authMiddleware, (req, res, next) => {
  if (req.user.role !== "recruiter") return res.status(403).json({ message: "Not authorized" });
  next();
}, updateJob);

router.delete("/:id", authMiddleware, (req, res, next) => {
  if (req.user.role !== "recruiter") return res.status(403).json({ message: "Not authorized" });
  next();
}, deleteJob);
export default router;
