import { useState } from "react";
import { createSMTPConfig } from "../services/smtp.service";

export default function SMTPForm({ onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    host: "",
    port: 587,
    secure: false,
    user: "",
    pass: "",
    fromEmail: "",
    fromName: "",
    isDefault: true,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await createSMTPConfig(form);
      onSuccess();
      setForm({
        name: "",
        host: "",
        port: 587,
        secure: false,
        user: "",
        pass: "",
        fromEmail: "",
        fromName: "",
        isDefault: true,
      });
    } catch (err) {
      setError(
        err?.response?.data?.message || "Failed to save SMTP config"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full bg-white p-4 rounded-lg"
    >
      <h2 className="text-lg font-semibold mb-4">
        Add SMTP Configuration
      </h2>

      {error && (
        <p className="text-red-500 text-sm mb-3">{error}</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          name="name"
          placeholder="Config Name"
          value={form.name}
          onChange={handleChange}
          required
          className="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          name="host"
          placeholder="SMTP Host"
          value={form.host}
          onChange={handleChange}
          required
          className="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          name="port"
          type="number"
          placeholder="Port"
          value={form.port}
          onChange={handleChange}
          className="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          name="user"
          placeholder="SMTP Username"
          value={form.user}
          onChange={handleChange}
          required
          className="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          name="pass"
          type="password"
          placeholder="SMTP Password"
          value={form.pass}
          onChange={handleChange}
          required
          className="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          name="fromEmail"
          placeholder="From Email"
          value={form.fromEmail}
          onChange={handleChange}
          required
          className="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          name="fromName"
          placeholder="From Name (optional)"
          value={form.fromName}
          onChange={handleChange}
          className="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex flex-wrap items-center gap-6 mt-4">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="secure"
            checked={form.secure}
            onChange={handleChange}
          />
          Secure (SSL)
        </label>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="isDefault"
            checked={form.isDefault}
            onChange={handleChange}
          />
          Set as default
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-5 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Saving..." : "Save SMTP Config"}
      </button>
    </form>
  );
}
