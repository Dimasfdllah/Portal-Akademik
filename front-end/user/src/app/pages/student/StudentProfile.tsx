import { StudentSidebar } from "../../components/StudentSidebar";
import { StudentTopNavbar } from "../../components/StudentTopNavbar";
import { Card } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import {
  User,
  Mail,
  Phone,
  Calendar,
  Users,
  School,
  Award,
  Camera,
} from "lucide-react";
import useStudentProfile from "../../../hooks/useProfile";

export function StudentProfile() {
  const { profile, loading, error } = useStudentProfile();

  if (loading)
    return (
      <div className="min-h-screen bg-gray-50">
        <StudentSidebar activeMenu="Profil Saya" />
        <div className="ml-64">
          <StudentTopNavbar title="Profil Saya" />
          <main className="pt-16 p-6 flex items-center justify-center min-h-[60vh]">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
              <p className="text-gray-500">Memuat profil...</p>
            </div>
          </main>
        </div>
      </div>
    );

  if (error || !profile)
    return (
      <div className="min-h-screen bg-gray-50">
        <StudentSidebar activeMenu="Profil Saya" />
        <div className="ml-64">
          <StudentTopNavbar title="Profil Saya" />
          <main className="pt-16 p-6 flex items-center justify-center min-h-[60vh]">
            <div className="text-center text-red-600">
              <p className="text-lg font-medium">Gagal memuat profil</p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          </main>
        </div>
      </div>
    );

  const tanggalLahir = profile.tanggalLahir
    ? new Date(profile.tanggalLahir).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "-";

  const readInput = (val) => (
    <Input value={val || "-"} readOnly className="bg-gray-50" />
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <StudentSidebar activeMenu="Profil Saya" />
      <div className="ml-64">
        <StudentTopNavbar title="Profil Saya" />
        <main className="pt-16 p-6 pb-24">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Profil Siswa</h1>
            <p className="text-gray-600">
              Informasi lengkap tentang data pribadi Anda
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* ── Kolom Kiri ── */}
            <div className="lg:col-span-1">
              <Card className="p-6 shadow-sm">
                <div className="text-center">
                  {/* Foto Profil */}
                  <div className="relative inline-block mb-4">
                    {profile.image ? (
                      <img
                        src={profile.image}
                        alt={profile.nama}
                        className="w-32 h-32 rounded-full object-cover mx-auto border-2 border-blue-200"
                      />
                    ) : (
                      <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                        <User className="w-16 h-16 text-blue-600" />
                      </div>
                    )}
                    <button className="absolute bottom-0 right-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors">
                      <Camera className="w-5 h-5" />
                    </button>
                  </div>

                  <h2 className="text-xl font-bold text-gray-900 mb-1">
                    {profile.nama}
                  </h2>
                  <p className="text-sm text-gray-600 mb-4">
                    NIS: {profile.nis}
                  </p>

                  <Badge className="bg-green-100 text-green-700 mb-6">
                    Aktif
                  </Badge>

                  <div className="space-y-3 text-left">
                    <div className="flex items-center gap-3 text-sm">
                      <School className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">
                        Kelas {profile.kelas || "-"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">{tanggalLahir}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Award className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">
                        {profile.agama || "-"}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* ── Kolom Kanan ── */}
            <div className="lg:col-span-2">
              {/* Informasi Pribadi */}
              <Card className="p-6 shadow-sm mb-6">
                <h3 className="font-semibold text-gray-900 mb-6">
                  Informasi Pribadi
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">
                      Nama Lengkap
                    </Label>
                    {readInput(profile.nama)}
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">
                      NIS
                    </Label>
                    {readInput(profile.nis)}
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">
                      Tempat Lahir
                    </Label>
                    {readInput(profile.tempatLahir)}
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">
                      Tanggal Lahir
                    </Label>
                    {readInput(tanggalLahir)}
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">
                      Jenis Kelamin
                    </Label>
                    {readInput(profile.jenisKelamin)}
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">
                      Agama
                    </Label>
                    {readInput(profile.agama)}
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">
                      Sekolah Asal
                    </Label>
                    {readInput(profile.sekolahAsal)}
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">
                      Kelas
                    </Label>
                    {readInput(profile.kelas)}
                  </div>
                  <div className="md:col-span-2">
                    <Label className="text-sm text-gray-600 mb-2 block">
                      Alamat
                    </Label>
                    {readInput(profile.alamat)}
                  </div>
                </div>
              </Card>

              {/* Informasi Kontak */}
              <Card className="p-6 shadow-sm mb-6">
                <h3 className="font-semibold text-gray-900 mb-6">
                  Informasi Kontak
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4" /> No. Telepon / HP
                      </div>
                    </Label>
                    {readInput(profile.noTelepon)}
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4" /> Email
                      </div>
                    </Label>
                    {readInput(profile.email)}
                  </div>
                </div>
              </Card>

              {/* Informasi Orang Tua / Wali */}
              <Card className="p-6 shadow-sm mb-6">
                <h3 className="font-semibold text-gray-900 mb-6">
                  Informasi Orang Tua / Wali
                </h3>
                <div className="space-y-6">
                  {/* Ayah */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                      <Users className="w-4 h-4" /> Ayah
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs text-gray-600 mb-1 block">
                          Nama Lengkap
                        </Label>
                        {readInput(profile.namaAyah)}
                      </div>
                      <div>
                        <Label className="text-xs text-gray-600 mb-1 block">
                          Pekerjaan
                        </Label>
                        {readInput(profile.pekerjaanAyah)}
                      </div>
                    </div>
                  </div>

                  {/* Ibu */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                      <Users className="w-4 h-4" /> Ibu
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs text-gray-600 mb-1 block">
                          Nama Lengkap
                        </Label>
                        {readInput(profile.namaIbu)}
                      </div>
                      <div>
                        <Label className="text-xs text-gray-600 mb-1 block">
                          Pekerjaan
                        </Label>
                        {readInput(profile.pekerjaanIbu)}
                      </div>
                      <div>
                        <Label className="text-xs text-gray-600 mb-1 block">
                          No. Telepon Orang Tua
                        </Label>
                        {readInput(profile.noTeleponOrangTua)}
                      </div>
                    </div>
                  </div>

                  {/* Wali (opsional) */}
                  {profile.namaWali && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                        <Users className="w-4 h-4" /> Wali
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-xs text-gray-600 mb-1 block">
                            Nama Lengkap
                          </Label>
                          {readInput(profile.namaWali)}
                        </div>
                        <div>
                          <Label className="text-xs text-gray-600 mb-1 block">
                            Pekerjaan
                          </Label>
                          {readInput(profile.pekerjaanWali)}
                        </div>
                        <div>
                          <Label className="text-xs text-gray-600 mb-1 block">
                            No. Telepon
                          </Label>
                          {readInput(profile.noTeleponWali)}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </Card>

              {/* Informasi Akademik */}
              <Card className="p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-6">
                  Informasi Akademik
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">
                      Kelas
                    </Label>
                    {readInput(profile.kelas)}
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">
                      Status dalam Keluarga
                    </Label>
                    {readInput(profile.statusDalamKeluarga)}
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">
                      Anak ke-
                    </Label>
                    {readInput(profile.anakKe ? String(profile.anakKe) : "-")}
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">
                      Username
                    </Label>
                    {readInput(profile.username)}
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
