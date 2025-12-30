import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { MapPin, Building2, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import CandidateForm from "./CandidateForm"; // Assuming we embed it or link to it
// For now, let's embed the form or a placeholder
import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "../components/ui/dialog"; // We haven't created Dialog yet, used simpler approach now

export default function JobDetail() {
  const { id } = useParams();
  const [showApply, setShowApply] = useState(false);

  const { data: job, isLoading } = useQuery({
    queryKey: ["job", id],
    queryFn: async () => {
      const res = await fetch(`/api/jobs/${id}`);
      return res.json();
    }
  });

  if (isLoading) return <div>Loading...</div>;
  if (!job) return <div>Job not found</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Link to="/dashboard" className="inline-flex items-center text-sm text-gray-500 hover:text-blue-600">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Jobs
      </Link>

      <div className="flex flex-col md:flex-row justify-between gap-6 items-start">
        <div className="space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">{job.title}</h1>
          <div className="flex flex-wrap gap-4 text-gray-600">
            <div className="flex items-center gap-2"><Building2 className="h-5 w-5" /> {job.department}</div>
            <div className="flex items-center gap-2"><MapPin className="h-5 w-5" /> {job.location}</div>
            <Badge>Active</Badge>
          </div>
        </div>
        <Button size="lg" onClick={() => setShowApply(!showApply)}>Apply Now</Button>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Description</h2>
            <div className="prose max-w-none text-gray-700 leading-relaxed">
              {job.description || "No description provided."}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Requirements</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              {job.requirements?.map((req, i) => <li key={i}>{req}</li>) || <li>No specific requirements listed.</li>}
            </ul>
          </section>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Job Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <span className="text-gray-500 block">Department</span>
                <span className="font-medium">{job.department}</span>
              </div>
              <div>
                <span className="text-gray-500 block">Location</span>
                <span className="font-medium">{job.location}</span>
              </div>
              <div>
                <span className="text-gray-500 block">Type</span>
                <span className="font-medium">Full-time</span>
              </div>
            </CardContent>
          </Card>

          {showApply && (
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle>Submit Application</CardTitle>
              </CardHeader>
              <CardContent>
                <CandidateForm jobId={id} />
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
