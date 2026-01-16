import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import SMTPConfig from "../pages/SMTPConfig";
import ProtectedRoute from "./ProtectedRoute";
import SendEmail from "../pages/SendEmail";


export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/smtp"
          element={
            <ProtectedRoute>
              <SMTPConfig />
            </ProtectedRoute>
          }
        />
        <Route
          path="/send"
          element={
            <ProtectedRoute>
              <SendEmail />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}
