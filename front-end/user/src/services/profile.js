import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080/api";

const api = axios.create({
  baseURL: `${API_URL}/siswa`,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

const mapProfile = (data) => ({
  id: data._id,

  username: data.user?.username || "",

  nama: data.nama,

  nis: data.nis,

  email: data.email,

  jenisKelamin: data.jenis_kelamin,

  agama: data.agama,

  tempatLahir: data.tempat_lahir,

  tanggalLahir: data.tanggal_lahir,

  kelas: data.kelas_id?.nama_kelas || "",

  noTelepon: data.no_telepon,

  alamat: data.alamat,

  sekolahAsal: data.sekolah_asal,

  statusDalamKeluarga: data.status_dalam_keluarga,

  anakKe: data.anak_ke,

  namaAyah: data.nama_ayah,

  namaIbu: data.nama_ibu,

  namaWali: data.nama_wali,

  pekerjaanAyah: data.pekerjaan_ayah,

  pekerjaanIbu: data.pekerjaan_ibu,

  pekerjaanWali: data.pekerjaan_wali,

  noTeleponOrangTua: data.no_telepon_orang_tua,

  noTeleponWali: data.no_telepon_wali,

  image: data.images || data.image || "",
});

const studentProfileService = {
  getProfile: async () => {
    const response = await api.get("/profile");

    return mapProfile(response.data.data);
  },
};

export default studentProfileService;