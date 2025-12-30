import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import jobRoutes from "./routes/jobs.js";
import candidateRoutes from "./routes/candidates.js";
import applicationRoutes from "./routes/applications.js";
import authRoutes from "./routes/auth.js";
import matchRoutes from "./routes/match.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/jobs", jobRoutes);
app.use("/api/candidates", candidateRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/match", matchRoutes);

// Database Connection
mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/ats")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
