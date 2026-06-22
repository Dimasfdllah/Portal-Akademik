import { StudentSidebar } from '../../components/StudentSidebar';
import { StudentTopNavbar } from '../../components/StudentTopNavbar';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Users,
  School,
  Award,
  Edit,
  Camera
} from 'lucide-react';

export function StudentProfile() {
  return (
    <div className="min-h-screen bg-gray-50">
      <StudentSidebar activeMenu="Profil Saya" />
      <div className="ml-64">
        <StudentTopNavbar title="Profil Saya" />
        <main className="pt-16 p-6 pb-24">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Profil Siswa</h1>
            <p className="text-gray-600">Informasi lengkap tentang data pribadi Anda</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Profile Card */}
            <div className="lg:col-span-1">
              <Card className="p-6 shadow-sm">
                <div className="text-center">
                  {/* Profile Photo */}
                  <div className="relative inline-block mb-4">
                    <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                      <User className="w-16 h-16 text-blue-600" />
                    </div>
                    <button className="absolute bottom-0 right-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors">
                      <Camera className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Name and NIS */}
                  <h2 className="text-xl font-bold text-gray-900 mb-1">Ahmad Santoso</h2>
                  <p className="text-sm text-gray-600 mb-4">NIS: 2024001</p>

                  {/* Status Badge */}
                  <Badge className="bg-green-100 text-green-700 mb-6">
                    Aktif
                  </Badge>

                  {/* Quick Info */}
                  <div className="space-y-3 text-left">
                    <div className="flex items-center gap-3 text-sm">
                      <School className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">Kelas XII IPA 1</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">Tahun Ajaran 2023/2024</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Award className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">Jurusan IPA</span>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Academic Summary */}
              <Card className="p-6 shadow-sm mt-6">
                <h3 className="font-semibold text-gray-900 mb-4">Ringkasan Akademik</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Rata-rata Nilai</span>
                    <span className="text-lg font-bold text-gray-900">84.6</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Kehadiran</span>
                    <span className="text-lg font-bold text-green-600">94%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Kredit Poin</span>
                    <span className="text-lg font-bold text-orange-600">31</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Ranking Kelas</span>
                    <span className="text-lg font-bold text-blue-600">5 / 36</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Right Column - Detailed Information */}
            <div className="lg:col-span-2">
              {/* Personal Information */}
              <Card className="p-6 shadow-sm mb-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-gray-900">Informasi Pribadi</h3>
                  <Button variant="outline" size="sm">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Profil
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">Nama Lengkap</Label>
                    <Input value="Ahmad Santoso" readOnly className="bg-gray-50" />
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">NIS</Label>
                    <Input value="2024001" readOnly className="bg-gray-50" />
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">NISN</Label>
                    <Input value="0012345678" readOnly className="bg-gray-50" />
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">Tempat, Tanggal Lahir</Label>
                    <Input value="Medan, 15 Januari 2007" readOnly className="bg-gray-50" />
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">Jenis Kelamin</Label>
                    <Input value="Laki-laki" readOnly className="bg-gray-50" />
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">Agama</Label>
                    <Input value="Islam" readOnly className="bg-gray-50" />
                  </div>
                  <div className="md:col-span-2">
                    <Label className="text-sm text-gray-600 mb-2 block">Alamat</Label>
                    <Input value="Jl. Sei Batang Hari No. 123, Medan" readOnly className="bg-gray-50" />
                  </div>
                </div>
              </Card>

              {/* Contact Information */}
              <Card className="p-6 shadow-sm mb-6">
                <h3 className="font-semibold text-gray-900 mb-6">Informasi Kontak</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        No. Telepon / HP
                      </div>
                    </Label>
                    <Input value="0812-3456-7890" readOnly className="bg-gray-50" />
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        Email
                      </div>
                    </Label>
                    <Input value="ahmad.santoso@student.budimurni.sch.id" readOnly className="bg-gray-50" />
                  </div>
                </div>
              </Card>

              {/* Parent Information */}
              <Card className="p-6 shadow-sm mb-6">
                <h3 className="font-semibold text-gray-900 mb-6">Informasi Orang Tua / Wali</h3>
                <div className="space-y-6">
                  {/* Father Info */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Ayah
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs text-gray-600 mb-1 block">Nama Lengkap</Label>
                        <Input value="Bambang Santoso" readOnly className="bg-gray-50" />
                      </div>
                      <div>
                        <Label className="text-xs text-gray-600 mb-1 block">Pekerjaan</Label>
                        <Input value="Wiraswasta" readOnly className="bg-gray-50" />
                      </div>
                      <div>
                        <Label className="text-xs text-gray-600 mb-1 block">No. Telepon</Label>
                        <Input value="0811-2345-6789" readOnly className="bg-gray-50" />
                      </div>
                      <div>
                        <Label className="text-xs text-gray-600 mb-1 block">Pendidikan Terakhir</Label>
                        <Input value="S1" readOnly className="bg-gray-50" />
                      </div>
                    </div>
                  </div>

                  {/* Mother Info */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Ibu
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs text-gray-600 mb-1 block">Nama Lengkap</Label>
                        <Input value="Siti Aminah" readOnly className="bg-gray-50" />
                      </div>
                      <div>
                        <Label className="text-xs text-gray-600 mb-1 block">Pekerjaan</Label>
                        <Input value="Ibu Rumah Tangga" readOnly className="bg-gray-50" />
                      </div>
                      <div>
                        <Label className="text-xs text-gray-600 mb-1 block">No. Telepon</Label>
                        <Input value="0822-3456-7890" readOnly className="bg-gray-50" />
                      </div>
                      <div>
                        <Label className="text-xs text-gray-600 mb-1 block">Pendidikan Terakhir</Label>
                        <Input value="SMA" readOnly className="bg-gray-50" />
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Academic Information */}
              <Card className="p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-6">Informasi Akademik</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">Kelas</Label>
                    <Input value="XII IPA 1" readOnly className="bg-gray-50" />
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">Jurusan</Label>
                    <Input value="IPA (Ilmu Pengetahuan Alam)" readOnly className="bg-gray-50" />
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">Tahun Masuk</Label>
                    <Input value="2021/2022" readOnly className="bg-gray-50" />
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">Wali Kelas</Label>
                    <Input value="Ibu Sri Wahyuni, S.Pd" readOnly className="bg-gray-50" />
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">Status</Label>
                    <Input value="Aktif" readOnly className="bg-gray-50" />
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 mb-2 block">No. Induk Siswa (NIS)</Label>
                    <Input value="2024001" readOnly className="bg-gray-50" />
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
