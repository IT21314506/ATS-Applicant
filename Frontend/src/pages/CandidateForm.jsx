import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

const schema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  linkedin: z.string().url().optional().or(z.literal('')),
  github: z.string().url().optional().or(z.literal('')),
});

export default function CandidateForm({ jobId }) { // Accept jobId prop
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value) formData.append(key, value);
    });
    // Add jobId if creating an application directly, or handle backend logic
    if (jobId) formData.append("jobId", jobId);

    const fileInput = document.getElementById("resume");
    if (fileInput?.files?.[0]) {
      formData.append("resume", fileInput.files[0]);
    } else {
      alert("Please upload a resume");
      return;
    }

    try {
      const res = await fetch("/api/candidates", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        alert("Application submitted successfully!");
        reset();
      } else {
        alert("Submission failed.");
      }
    } catch (e) {
      alert("Error submitting application");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <Input {...register("firstName")} placeholder="First Name" />
          {errors.firstName && <p className="text-red-500 text-xs">{errors.firstName.message}</p>}
        </div>
        <div className="space-y-1">
          <Input {...register("lastName")} placeholder="Last Name" />
          {errors.lastName && <p className="text-red-500 text-xs">{errors.lastName.message}</p>}
        </div>
      </div>

      <div className="space-y-1">
        <Input {...register("email")} placeholder="Email Address" />
        {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
      </div>

      <Input {...register("phone")} placeholder="Phone Number" />
      <Input {...register("linkedin")} placeholder="LinkedIn URL" />
      <Input {...register("github")} placeholder="GitHub URL" />

      <div className="space-y-1">
        <label className="text-sm font-medium text-gray-700">Resume (PDF/DOCX)</label>
        <Input id="resume" type="file" accept=".pdf,.doc,.docx" className="cursor-pointer" />
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Submit Application"}
      </Button>
    </form>
  );
}
