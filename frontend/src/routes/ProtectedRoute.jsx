import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getSession } from "../services/auth.service";

export default function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    getSession()
      .then(() => {
        setAuthenticated(true);
        setLoading(false);
      })
      .catch(() => {
        setAuthenticated(false);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Checking authentication...</p>;

  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
