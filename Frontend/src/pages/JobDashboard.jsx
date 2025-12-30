import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { MapPin, Building2, Timer } from "lucide-react";

export default function JobDashboard() {
  const { data: jobs, isLoading } = useQuery({
    queryKey: ["jobs"],
    queryFn: async () => {
      const res = await fetch("/api/jobs");
      return res.json();
    }
  });

  if (isLoading) return <div className="p-8 text-center text-gray-500">Loading open positions...</div>;
  if (!jobs || jobs.length === 0) return <div className="p-8 text-center text-gray-500">No jobs found. Seed the database first.</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Open Positions</h1>
        <Button variant="outline">Filter</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {jobs.map((job) => (
          <Card key={job._id} className="flex flex-col hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-xl">{job.title}</CardTitle>
                <Badge variant="secondary">Full-time</Badge>
              </div>
              <div className="flex items-center text-gray-500 text-sm gap-2">
                <Building2 className="h-4 w-4" /> {job.department}
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="flex flex-col gap-2 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" /> {job.location}
                </div>
                <div className="flex items-center gap-2">
                  <Timer className="h-4 w-4" /> Posted 2 days ago
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Link to={`/jobs/${job._id}`} className="w-full">
                <Button className="w-full">View Details</Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
