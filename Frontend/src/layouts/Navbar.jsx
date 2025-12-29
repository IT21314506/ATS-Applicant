import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav className="bg-brand text-white p-4 flex justify-between">
      <div className="flex gap-4">
        <Link to="/">Home</Link>
        {user && <Link to="/dashboard">Dashboard</Link>}
      </div>
      {user ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <Link to="/login">Login</Link>
      )}
    </nav>
  );
}
