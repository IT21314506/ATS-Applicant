import express from "express";
import Candidate from "../models/Candidate.js";
import Job from "../models/Job.js";

const router = express.Router();

router.get("/job/:jobId", async (req, res) => {
  const job = await Job.findById(req.params.jobId);
  const candidates = await Candidate.find({});

  const desired = new Map(job.traitsDesired.map(t => [t.dimension, t.weight]));

  const ranked = candidates.map(c => {
    const traitScore = c.traits.reduce((sum, t) => {
      const w = desired.get(t.dimension) || 0;
      return sum + w * t.score;
    }, 0);

    const hardSkills = 0.7; // placeholder overlap
    const overall = 0.6 * hardSkills + 0.4 * traitScore;

    return { candidate: c, overall, hardSkills, traitScore };
  }).sort((a, b) => b.overall - a.overall);

  res.json(ranked);
});

export default router;
