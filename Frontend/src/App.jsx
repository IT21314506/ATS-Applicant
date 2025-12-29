import { Routes, Route, Link } from "react-router-dom";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="bg-brand text-white p-4 flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
      </nav>
      <Routes>
        <Route path="/" element={<h1 className="p-6 text-2xl">Welcome to ATS Platform</h1>} />
        <Route path="/dashboard" element={<h1 className="p-6 text-xl">Dashboard Page</h1>} />
      </Routes>
    </div>
  );
}
