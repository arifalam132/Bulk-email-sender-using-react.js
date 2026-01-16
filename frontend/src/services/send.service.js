import api from "../api/http";

export const sendEmail = async (formData) => {
  const res = await api.post("/send", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};
