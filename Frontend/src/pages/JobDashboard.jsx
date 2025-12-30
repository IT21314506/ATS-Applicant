import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";

export default function JobDashboard() {
  const { data: jobs } = useQuery({
    queryKey: ["jobs"],
    queryFn: async () => {
      const res = await fetch("/api/jobs");
      return res.json();
    }
  });

  if (!jobs) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Job Dashboard</h1>
      <ul className="space-y-4">
        {jobs.map((job) => (
          <li key={job._id} className="border p-4 rounded">
            <h2 className="text-xl font-semibold">{job.title}</h2>
            <p>{job.department} — {job.location}</p>
            <Link to={`/jobs/${job._id}`} className="text-blue-600">View Details</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
