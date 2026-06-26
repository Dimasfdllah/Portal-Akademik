import { StudentSidebar } from "../../components/StudentSidebar";
import { StudentTopNavbar } from "../../components/StudentTopNavbar";
import { Card } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Progress } from "../../components/ui/progress";
import { Award, AlertTriangle, Search, Calendar, User } from "lucide-react";
import { useState } from "react";
import { useStudentCreditPoint } from "../../../hooks/useCreditPoint";

export function StudentCreditPoints() {
  const [searchTerm, setSearchTerm] = useState("");
  const { creditPoints, totalPoint, loading, error } = useStudentCreditPoint();

  const maxPoints = 100;

  const filteredViolations = creditPoints.filter(
    (item) =>
      item.pelanggaran.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.catatan?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <StudentSidebar activeMenu="Kredit Poin Saya" />
        <div className="ml-64">
          <StudentTopNavbar title="Kredit Poin Saya" />
          <main className="pt-25 p-6 flex items-center justify-center min-h-[60vh]">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
              <p className="text-gray-500">Memuat data kredit poin...</p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <StudentSidebar activeMenu="Kredit Poin Saya" />
        <div className="ml-64">
          <StudentTopNavbar title="Kredit Poin Saya" />
          <main className="pt-25 p-6 flex items-center justify-center min-h-[60vh]">
            <div className="text-center text-red-600">
              <p className="text-lg font-medium">Gagal memuat data</p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <StudentSidebar activeMenu="Kredit Poin Saya" />
      <div className="ml-64">
        <StudentTopNavbar title="Kredit Poin Saya" />
        <main className="pt-25 p-6 pb-24">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Total Points Card */}
            <Card className="p-6 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-orange-600" />
                </div>
                <Badge
                  className={
                    totalPoint < 50
                      ? "bg-green-100 text-green-700"
                      : totalPoint < 80
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                  }
                >
                  {totalPoint < 50
                    ? "Baik"
                    : totalPoint < 80
                      ? "Perlu Perhatian"
                      : "Kritis"}
                </Badge>
              </div>
              <h3 className="text-sm text-gray-600 mb-2">Total Kredit Poin</h3>
              <div className="flex items-baseline gap-2 mb-3">
                <p className="text-4xl font-bold text-gray-900">{totalPoint}</p>
                <p className="text-lg text-gray-500">/ {maxPoints}</p>
              </div>
              <Progress
                value={(totalPoint / maxPoints) * 100}
                className="h-2 mb-3"
              />
              <p className="text-xs text-gray-500">
                {maxPoints - totalPoint} poin tersisa sebelum mencapai batas
                maksimal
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
                <p className="text-4xl font-bold text-gray-900">
                  {creditPoints.length}
                </p>
                <p className="text-sm text-gray-500">kasus</p>
              </div>
              <p className="text-xs text-gray-500">Berdasarkan data tercatat</p>
            </Card>
          </div>

          {/* Violations History */}
          <Card className="p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="font-semibold text-gray-900">
                  Riwayat Pelanggaran
                </h3>
                <p className="text-sm text-gray-500">
                  Daftar lengkap pelanggaran Anda
                </p>
              </div>
              {/* Search */}
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cari pelanggaran..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                      No
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                      Tanggal
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                      Pelanggaran
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                      Poin
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                      Keterangan
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredViolations.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="text-center py-12 text-gray-500"
                      >
                        <div className="flex flex-col items-center gap-2">
                          <Search className="w-12 h-12 text-gray-300" />
                          <p>Tidak ada data pelanggaran</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredViolations.map((item, index) => (
                      <tr
                        key={item.id}
                        className="border-b border-gray-100 hover:bg-gray-50"
                      >
                        <td className="py-4 px-4 text-sm text-gray-900">
                          {index + 1}
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2 text-sm text-gray-900">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <p>
                              {item.tanggal
                                ? new Date(item.tanggal).toLocaleDateString(
                                    "id-ID",
                                    {
                                      day: "2-digit",
                                      month: "long",
                                      year: "numeric",
                                    },
                                  )
                                : "-"}
                            </p>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-sm text-gray-900">
                          {item.pelanggaran}
                        </td>
                        <td className="py-4 px-4">
                          <Badge
                            variant="destructive"
                            className="font-semibold"
                          >
                            +{item.poin}
                          </Badge>
                        </td>
                        <td className="py-4 px-4 text-sm text-gray-600">
                          {item.catatan || "-"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Warning Alert */}
          {totalPoint >= 50 && (
            <Card className="p-6 shadow-sm mt-6 bg-yellow-50 border-yellow-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-6 h-6 text-yellow-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-yellow-900 mb-1">
                    Peringatan!
                  </h4>
                  <p className="text-sm text-yellow-800 mb-2">
                    Kredit poin Anda sudah mencapai {totalPoint} dari maksimal{" "}
                    {maxPoints} poin. Silakan berhati-hati dan jaga kedisiplinan
                    Anda untuk menghindari sanksi lebih lanjut.
                  </p>
                  <p className="text-xs text-yellow-700">
                    Sanksi: Siswa dengan poin ≥80 akan mendapat peringatan
                    tertulis. Poin ≥100 akan dikenakan skorsing.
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
