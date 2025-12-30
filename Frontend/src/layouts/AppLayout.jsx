import { Link, Outlet } from "react-router-dom";
import { Briefcase, User, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Button } from "../components/ui/button";

export default function AppLayout() {
    const { user, logout } = useAuth();

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
            <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
                <div className="container mx-auto flex h-16 items-center justify-between px-4">
                    <Link to="/" className="flex items-center gap-2 text-xl font-bold text-blue-600">
                        <Briefcase className="h-6 w-6" />
                        <span>TalentFlow</span>
                    </Link>

                    <nav className="flex items-center gap-6">
                        <Link to="/dashboard" className="text-sm font-medium hover:text-blue-600 transition-colors">Jobs</Link>
                        <Link to="/applications" className="text-sm font-medium hover:text-blue-600 transition-colors">My Applications</Link>
                    </nav>

                    <div className="flex items-center gap-4">
                        {user ? (
                            <div className="flex items-center gap-4">
                                <span className="text-sm text-gray-600 hidden md:inline">Welcome, {user.email?.split('@')[0]}</span>
                                <Button variant="ghost" size="sm" onClick={logout}>
                                    <LogOut className="h-4 w-4 mr-2" /> Logout
                                </Button>
                            </div>
                        ) : (
                            <Link to="/">
                                <Button>Sign In</Button>
                            </Link>
                        )}
                    </div>
                </div>
            </header>
            <main className="container mx-auto py-8 px-4">
                <Outlet />
            </main>
        </div>
    );
}
