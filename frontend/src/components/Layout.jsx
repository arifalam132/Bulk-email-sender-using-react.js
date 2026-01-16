import { Link, useNavigate } from "react-router-dom";
import { logout } from "../services/auth.service";

export default function Layout({ children }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen w-full bg-gray-100">
      {/* Navbar */}
      <nav className="w-full bg-white shadow px-8 py-4 flex justify-between items-center">
        <h1 className="text-xl font-semibold">Bulk Mailer</h1>

        <div className="flex gap-6 items-center">
          <Link to="/">Dashboard</Link>
          <Link to="/smtp">SMTP</Link>
          <Link to="/send">Send Email</Link>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-1 rounded"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* 🔥 THIS IS THE FIX */}
      <main className="w-full px-8 py-6">
        {children}
      </main>
    </div>
  );
}

