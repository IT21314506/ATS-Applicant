import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "../context/AuthContext";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export default function Login() {
  const { register, handleSubmit } = useForm({ resolver: zodResolver(schema) });
  const { login } = useAuth();

  const onSubmit = async (data) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    login(json.user, json.token);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-6 max-w-md mx-auto">
      <input {...register("email")} placeholder="Email" className="border p-2 w-full mb-4" />
      <input {...register("password")} type="password" placeholder="Password" className="border p-2 w-full mb-4" />
      <button type="submit" className="bg-brand text-white px-4 py-2 rounded">Login</button>
    </form>
  );
}
