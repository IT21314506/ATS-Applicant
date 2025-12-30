import mongoose from "mongoose";

const candidateSchema = new mongoose.Schema({
    firstName: String,
    lastName: String,
    email: { type: String, unique: true },
    phone: String,
    linkedin: String,
    github: String,
    resume: {
        originalName: String,
        path: String,
        parsed: {
            skills: [String],
            text: String
        }
    },
    traits: [{
        dimension: String,
        score: Number,
        confidence: Number,
        evidence: [String]
    }],
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Candidate", candidateSchema);
