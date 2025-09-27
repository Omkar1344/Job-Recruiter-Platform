
import express from "express";
import { applyJob, checkApplicationStatus, getApplications, updateApplicationStatus } from "../controllers/applicationController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import multer from "multer";

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // folder to save resumes
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});
const upload = multer({ storage });

// Apply for a job (jobseeker only)
router.post("/", authMiddleware, upload.single("resume"), applyJob);

// Get all applications (recruiter only)
router.get("/", authMiddleware, getApplications);

router.put("/:id", authMiddleware, updateApplicationStatus);
// Add this route:
router.get("/status/:jobId", authMiddleware, checkApplicationStatus);

export default router;

