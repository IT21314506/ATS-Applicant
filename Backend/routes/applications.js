import express from "express";
import Application from "../models/Application.js";

const router = express.Router();

// Get applications for a job
router.get("/", async (req, res) => {
  const { jobId } = req.query;
  const filter = jobId ? { jobId } : {};
  const apps = await Application.find(filter).populate("candidateId");
  res.json(apps.map(app => ({
    _id: app._id,
    candidateName: `${app.candidateId.firstName} ${app.candidateId.lastName}`,
    stage: app.stage,
  })));
});

// Update application stage
router.put("/:id", async (req, res) => {
  const app = await Application.findByIdAndUpdate(
    req.params.id,
    { stage: req.body.stage },
    { new: true }
  );
  res.json(app);
});

export default router;
