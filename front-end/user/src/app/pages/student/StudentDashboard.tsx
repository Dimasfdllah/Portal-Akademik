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

// Mock data for charts
const monthlyViolationsData = [
  { month: 'Jan', poin: 5 },
  { month: 'Feb', poin: 8 },
  { month: 'Mar', poin: 12 },
  { month: 'Apr', poin: 6 },
];

const attendanceData = [
  { month: 'Jan', hadir: 95, izin: 3, sakit: 2 },
  { month: 'Feb', hadir: 92, izin: 5, sakit: 3 },
  { month: 'Mar', hadir: 98, izin: 2, sakit: 0 },
  { month: 'Apr', hadir: 88, izin: 8, sakit: 4 },
];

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

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Credit Points Trend */}
            <Card className="p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">Trend Kredit Poin</h3>
                  <p className="text-sm text-gray-500">4 Bulan Terakhir</p>
                </div>
                <AlertTriangle className="w-5 h-5 text-orange-600" />
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={monthlyViolationsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="poin" fill="#f97316" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            {/* Attendance Trend */}
            <Card className="p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">Trend Kehadiran</h3>
                  <p className="text-sm text-gray-500">4 Bulan Terakhir</p>
                </div>
                <ClipboardList className="w-5 h-5 text-blue-600" />
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="hadir" stroke="#3b82f6" strokeWidth={2} />
                  <Line type="monotone" dataKey="izin" stroke="#f59e0b" strokeWidth={2} />
                  <Line type="monotone" dataKey="sakit" stroke="#ef4444" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
              <div className="flex gap-4 mt-4 justify-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-xs text-gray-600">Hadir</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <span className="text-xs text-gray-600">Izin</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-xs text-gray-600">Sakit</span>
                </div>
              </div>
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
                <Link to="/nilai" className="text-sm text-blue-600 hover:underline">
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

          {/* Announcements Section */}
          <Card className="p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Pengumuman Terbaru</h3>
              <Link to="/pengumuman" className="text-sm text-blue-600 hover:underline">
                Lihat Semua
              </Link>
            </div>
            <div className="space-y-3">
              {announcements.map((announcement) => (
                <div key={announcement.id} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    announcement.type === 'important' ? 'bg-red-100' :
                    announcement.type === 'warning' ? 'bg-yellow-100' : 'bg-blue-100'
                  }`}>
                    {announcement.type === 'important' ? (
                      <AlertTriangle className={`w-5 h-5 ${
                        announcement.type === 'important' ? 'text-red-600' : 'text-blue-600'
                      }`} />
                    ) : (
                      <Calendar className={`w-5 h-5 ${
                        announcement.type === 'warning' ? 'text-yellow-600' : 'text-blue-600'
                      }`} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-medium text-gray-900">{announcement.title}</h4>
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${
                          announcement.type === 'important' ? 'border-red-300 text-red-700' :
                          announcement.type === 'warning' ? 'border-yellow-300 text-yellow-700' :
                          'border-blue-300 text-blue-700'
                        }`}
                      >
                        {announcement.type === 'important' ? 'Penting' : 
                         announcement.type === 'warning' ? 'Peringatan' : 'Info'}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{announcement.content}</p>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>{announcement.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
}
