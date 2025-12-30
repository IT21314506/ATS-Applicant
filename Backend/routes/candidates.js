import express from "express";
import axios from "axios";
import multer from "multer";
import fs from "fs";
import Candidate from "../models/Candidate.js";

const upload = multer({ dest: "uploads/" });

const router = express.Router();

// Update route to handle file upload
router.post("/", upload.single("resume"), async (req, res) => {
  const { firstName, lastName, email, phone, linkedin, github } = req.body;
  const resumeFile = req.file;

  // Basic Mock Parse - In real app, read file and extract text
  const resumeText = "Experienced software engineer with Node.js and React skills.";

  // Initial parsed structure
  const parsed = {
    skills: ["JavaScript", "Node.js", "React"], // Mock skills for now
    text: resumeText
  };

  const candidate = await Candidate.create({
    firstName,
    lastName,
    email,
    phone,
    linkedin,
    github,
    resume: {
      originalName: resumeFile.originalname,
      path: resumeFile.path,
      parsed
    },
  });

  // Call AI service (Optional / Graceful Fallback)
  try {
    const ai = await axios.post("http://localhost:8000/infer", {
      resume_text: resumeText,
      structured: {
        tenure_months: 24,
        role_changes: 2,
        skills: parsed.skills,
      }
    });
    candidate.traits = ai.data.traits;
  } catch (err) {
    console.warn("AI Service unavailable, skipping traits analysis:", err.message);
    // Optional: Add default/placeholder traits if needed
  }

  await candidate.save();

  res.status(201).json(candidate);
});

export default router;
