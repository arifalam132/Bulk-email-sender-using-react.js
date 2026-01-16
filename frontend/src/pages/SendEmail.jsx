import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { sendEmail } from "../services/send.service";
import { getSMTPConfigs } from "../services/smtp.service";

export default function SendEmail() {
  const [configs, setConfigs] = useState([]);
  const [form, setForm] = useState({
    subject: "",
    htmlContent: "",
    configId: "",
  });
  const [excelFile, setExcelFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getSMTPConfigs().then((res) => {
      setConfigs(res.userConfigs || []);
      const def = res.userConfigs?.find((c) => c.isDefault);
      if (def) {
        setForm((f) => ({ ...f, configId: def.id }));
      }
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    if (!excelFile) {
      setMessage("Please upload an Excel file with email addresses.");
      setLoading(false);
      return;
    }

    const fd = new FormData();
    fd.append("subject", form.subject);
    fd.append("htmlContent", form.htmlContent);
    fd.append("configId", form.configId);
    fd.append("excelFile", excelFile);

    try {
      const res = await sendEmail(fd);
      setMessage(res.message || "Email campaign started successfully.");
    } catch (err) {
      setMessage(
        err?.response?.data?.message || "Failed to send email campaign."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="w-full space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow p-6 w-full">
          <h1 className="text-2xl font-semibold mb-2">
            Send Email Campaign
          </h1>
          <p className="text-gray-600 text-sm">
            Upload your contact list and send bulk emails using your configured SMTP server.
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg shadow p-6 w-full">
          {message && (
            <p className="mb-4 text-sm text-blue-600">
              {message}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* SMTP Select */}
            <div>
              <label className="block text-sm font-medium mb-1">
                SMTP Configuration
              </label>
              <select
                className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.configId}
                onChange={(e) =>
                  setForm({ ...form, configId: e.target.value })
                }
                required
              >
                <option value="">Select SMTP</option>
                {configs.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} {c.isDefault ? "(Default)" : ""}
                  </option>
                ))}
              </select>
            </div>

            {/* Subject */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Email Subject
              </label>
              <input
                className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter email subject"
                value={form.subject}
                onChange={(e) =>
                  setForm({ ...form, subject: e.target.value })
                }
                required
              />
            </div>

            {/* HTML Content */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Email Content (HTML)
              </label>
              <textarea
                className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="5"
                placeholder="<h1>Hello</h1><p>This is a test email</p>"
                value={form.htmlContent}
                onChange={(e) =>
                  setForm({ ...form, htmlContent: e.target.value })
                }
                required
              />
            </div>

            {/* Excel Upload */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Upload Excel File
              </label>
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={(e) => setExcelFile(e.target.files[0])}
                className="block w-full text-sm"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                File should contain email addresses (e.g. column named "email").
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Sending..." : "Start Email Campaign"}
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}

