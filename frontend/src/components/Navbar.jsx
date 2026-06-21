import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="font-bold text-xl">
        NayePankh
      </h1>

      <div className="space-x-4">

        <Link to="/">Home</Link>

        {!user && (
          <>
            <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
          </>
        )}

        {user && (
          <>
            {!isAdmin && (
              <Link to="/dashboard">
                Dashboard
              </Link>
            )}

            {isAdmin && (
              <>
                <Link to="/admin-dashboard">
                  Admin Dashboard
                </Link>

                <Link to="/reports">
                  Reports
                </Link>
              </>
            )}

            <button
              onClick={logout}
              className="bg-red-500 px-3 py-1 rounded"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}