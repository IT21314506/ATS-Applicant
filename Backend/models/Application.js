import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job" },
    candidateId: { type: mongoose.Schema.Types.ObjectId, ref: "Candidate" },
    stage: { type: String, enum: ["applied", "screening", "interview", "offer", "rejected"], default: "applied" },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Application", applicationSchema);
