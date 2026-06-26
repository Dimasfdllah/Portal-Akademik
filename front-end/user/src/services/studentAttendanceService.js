import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080/api";

const api = axios.create({
  baseURL: `${API_URL}/absensi`,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

const mapAttendance = (item) => ({
  id: item._id,

  tanggal: item.tanggal,

  status: item.status,

  kelas: item.kelas_id?.nama_kelas || "-",

  createdAt: item.createdAt,
});

const studentAttendanceService = {
  getMyAttendance: async () => {
    const response = await api.get("/me");

    return (response.data.data || []).map(mapAttendance);
  },
};

export default studentAttendanceService;