import api from "../api/http";

export const getSMTPConfigs = async () => {
  const res = await api.get("/config/smtp");
  return res.data;
};

export const createSMTPConfig = async (data) => {
  const res = await api.post("/config/smtp", data);
  return res.data;
};

export const updateSMTPConfig = async (id, data) => {
  const res = await api.put(`/config/smtp/${id}`, data);
  return res.data;
};

export const deleteSMTPConfig = async (id) => {
  const res = await api.delete(`/config/smtp/${id}`);
  return res.data;
};

export const setDefaultSMTP = async (id) => {
  const res = await api.post(`/config/smtp/${id}/default`);
  return res.data;
};

export const testSMTP = async (data) => {
  const res = await api.post("/config/smtp/test", data);
  return res.data;
};
