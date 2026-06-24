import { StudentSidebar } from '../../components/StudentSidebar';
import { StudentTopNavbar } from '../../components/StudentTopNavbar';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { Link } from 'react-router';
import {
  Award,
  TrendingUp,
  ClipboardList,
  FileText,
  AlertTriangle,
  CheckCircle,
  Clock,
  Calendar
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

// Recent violations data
const recentViolations = [
  {
    id: 1,
    date: '2024-04-10',
    violation: 'Terlambat masuk kelas',
    points: 5,
    status: 'Tercatat'
  },
  {
    id: 2,
    date: '2024-04-05',
    violation: 'Tidak menggunakan seragam lengkap',
    points: 10,
    status: 'Tercatat'
  },
  {
    id: 3,
    date: '2024-03-28',
    violation: 'Terlambat masuk kelas',
    points: 5,
    status: 'Tercatat'
  },
];

// Recent grades
const recentGrades = [
  { subject: 'Matematika', nilai: 85, grade: 'B' },
  { subject: 'Bahasa Indonesia', nilai: 90, grade: 'A' },
  { subject: 'Bahasa Inggris', nilai: 88, grade: 'B+' },
  { subject: 'Fisika', nilai: 82, grade: 'B' },
  { subject: 'Kimia', nilai: 78, grade: 'B-' },
];

// Announcements
const announcements = [
  {
    id: 1,
    title: 'Ujian Tengah Semester',
    date: '2024-04-20',
    content: 'Ujian Tengah Semester akan dilaksanakan pada tanggal 25-30 April 2024',
    type: 'important'
  },
  {
    id: 2,
    title: 'Libur Semester',
    date: '2024-04-15',
    content: 'Libur semester akan dimulai tanggal 1 Mei 2024',
    type: 'info'
  },
  {
    id: 3,
    title: 'Pembayaran SPP',
    date: '2024-04-12',
    content: 'Harap melakukan pembayaran SPP sebelum tanggal 15 setiap bulan',
    type: 'warning'
  },
];

export function StudentDashboard() {
  const totalCreditPoints = 26;
  const maxCreditPoints = 100;
  const attendancePercentage = 94;
  const academicAverage = 84.6;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <StudentSidebar activeMenu="Dashboard" />

      {/* Main Content */}
      <div className="ml-64">
        {/* Top Navbar */}
        <StudentTopNavbar title="Dashboard Siswa" />

        {/* Content Area */}
        <main className="pt-16 p-6 pb-24">
          {/* Welcome Section */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Selamat Datang, Ahmad Santoso!</h1>
            <p className="text-gray-600">NIS: 2024001 | Kelas: XII IPA 1</p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {/* Credit Points Card */}
            <Card className="p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-orange-600" />
                </div>
                <Badge 
                  variant={totalCreditPoints < 50 ? "default" : totalCreditPoints < 80 ? "secondary" : "destructive"}
                  className={totalCreditPoints < 50 ? "bg-green-100 text-green-700" : totalCreditPoints < 80 ? "bg-yellow-100 text-yellow-700" : ""}
                >
                  {totalCreditPoints < 50 ? 'Baik' : totalCreditPoints < 80 ? 'Perlu Perhatian' : 'Kritis'}
                </Badge>
              </div>
              <h3 className="text-sm text-gray-600 mb-1">Total Kredit Poin</h3>
              <div className="flex items-baseline gap-2 mb-3">
                <p className="text-3xl font-bold text-gray-900">{totalCreditPoints}</p>
                <p className="text-sm text-gray-500">/ {maxCreditPoints}</p>
              </div>
              <Progress value={(totalCreditPoints / maxCreditPoints) * 100} className="h-2" />
            </Card>

            {/* Attendance Card */}
            <Card className="p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <ClipboardList className="w-6 h-6 text-blue-600" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="text-sm text-gray-600 mb-1">Kehadiran</h3>
              <div className="flex items-baseline gap-2 mb-1">
                <p className="text-3xl font-bold text-gray-900">{attendancePercentage}%</p>
              </div>
              <p className="text-xs text-green-600 font-medium">Semester ini</p>
            </Card>

            {/* Academic Average Card */}
            <Card className="p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
                <Badge className="bg-green-100 text-green-700">Baik</Badge>
              </div>
              <h3 className="text-sm text-gray-600 mb-1">Rata-rata Nilai</h3>
              <div className="flex items-baseline gap-2 mb-1">
                <p className="text-3xl font-bold text-gray-900">{academicAverage}</p>
              </div>
              <p className="text-xs text-gray-500">Semester Genap 2023/2024</p>
            </Card>

            {/* Status Card */}
            <Card className="p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-purple-600" />
                </div>
              </div>
              <h3 className="text-sm text-gray-600 mb-1">Status Akademik</h3>
              <p className="text-lg font-bold text-gray-900 mb-1">Aktif</p>
              <p className="text-xs text-gray-500">Tahun Ajaran 2023/2024</p>
            </Card>
          </div>


          {/* Recent Data Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Recent Violations */}
            <Card className="p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Pelanggaran Terbaru</h3>
                <Link to="/kredit-poin" className="text-sm text-blue-600 hover:underline">
                  Lihat Semua
                </Link>
              </div>
              <div className="space-y-3">
                {recentViolations.map((violation) => (
                  <div key={violation.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <AlertTriangle className="w-5 h-5 text-orange-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 mb-1">{violation.violation}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        <span>{violation.date}</span>
                      </div>
                    </div>
                    <Badge variant="destructive" className="flex-shrink-0">+{violation.points}</Badge>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Grades */}
            <Card className="p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Nilai Terbaru</h3>
                <Link to="http://localhost:5174/nilai" className="text-sm text-blue-600 hover:underline">
                  Lihat Semua
                </Link>
              </div>
              <div className="space-y-3">
                {recentGrades.map((grade, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{grade.subject}</p>
                        <p className="text-xs text-gray-500">UTS Semester Genap</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">{grade.nilai}</p>
                      <Badge className="bg-blue-100 text-blue-700 mt-1">{grade.grade}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
