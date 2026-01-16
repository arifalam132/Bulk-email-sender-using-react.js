import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import SMTPForm from "../components/SMTPForm";
import {
  getSMTPConfigs,
  deleteSMTPConfig,
  setDefaultSMTP,
  testSMTP,
} from "../services/smtp.service";

export default function SMTPConfig() {
  const [configs, setConfigs] = useState([]);

  const loadConfigs = async () => {
    const res = await getSMTPConfigs();
    setConfigs(res.userConfigs || []);
  };

  useEffect(() => {
    loadConfigs();
  }, []);

  return (
    <Layout>
      <div className="w-full">
        <h1 className="text-2xl font-semibold mb-4">
          SMTP Configurations
        </h1>

        {/* Form */}
        <div className="bg-white p-4 rounded shadow mb-6 w-full">
          <SMTPForm onSuccess={loadConfigs} />
        </div>

        {/* GRID USES FULL WIDTH */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 w-full">
          {configs.map((config) => (
            <div
              key={config.id}
              className="bg-white p-4 rounded shadow w-full"
            >
              <h3 className="font-semibold">
                {config.name}
                {config.isDefault && (
                  <span className="text-green-600 ml-2">
                    (Default)
                  </span>
                )}
              </h3>

              <p className="text-sm text-gray-600">
                {config.host}:{config.port}
              </p>

              <div className="flex gap-2 mt-3">
                {!config.isDefault && (
                  <button
                    onClick={() =>
                      setDefaultSMTP(config.id).then(loadConfigs)
                    }
                    className="bg-blue-500 text-white px-2 py-1 rounded"
                  >
                    Set Default
                  </button>
                )}

                <button
                  onClick={() => testSMTP(config)}
                  className="bg-indigo-500 text-white px-2 py-1 rounded"
                >
                  Test
                </button>

                <button
                  onClick={() =>
                    deleteSMTPConfig(config.id).then(loadConfigs)
                  }
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
