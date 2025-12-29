import { useForm } from "react-hook-form";

export default function JobForm({ onSubmit }) {
  const { register, handleSubmit } = useForm();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-6 max-w-lg mx-auto space-y-4">
      <input {...register("title")} placeholder="Job Title" className="border p-2 w-full" />
      <input {...register("department")} placeholder="Department" className="border p-2 w-full" />
      <input {...register("location")} placeholder="Location" className="border p-2 w-full" />
      <textarea {...register("description")} placeholder="Description" className="border p-2 w-full" />
      <input {...register("skills")} placeholder="Required Skills (comma separated)" className="border p-2 w-full" />
      <button type="submit" className="bg-brand text-white px-4 py-2 rounded">Save Job</button>
    </form>
  );
}
