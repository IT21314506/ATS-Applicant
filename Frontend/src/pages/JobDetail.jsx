import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import ApplicationBoard from "./ApplicationBoard";

export default function JobDetail() {
  const { id } = useParams();

  const { data: job } = useQuery({
    queryKey: ["job", id],
    queryFn: async () => {
      const res = await fetch(`/api/jobs/${id}`);
      return res.json();
    }
  });

  const { data: applications } = useQuery({
    queryKey: ["applications", id],
    queryFn: async () => {
      const res = await fetch(`/api/applications?jobId=${id}`);
      return res.json();
    }
  });

  if (!job) return <p>Loading job...</p>;
  if (!applications) return <p>Loading applications...</p>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">{job.title}</h1>
      <p>{job.department} — {job.location}</p>
      <p className="text-gray-700">{job.description}</p>

      <h2 className="text-xl font-semibold mt-4">Required Skills</h2>
      <ul className="list-disc pl-6">
        {job.skills?.map((s, i) => <li key={i}>{s}</li>)}
      </ul>

      <h2 className="text-xl font-semibold mt-6">Applications</h2>
      <ApplicationBoard applications={applications} />
    </div>
  );
}
