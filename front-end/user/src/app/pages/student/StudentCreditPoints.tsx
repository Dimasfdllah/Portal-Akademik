import { StudentSidebar } from '../../components/StudentSidebar';
import { StudentTopNavbar } from '../../components/StudentTopNavbar';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { Input } from '../../components/ui/input';
import { 
  Award, 
  AlertTriangle, 
  Search,
  Calendar,
  Filter,
  Download,
  TrendingUp,
  TrendingDown,
  User
} from 'lucide-react';
import { Button } from '../../components/ui/button';
import { useState } from 'react';

// Mock violations data
const violationsHistory = [
  {
    id: 1,
    date: '2024-04-10',
    time: '07:45',
    violation: 'Terlambat masuk kelas',
    category: 'Kedisiplinan',
    points: 5,
    teacher: 'Ibu Sri Wahyuni, S.Pd',
    notes: 'Terlambat 15 menit',
    status: 'Tercatat'
  },
  {
    id: 2,
    date: '2024-04-05',
    time: '08:00',
    violation: 'Tidak menggunakan seragam lengkap',
    category: 'Kerapian',
    points: 10,
    teacher: 'Pak Budi Santoso, S.Pd',
    notes: 'Tidak memakai dasi',
    status: 'Tercatat'
  },
  {
    id: 3,
    date: '2024-03-28',
    time: '07:50',
    violation: 'Terlambat masuk kelas',
    category: 'Kedisiplinan',
    points: 5,
    teacher: 'Ibu Sri Wahyuni, S.Pd',
    notes: 'Terlambat 10 menit',
    status: 'Tercatat'
  },
  {
    id: 4,
    date: '2024-03-15',
    time: '10:30',
    violation: 'Tidak mengerjakan PR',
    category: 'Akademik',
    points: 3,
    teacher: 'Pak Ahmad Hidayat, S.Pd',
    notes: 'PR Matematika',
    status: 'Tercatat'
  },
  {
    id: 5,
    date: '2024-03-08',
    time: '13:15',
    violation: 'Membuat keributan di kelas',
    category: 'Kedisiplinan',
    points: 8,
    teacher: 'Ibu Siti Nurhaliza, S.Pd',
    notes: 'Ribut saat pelajaran',
    status: 'Tercatat'
  },
];

const categoryBreakdown = [
  { category: 'Kedisiplinan', points: 18, count: 3, color: 'bg-orange-500' },
  { category: 'Kerapian', points: 10, count: 1, color: 'bg-yellow-500' },
  { category: 'Akademik', points: 3, count: 1, color: 'bg-blue-500' },
];

export function StudentCreditPoints() {
  const [searchTerm, setSearchTerm] = useState('');
  const totalPoints = 31;
  const maxPoints = 100;
  const monthlyIncrease = 8;

  const filteredViolations = violationsHistory.filter(violation =>
    violation.violation.toLowerCase().includes(searchTerm.toLowerCase()) ||
    violation.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    violation.teacher.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <StudentSidebar activeMenu="Kredit Poin Saya" />
      <div className="ml-64">
        <StudentTopNavbar title="Kredit Poin Saya" />
        <main className="pt-16 p-6 pb-24">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Kredit Poin Pelanggaran</h1>
            <p className="text-gray-600">Pantau dan kelola kredit poin pelanggaran Anda</p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {/* Total Points Card */}
            <Card className="p-6 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-orange-600" />
                </div>
                <Badge 
                  variant={totalPoints < 50 ? "default" : totalPoints < 80 ? "secondary" : "destructive"}
                  className={totalPoints < 50 ? "bg-green-100 text-green-700" : totalPoints < 80 ? "bg-yellow-100 text-yellow-700" : ""}
                >
                  {totalPoints < 50 ? 'Baik' : totalPoints < 80 ? 'Perlu Perhatian' : 'Kritis'}
                </Badge>
              </div>
              <h3 className="text-sm text-gray-600 mb-2">Total Kredit Poin</h3>
              <div className="flex items-baseline gap-2 mb-3">
                <p className="text-4xl font-bold text-gray-900">{totalPoints}</p>
                <p className="text-lg text-gray-500">/ {maxPoints}</p>
              </div>
              <Progress value={(totalPoints / maxPoints) * 100} className="h-2 mb-3" />
              <p className="text-xs text-gray-500">
                {maxPoints - totalPoints} poin tersisa sebelum mencapai batas maksimal
              </p>
            </Card>

            {/* Monthly Increase */}
            <Card className="p-6 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-red-600" />
                </div>
                <TrendingUp className="w-5 h-5 text-red-600" />
              </div>
              <h3 className="text-sm text-gray-600 mb-2">Bulan Ini</h3>
              <div className="flex items-baseline gap-2 mb-2">
                <p className="text-4xl font-bold text-gray-900">+{monthlyIncrease}</p>
                <p className="text-sm text-gray-500">poin</p>
              </div>
              <p className="text-xs text-red-600 font-medium">
                Meningkat dari bulan lalu
              </p>
            </Card>

            {/* Total Violations */}
            <Card className="p-6 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
              <h3 className="text-sm text-gray-600 mb-2">Total Pelanggaran</h3>
              <div className="flex items-baseline gap-2 mb-2">
                <p className="text-4xl font-bold text-gray-900">{violationsHistory.length}</p>
                <p className="text-sm text-gray-500">kasus</p>
              </div>
              <p className="text-xs text-gray-500">
                Semester Genap 2023/2024
              </p>
            </Card>
          </div>

          {/* Category Breakdown */}
          <Card className="p-6 shadow-sm mb-6">
            <h3 className="font-semibold text-gray-900 mb-4">Kategori Pelanggaran</h3>
            <div className="space-y-4">
              {categoryBreakdown.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                      <span className="text-sm font-medium text-gray-900">{item.category}</span>
                      <Badge variant="outline" className="text-xs">{item.count} kasus</Badge>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">{item.points} poin</span>
                  </div>
                  <Progress 
                    value={(item.points / totalPoints) * 100} 
                    className="h-2"
                  />
                </div>
              ))}
            </div>
          </Card>

          {/* Violations History */}
          <Card className="p-6 shadow-sm">
            {/* Table Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="font-semibold text-gray-900">Riwayat Pelanggaran</h3>
                <p className="text-sm text-gray-500">Daftar lengkap pelanggaran Anda</p>
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:flex-initial">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Cari pelanggaran..."
                    className="pl-10 w-full sm:w-64"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">No</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Tanggal & Waktu</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Pelanggaran</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Kategori</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Poin</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Guru Pelapor</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Keterangan</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredViolations.map((violation, index) => (
                    <tr key={violation.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4 text-sm text-gray-900">{index + 1}</td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2 text-sm text-gray-900">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <div>
                            <p>{violation.date}</p>
                            <p className="text-xs text-gray-500">{violation.time}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-900">{violation.violation}</td>
                      <td className="py-4 px-4">
                        <Badge variant="outline" className="text-xs">
                          {violation.category}
                        </Badge>
                      </td>
                      <td className="py-4 px-4">
                        <Badge variant="destructive" className="font-semibold">
                          +{violation.points}
                        </Badge>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <User className="w-4 h-4 text-blue-600" />
                          </div>
                          <span className="text-sm text-gray-900">{violation.teacher}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-600">{violation.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Empty State */}
            {filteredViolations.length === 0 && (
              <div className="text-center py-12">
                <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Tidak ada data yang ditemukan</p>
              </div>
            )}
          </Card>

          {/* Warning Alert */}
          {totalPoints >= 50 && (
            <Card className="p-6 shadow-sm mt-6 bg-yellow-50 border-yellow-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-6 h-6 text-yellow-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-yellow-900 mb-1">Peringatan!</h4>
                  <p className="text-sm text-yellow-800 mb-2">
                    Kredit poin Anda sudah mencapai {totalPoints} dari maksimal {maxPoints} poin. 
                    Silakan berhati-hati dan jaga kedisiplinan Anda untuk menghindari sanksi lebih lanjut.
                  </p>
                  <p className="text-xs text-yellow-700">
                    Sanksi: Siswa dengan poin ≥80 akan mendapat peringatan tertulis. Poin ≥100 akan dikenakan skorsing.
                  </p>
                </div>
              </div>
            </Card>
          )}
        </main>
      </div>
    </div>
  );
}
