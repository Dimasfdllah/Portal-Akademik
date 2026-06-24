import { Search, Filter, FileDown, Eye, Edit, Trash2 } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

const violations = [
  {
    id: 1,
    studentName: 'Ahmad Rizki Pratama',
    class: 'XI-A',
    violationType: 'Terlambat Masuk Kelas',
    points: 5,
    reportedBy: 'Drs. Budi Santoso',
    date: '2026-03-01',
    status: 'Handled'
  },
  {
    id: 2,
    studentName: 'Siti Nurhaliza',
    class: 'X-B',
    violationType: 'Tidak Mengerjakan Tugas',
    points: 10,
    reportedBy: 'Sri Wahyuni, S.Pd',
    date: '2026-03-02',
    status: 'Pending'
  },
  {
    id: 3,
    studentName: 'Budi Setiawan',
    class: 'XII-A',
    violationType: 'Tidak Memakai Seragam Lengkap',
    points: 15,
    reportedBy: 'Ahmad Fauzi, M.Pd',
    date: '2026-03-02',
    status: 'Handled'
  },
  {
    id: 4,
    studentName: 'Dewi Lestari',
    class: 'XI-B',
    violationType: 'Membuat Keributan',
    points: 20,
    reportedBy: 'Dra. Siti Aminah',
    date: '2026-03-03',
    status: 'Pending'
  },
  {
    id: 5,
    studentName: 'Fikri Akbar',
    class: 'X-A',
    violationType: 'Tidak Masuk Tanpa Keterangan',
    points: 25,
    reportedBy: 'Dr. Hendra Wijaya',
    date: '2026-03-03',
    status: 'Handled'
  },
];

export function ViolationsTable() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Pelanggaran Terbaru
        </h3>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari siswa..."
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
            />
          </div>

          {/* Filter */}
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </Button>

          {/* Export */}
          <Button variant="outline" size="sm" className="gap-2">
            <FileDown className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Nama Siswa</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Kelas</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Jenis Pelanggaran</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Poin</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Dilaporkan Oleh</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Tanggal</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {violations.map((violation) => (
              <tr
                key={violation.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="py-4 px-4 text-sm text-gray-900">
                  {violation.studentName}
                </td>

                <td className="py-4 px-4 text-sm text-gray-600">
                  {violation.class}
                </td>

                <td className="py-4 px-4 text-sm text-gray-900">
                  {violation.violationType}
                </td>

                <td className="py-4 px-4">
                  <span
                    className={`inline-flex items-center justify-center w-12 h-8 rounded-md text-sm font-semibold
                    ${
                      violation.points <= 10
                        ? 'bg-blue-100 text-blue-700'
                        : violation.points <= 20
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {violation.points}
                  </span>
                </td>

                <td className="py-4 px-4 text-sm text-gray-600">
                  {violation.reportedBy}
                </td>

                <td className="py-4 px-4 text-sm text-gray-600">
                  {violation.date}
                </td>

                <td className="py-4 px-4">
                  <Badge
                    variant={
                      violation.status === 'Handled'
                        ? 'default'
                        : 'secondary'
                    }
                    className={
                      violation.status === 'Handled'
                        ? 'bg-green-100 text-green-700 hover:bg-green-100'
                        : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100'
                    }
                  >
                    {violation.status === 'Handled'
                      ? 'Tertangani'
                      : 'Pending'}
                  </Badge>
                </td>

                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <button
                      className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                      title="Lihat Detail"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    <button
                      className="p-1.5 text-gray-600 hover:bg-gray-50 rounded transition-colors"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>

                    <button
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
                      title="Hapus"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-600">
          Menampilkan 1-5 dari 48 data
        </p>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>
            Sebelumnya
          </Button>

          <Button
            variant="outline"
            size="sm"
            className="bg-blue-600 text-white border-blue-600 hover:bg-blue-700"
          >
            1
          </Button>

          <Button variant="outline" size="sm">
            2
          </Button>

          <Button variant="outline" size="sm">
            3
          </Button>

          <Button variant="outline" size="sm">
            Selanjutnya
          </Button>
        </div>
      </div>
    </div>
  );
}