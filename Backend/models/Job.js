import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
  title: String,
  department: String,
  location: String,
  description: String,
  requirements: [String],
  traitsDesired: [{
    dimension: String,
    weight: Number
  }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Job", jobSchema);
