import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import Login from "./pages/Login";
import JobDashboard from "./pages/JobDashboard";
import JobDetail from "./pages/JobDetail";
import CandidateProfile from "./pages/CandidateProfile";
import ApplicationBoard from "./pages/ApplicationBoard";

export default function App() {
  return (
    <Routes>
      {/* Public Route (Login) - could block if already logged in */}
      <Route path="/" element={<Login />} />

      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<JobDashboard />} />
        <Route path="/jobs/:id" element={<JobDetail />} />
        <Route path="/candidates/:id" element={<CandidateProfile />} />
        <Route path="/applications" element={<ApplicationBoard />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
