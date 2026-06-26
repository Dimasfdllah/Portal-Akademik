import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:8080/api";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");

  return token
    ? {
        Authorization: `Bearer ${token}`,
      }
    : {};
};

const api = axios.create({
  baseURL: `${API_URL}/credit-point`,
});

api.interceptors.request.use((config) => {
  config.headers = {
    ...config.headers,
    ...getAuthHeader(),
  };

  return config;
});

const mapData = (item) => ({
  id: item._id,

  pelanggaran:
    item.pelanggaran_id?.nama_pelanggaran || "-",

  poin:
    item.pelanggaran_id?.poin || 0,

  tanggal: item.tanggal,

  catatan: item.catatan,

  createdAt: item.createdAt,
});

const studentCreditPointService = {
  getMyCreditPoints: async () => {
    const res = await api.get("/me");

    const data = res.data?.data || [];

    return data.map(mapData);
  },
};

export default studentCreditPointService;