import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080/api";

const api = axios.create({
  baseURL: `${API_URL}/nilai`,
});

// Inject Token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Mapping Backend -> Frontend
const mapNilai = (item) => ({
  id: item._id,

  mapel: item.mapel_id?.nama_mapel || "-",

  tugas: item.tugas,

  uts: item.uts,

  uas: item.uas,

  nilaiAkhir: item.nilai_akhir,

  semester: item.semester,

  tahunAjaran: item.tahun_ajaran,

  createdAt: item.createdAt,
});

const studentNilaiService = {
  // GET NILAI SAYA
  getMyNilai: async () => {
    const response = await api.get("/me");

    return (response.data.data || []).map(mapNilai);
  },
};

export default studentNilaiService;