import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const activeLink = (path) =>
    location.pathname === path ? "text-blue-600 font-bold" : "text-gray-700";

  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-blue-700">E-Learn Hub</h1>
        <nav className="space-x-6">
          <Link className={activeLink("/")} to="/">Home</Link>
          <Link className={activeLink("/courses")} to="/courses">Courses</Link>
          <Link className={activeLink("/pricing")} to="/pricing">Pricing</Link>
          <Link className={activeLink("/feedback")} to="/feedback">Feedback</Link>
          <Link className={activeLink("/about")} to="/about">About</Link>
        </nav>
      </div>
    </header>
  );
}
