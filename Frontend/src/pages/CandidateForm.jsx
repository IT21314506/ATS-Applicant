import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  linkedin: z.string().url().optional(),
  github: z.string().url().optional(),
});

export default function CandidateForm() {
  const { register, handleSubmit } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value) formData.append(key, value);
    });
    const fileInput = document.getElementById("resume");
    if (fileInput?.files?.[0]) {
      formData.append("resume", fileInput.files[0]);
    }

    await fetch("/api/candidates", {
      method: "POST",
      body: formData,
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-6 max-w-lg mx-auto space-y-4">
      <input {...register("firstName")} placeholder="First Name" className="border p-2 w-full" />
      <input {...register("lastName")} placeholder="Last Name" className="border p-2 w-full" />
      <input {...register("email")} placeholder="Email" className="border p-2 w-full" />
      <input {...register("phone")} placeholder="Phone" className="border p-2 w-full" />
      <input {...register("linkedin")} placeholder="LinkedIn URL" className="border p-2 w-full" />
      <input {...register("github")} placeholder="GitHub URL" className="border p-2 w-full" />
      <input id="resume" type="file" accept=".pdf,.doc,.docx" className="border p-2 w-full" />
      <button type="submit" className="bg-brand text-white px-4 py-2 rounded">Submit</button>
    </form>
  );
}
