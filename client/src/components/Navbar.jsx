import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-gray-800 dark:to-gray-900 text-white px-8 py-4 flex justify-between items-center shadow-lg">

      <h1 className="text-xl font-bold">Freelance Marketplace</h1>

      <div className="space-x-6 flex items-center">
        <Link to="/">Home</Link>
        <Link to="/jobs">Jobs</Link>

        {user && <Link to="/dashboard">Dashboard</Link>}

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-white text-black px-3 py-1 rounded dark:bg-gray-700 dark:text-white"
        >
          {darkMode ? "Light" : "Dark"}
        </button>

        {user ? (
          <button
            onClick={handleLogout}
            className="bg-red-500 px-4 py-1 rounded"
          >
            Logout
          </button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
