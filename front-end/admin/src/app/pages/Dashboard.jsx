import React from "react";
import { Sidebar } from "../components/Sidebar";
import { TopNavbar } from "../components/TopNavbar";
import { StatCard } from "../components/StatCard";
// import { AlertSection } from '../components/AlertSection';
import {
  Users,
  GraduationCap,
  School,
  AlertTriangle,
  UserX,
  AlertCircle,
} from "lucide-react";
import { useViolationRecord } from "../../context/ViolationRecordContext";
import { useKelas } from "../../context/KelasContext";
import { useStudent } from "../../context/StudentContext";
import { Eye, Edit, Trash2 } from "lucide-react";

function Dashboard() {
  const { violationRecords, deleteViolationRecord } = useViolationRecord();
  const { kelasList } = useKelas();
  const { getTotalStudents, getStudentsNearingLimit, getStudentsOverLimit } =
    useStudent();

  const today = new Date().toISOString().split("T")[0];
  const todayViolations = violationRecords.filter((record) => {
    const recordDate = record.tanggal || record.date;
    return recordDate === today;

    const handleViewDetail = (record) => {
      alert(
        `Detail Pelanggaran:\n\n` +
          `Nama     : ${record.namaSiswa || record.studentName}\n` +
          `Kelas    : ${record.kelas || record.class}\n` +
          `Jenis    : ${record.jenisPelanggaran || record.violationType}\n` +
          `Poin     : +${record.poin || record.points}\n` +
          `Pelapor  : ${record.dilaporkanOleh || record.reportedBy}\n` +
          `Tanggal  : ${record.tanggal || record.date}\n` +
          `Catatan  : ${record.catatan || record.notes || "-"}`,
      );
    };
  });

  // Ambil 5 pelanggaran terbaru
  const recentViolations = violationRecords.slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar activeMenu="Dashboard" />

      <div className="ml-64">
        <TopNavbar title="Dashboard" />

        <main className="pt-20 p-6">
          {/* <AlertSection /> */}

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
            <StatCard
              title="Total Siswa"
              value={getTotalStudents()}
              icon={Users}
            />
            <StatCard title="Total Guru" value="87" icon={GraduationCap} />
            <StatCard
              title="Total Kelas"
              value={kelasList.length}
              icon={School}
              iconBgColor="bg-purple-100"
              iconColor="text-purple-600"
            />
            <StatCard
              title="Pelanggaran Hari Ini"
              value={todayViolations.length}
              icon={AlertTriangle}
              iconBgColor="bg-orange-100"
              iconColor="text-orange-600"
            />
            <StatCard
              title="Siswa Mendekati Batas"
              value={getStudentsNearingLimit()}
              icon={AlertCircle}
              trend="80-99 poin"
              trendUp={false}
              iconBgColor="bg-yellow-100"
              iconColor="text-yellow-600"
            />
            <StatCard
              title="Siswa Melebihi Batas"
              value={getStudentsOverLimit()}
              icon={UserX}
              trend="≥100 poin"
              trendUp={false}
              iconBgColor="bg-red-100"
              iconColor="text-red-600"
            />
          </div>

          {/* Pelanggaran Terbaru */}
          <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
            <div className="px-6 py-5 border-b flex justify-between items-center">
              <h2 className="text-xl font-semibold">Pelanggaran Terbaru</h2>
              <span className="text-sm text-gray-500">
                {violationRecords.length} pelanggaran tercatat
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                      Nama Siswa
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                      Kelas
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                      Jenis Pelanggaran
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-600">
                      Poin
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                      Dilaporkan Oleh
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                      Tanggal
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-600">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {recentViolations.length > 0 ? (
                    recentViolations.map((record) => (
                      <tr key={record.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium">
                          {record.namaSiswa || record.studentName}
                        </td>
                        <td className="px-6 py-4">
                          {record.kelas || record.class}
                        </td>
                        <td className="px-6 py-4">
                          {record.jenisPelanggaran || record.violationType}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className="inline-block bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
                            +{record.poin || record.points}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          {record.dilaporkanOleh || record.reportedBy}
                        </td>
                        <td className="px-6 py-4 text-gray-500">
                          {record.tanggal || record.date}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-center gap-2">
                            <button
                              onClick={() => handleViewDetail(record)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => deleteViolationRecord(record.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="7"
                        className="px-6 py-16 text-center text-gray-500"
                      >
                        Belum ada pelanggaran tercatat
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
