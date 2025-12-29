import express from "express";
import axios from "axios";
import Candidate from "../models/Candidate.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { profile, resumeText, parsed } = req.body;

  const candidate = await Candidate.create({
    ...profile,
    resume: { parsed },
  });

  // Call AI service
  const ai = await axios.post("http://localhost:8000/infer", {
    resume_text: resumeText,
    structured: {
      tenure_months: 24,
      role_changes: 2,
      skills: parsed.skills,
    }
  });

  candidate.traits = ai.data.traits;
  await candidate.save();

  res.status(201).json(candidate);
});

export default router;
