import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getSession } from "../services/auth.service";
import Layout from "../components/Layout";

export default function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    getSession().catch(() => navigate("/login"));
  }, [navigate]);

  return (
    <Layout>
      <div className="w-full space-y-6">
        {/* Welcome Section */}
        <div className="bg-white rounded-lg shadow p-6 w-full">
          <h2 className="text-2xl font-semibold mb-2">
            Welcome 👋
          </h2>
          <p className="text-gray-600">
            You are logged in successfully. From here, you can manage SMTP
            configurations and send email campaigns.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {/* SMTP Card */}
          <div className="bg-white rounded-lg shadow p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-2">
                SMTP Configuration
              </h3>
              <p className="text-gray-600 text-sm">
                Add, edit, test, and manage your SMTP configurations securely.
              </p>
            </div>

            <Link
              to="/smtp"
              className="mt-4 inline-block text-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Manage SMTP
            </Link>
          </div>

          {/* Send Email Card */}
          <div className="bg-white rounded-lg shadow p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-2">
                Send Email Campaign
              </h3>
              <p className="text-gray-600 text-sm">
                Upload contacts and send bulk email campaigns using your SMTP.
              </p>
            </div>

            <Link
              to="/send"
              className="mt-4 inline-block text-center bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Send Emails
            </Link>
          </div>
        </div>

        {/* Info Section */}
        <div className="bg-white rounded-lg shadow p-6 w-full">
          <h3 className="text-lg font-semibold mb-2">
            About This Application
          </h3>
          <p className="text-gray-600 text-sm">
            This application allows users to configure their own SMTP servers
            and send bulk email campaigns securely using session-based
            authentication.
          </p>
        </div>
      </div>
    </Layout>
  );
}
