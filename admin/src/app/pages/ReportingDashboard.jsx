import { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { TopNavbar } from '../components/TopNavbar';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Calendar, FileDown, FileText, TrendingUp, Users, AlertTriangle, Award } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

const violationTrendData = [
  { month: 'Agustus', violations: 42, students: 35, id: 'agustus' },
  { month: 'September', violations: 38, students: 32, id: 'september' },
  { month: 'Oktober', violations: 55, students: 41, id: 'oktober' },
  { month: 'November', violations: 48, students: 38, id: 'november' },
  { month: 'Desember', violations: 35, students: 28, id: 'desember' },
  { month: 'Januari', violations: 52, students: 39, id: 'januari' },
  { month: 'Februari', violations: 48, students: 36, id: 'februari' },
  { month: 'Maret', violations: 45, students: 33, id: 'maret' },
];

const classRecapData = [
  { 
    id: 'x-a',
    class: 'X-A', 
    totalViolations: 15, 
    totalStudents: 32, 
    minor: 8, 
    moderate: 5, 
    major: 2,
    totalPoints: 285,
    averagePoints: 8.9
  },
  { 
    id: 'x-b',
    class: 'X-B', 
    totalViolations: 18, 
    totalStudents: 30, 
    minor: 10, 
    moderate: 6, 
    major: 2,
    totalPoints: 320,
    averagePoints: 10.7
  },
  { 
    id: 'xi-a',
    class: 'XI-A', 
    totalViolations: 23, 
    totalStudents: 31, 
    minor: 12, 
    moderate: 8, 
    major: 3,
    totalPoints: 425,
    averagePoints: 13.7
  },
  { 
    id: 'xi-b',
    class: 'XI-B', 
    totalViolations: 19, 
    totalStudents: 29, 
    minor: 11, 
    moderate: 6, 
    major: 2,
    totalPoints: 350,
    averagePoints: 12.1
  },
  { 
    id: 'xi-ipa-1',
    class: 'XI-IPA-1', 
    totalViolations: 12, 
    totalStudents: 28, 
    minor: 7, 
    moderate: 4, 
    major: 1,
    totalPoints: 210,
    averagePoints: 7.5
  },
  { 
    id: 'xi-ipa-2',
    class: 'XI-IPA-2', 
    totalViolations: 14, 
    totalStudents: 27, 
    minor: 9, 
    moderate: 4, 
    major: 1,
    totalPoints: 245,
    averagePoints: 9.1
  },
  { 
    id: 'xii-a',
    class: 'XII-A', 
    totalViolations: 16, 
    totalStudents: 30, 
    minor: 8, 
    moderate: 6, 
    major: 2,
    totalPoints: 295,
    averagePoints: 9.8
  },
  { 
    id: 'xii-b',
    class: 'XII-B', 
    totalViolations: 20, 
    totalStudents: 28, 
    minor: 10, 
    moderate: 7, 
    major: 3,
    totalPoints: 380,
    averagePoints: 13.6
  },
  { 
    id: 'xii-ipa-1',
    class: 'XII-IPA-1', 
    totalViolations: 11, 
    totalStudents: 26, 
    minor: 7, 
    moderate: 3, 
    major: 1,
    totalPoints: 185,
    averagePoints: 7.1
  },
  { 
    id: 'xii-ips-1',
    class: 'XII-IPS-1', 
    totalViolations: 13, 
    totalStudents: 25, 
    minor: 8, 
    moderate: 4, 
    major: 1,
    totalPoints: 225,
    averagePoints: 9.0
  },
];

const topViolators = [
  { rank: 1, name: 'Dimas Prasetyo', class: 'X-B', totalPoints: 112, violations: 8 },
  { rank: 2, name: 'Rina Kusuma', class: 'XI-A', totalPoints: 105, violations: 7 },
  { rank: 3, name: 'Fikri Akbar', class: 'X-A', totalPoints: 80, violations: 6 },
  { rank: 4, name: 'Budi Setiawan', class: 'XII-A', totalPoints: 65, violations: 5 },
  { rank: 5, name: 'Dewi Lestari', class: 'XI-B', totalPoints: 55, violations: 4 },
];

export function ReportingDashboard() {
  const [dateFrom, setDateFrom] = useState('2025-09-01');
  const [dateTo, setDateTo] = useState('2026-03-10');
  const [selectedClass, setSelectedClass] = useState('');

  const classes = classRecapData.map(c => c.class);

  // Calculate totals
  const totalViolations = classRecapData.reduce((sum, c) => sum + c.totalViolations, 0);
  const totalStudentsViolated = classRecapData.reduce((sum, c) => sum + c.totalStudents, 0);
  const totalPoints = classRecapData.reduce((sum, c) => sum + c.totalPoints, 0);
  const highestPointStudent = topViolators[0];

  const filteredClassData = selectedClass 
    ? classRecapData.filter(c => c.class === selectedClass)
    : classRecapData;

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar activeMenu="Laporan" />
      
      <div className="ml-64">
        <TopNavbar title="Laporan" />
        
        <main className="pt-16 p-6">
          {/* Header */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Laporan Kredit Poin Pelanggaran</h1>
                <p className="text-gray-600">Analisis dan rekapitulasi data pelanggaran siswa</p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="gap-2">
                  <FileText className="w-5 h-5" />
                  Export PDF
                </Button>
                <Button className="bg-green-600 hover:bg-green-700 text-white gap-2">
                  <FileDown className="w-5 h-5" />
                  Export Excel
                </Button>
              </div>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Date From */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Dari Tanggal
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Date To */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sampai Tanggal
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Class Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filter Kelas
                </label>
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Semua Kelas</option>
                  {classes.map(cls => (
                    <option key={cls} value={cls}>{cls}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Period Info */}
            <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-900">
                <span className="font-semibold">Periode Laporan:</span> {new Date(dateFrom).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })} - {new Date(dateTo).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                {selectedClass && <span className="ml-2">| <span className="font-semibold">Kelas:</span> {selectedClass}</span>}
              </p>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <AlertTriangle className="w-6 h-6 text-blue-600" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-sm text-gray-600 mb-1">Total Pelanggaran</p>
              <p className="text-3xl font-bold text-gray-900">{totalViolations}</p>
              <p className="text-xs text-gray-500 mt-2">Dalam periode ini</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Users className="w-6 h-6 text-orange-600" />
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-1">Siswa Melanggar</p>
              <p className="text-3xl font-bold text-gray-900">{totalStudentsViolated}</p>
              <p className="text-xs text-gray-500 mt-2">Siswa terlibat</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="bg-red-100 p-3 rounded-lg">
                  <Award className="w-6 h-6 text-red-600" />
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-1">Poin Tertinggi</p>
              <p className="text-2xl font-bold text-red-600">{highestPointStudent.totalPoints} Poin</p>
              <p className="text-xs text-gray-500 mt-2">{highestPointStudent.name}</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-1">Total Akumulasi Poin</p>
              <p className="text-3xl font-bold text-gray-900">{totalPoints}</p>
              <p className="text-xs text-gray-500 mt-2">Semua kelas</p>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Violation Trend Chart */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Tren Pelanggaran Bulanan</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={violationTrendData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="month" 
                    stroke="#6b7280" 
                    style={{ fontSize: '12px' }}
                    tick={{ fill: '#6b7280' }}
                  />
                  <YAxis 
                    stroke="#6b7280" 
                    style={{ fontSize: '12px' }}
                    tick={{ fill: '#6b7280' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '12px'
                    }} 
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line 
                    type="monotone" 
                    dataKey="violations" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    name="Jumlah Pelanggaran"
                    dot={{ fill: '#3b82f6', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="students" 
                    stroke="#f59e0b" 
                    strokeWidth={2}
                    name="Jumlah Siswa"
                    dot={{ fill: '#f59e0b', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Class Comparison Chart */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Perbandingan Pelanggaran per Kelas</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={filteredClassData.slice(0, 6)} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="class" 
                    stroke="#6b7280" 
                    style={{ fontSize: '12px' }}
                    tick={{ fill: '#6b7280' }}
                  />
                  <YAxis 
                    stroke="#6b7280" 
                    style={{ fontSize: '12px' }}
                    tick={{ fill: '#6b7280' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '12px'
                    }} 
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar 
                    dataKey="minor" 
                    fill="#3b82f6" 
                    name="Ringan" 
                    stackId="violations" 
                    radius={[0, 0, 0, 0]}
                  />
                  <Bar 
                    dataKey="moderate" 
                    fill="#f59e0b" 
                    name="Sedang" 
                    stackId="violations" 
                    radius={[0, 0, 0, 0]}
                  />
                  <Bar 
                    dataKey="major" 
                    fill="#ef4444" 
                    name="Berat" 
                    stackId="violations" 
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Violators */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">5 Siswa dengan Poin Tertinggi</h3>
            <div className="space-y-3">
              {topViolators.map((student) => (
                <div key={student.rank} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white
                      ${student.rank === 1 ? 'bg-yellow-500' : 
                        student.rank === 2 ? 'bg-gray-400' : 
                        student.rank === 3 ? 'bg-orange-600' : 'bg-gray-300'}`}
                    >
                      {student.rank}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{student.name}</p>
                      <p className="text-sm text-gray-600">Kelas {student.class}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Total Pelanggaran</p>
                      <p className="font-bold text-gray-900">{student.violations} kasus</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Total Poin</p>
                      <p className={`text-2xl font-bold ${student.totalPoints >= 100 ? 'text-red-600' : 'text-orange-600'}`}>
                        {student.totalPoints}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Class Recap Table */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Rekapitulasi per Kelas</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Kelas</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Total Pelanggaran</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Jumlah Siswa</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Ringan</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Sedang</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Berat</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Total Poin</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Rata-rata Poin</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredClassData.map((classData, index) => (
                    <tr key={classData.class} className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                      <td className="py-4 px-6 font-semibold text-gray-900">{classData.class}</td>
                      <td className="py-4 px-6">
                        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                          {classData.totalViolations} kasus
                        </Badge>
                      </td>
                      <td className="py-4 px-6 text-gray-700">{classData.totalStudents} siswa</td>
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-sm font-medium">
                          {classData.minor}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-orange-50 text-orange-700 text-sm font-medium">
                          {classData.moderate}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-red-50 text-red-700 text-sm font-medium">
                          {classData.major}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-bold text-gray-900">{classData.totalPoints}</td>
                      <td className="py-4 px-6">
                        <span className={`font-bold ${
                          classData.averagePoints >= 12 ? 'text-red-600' :
                          classData.averagePoints >= 9 ? 'text-orange-600' :
                          'text-green-600'
                        }`}>
                          {classData.averagePoints.toFixed(1)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-blue-50 border-t-2 border-blue-200">
                  <tr>
                    <td className="py-4 px-6 font-bold text-gray-900">TOTAL</td>
                    <td className="py-4 px-6">
                      <Badge className="bg-blue-600 text-white hover:bg-blue-600">
                        {filteredClassData.reduce((sum, c) => sum + c.totalViolations, 0)} kasus
                      </Badge>
                    </td>
                    <td className="py-4 px-6 font-bold text-gray-900">
                      {filteredClassData.reduce((sum, c) => sum + c.totalStudents, 0)} siswa
                    </td>
                    <td className="py-4 px-6 font-bold text-blue-700">
                      {filteredClassData.reduce((sum, c) => sum + c.minor, 0)}
                    </td>
                    <td className="py-4 px-6 font-bold text-orange-700">
                      {filteredClassData.reduce((sum, c) => sum + c.moderate, 0)}
                    </td>
                    <td className="py-4 px-6 font-bold text-red-700">
                      {filteredClassData.reduce((sum, c) => sum + c.major, 0)}
                    </td>
                    <td className="py-4 px-6 font-bold text-gray-900">
                      {filteredClassData.reduce((sum, c) => sum + c.totalPoints, 0)}
                    </td>
                    <td className="py-4 px-6 font-bold text-gray-900">
                      {(filteredClassData.reduce((sum, c) => sum + c.averagePoints, 0) / filteredClassData.length).toFixed(1)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Footer Note */}
          <div className="mt-6 p-4 bg-gray-100 rounded-lg border border-gray-200">
            <p className="text-sm text-gray-600">
              <span className="font-semibold">Catatan:</span> Laporan ini dihasilkan pada {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })} WIB. 
              Data dapat berubah sewaktu-waktu sesuai dengan input pelanggaran terbaru.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}