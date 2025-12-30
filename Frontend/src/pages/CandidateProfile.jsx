import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

export default function CandidateProfile() {
  const { id } = useParams();
  const { data: candidate } = useQuery({
    queryKey: ["candidate", id],
    queryFn: async () => {
      const res = await fetch(`/api/candidates/${id}`);
      return res.json();
    }
  });

  if (!candidate) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">{candidate.firstName} {candidate.lastName}</h1>
      <p>Email: {candidate.email}</p>
      <p>Phone: {candidate.phone}</p>
      <p>LinkedIn: <a href={candidate.profiles.linkedin}>{candidate.profiles.linkedin}</a></p>
      <p>GitHub: <a href={candidate.profiles.github}>{candidate.profiles.github}</a></p>

      <h2 className="text-xl font-semibold mt-4">Resume Summary</h2>
      <p>{candidate.resume?.parsed?.summary}</p>

      <h2 className="text-xl font-semibold mt-4">Skills</h2>
      <ul className="list-disc pl-6">
        {candidate.resume?.parsed?.skills?.map((s, i) => <li key={i}>{s}</li>)}
      </ul>

      <h2 className="text-xl font-semibold mt-4">Experience</h2>
      <ul>
        {candidate.resume?.parsed?.experiences?.map((exp, i) => (
          <li key={i}>{exp.title} at {exp.company} ({exp.startDate} – {exp.endDate})</li>
        ))}
      </ul>

      <h2 className="text-xl font-semibold mt-4">Traits</h2>
      {candidate.traits?.length ? (
        candidate.traits.map((t, i) => (
          <div key={i} className="border p-2 rounded">
            <strong>{t.dimension}</strong>: {(t.score * 100).toFixed(0)}%
          </div>
        ))
      ) : (
        <p className="text-gray-500">Traits will appear after AI analysis.</p>
      )}

      <h2 className="text-xl font-semibold mt-4">Activity</h2>
      <ul className="space-y-2">
        {candidate.activity?.map((a, i) => (
          <li key={i} className="border p-2 rounded">
            <span className="font-semibold">{a.type}</span> by {a.by} at{" "}
            {new Date(a.at).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
}
