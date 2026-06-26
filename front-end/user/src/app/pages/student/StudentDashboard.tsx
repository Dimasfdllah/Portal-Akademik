import { useMemo } from "react";
import { StudentSidebar } from "../../components/StudentSidebar";
import { StudentTopNavbar } from "../../components/StudentTopNavbar";
import { Card } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Progress } from "../../components/ui/progress";
import { Link } from "react-router";
import {
  Award,
  TrendingUp,
  ClipboardList,
  FileText,
  AlertTriangle,
  CheckCircle,
  Clock,
  User,
} from "lucide-react";
import useStudentProfile from "../../../hooks/useProfile";
import useStudentCreditPoint from "../../../hooks/useCreditPoint";
import useStudentAttendance from "../../../hooks/useAbsensi";
import useStudentNilai from "../../../hooks/useNilai";

function getGrade(nilai) {
  if (nilai >= 90) return "A";
  if (nilai >= 85) return "A-";
  if (nilai >= 80) return "B+";
  if (nilai >= 75) return "B";
  if (nilai >= 70) return "B-";
  if (nilai >= 65) return "C+";
  if (nilai >= 60) return "C";
  return "D";
}

export function StudentDashboard() {
  const { profile, loading: loadingProfile } = useStudentProfile();
  const {
    creditPoints,
    totalPoint,
    loading: loadingCredit,
  } = useStudentCreditPoint();
  const { attendanceList, loading: loadingAttendance } = useStudentAttendance();
  const { nilaiList, loading: loadingNilai } = useStudentNilai();

  const loading =
    loadingProfile || loadingCredit || loadingAttendance || loadingNilai;

  // Hitung kehadiran
  const { attendancePersen, totalHadir, totalHari } = useMemo(() => {
    const totalHari = attendanceList.length;
    const totalHadir = attendanceList.filter(
      (a) => a.status === "Hadir",
    ).length;
    const persen =
      totalHari > 0 ? Math.round((totalHadir / totalHari) * 100) : 0;
    return { attendancePersen: persen, totalHadir, totalHari };
  }, [attendanceList]);

  // Hitung rata-rata nilai akhir
  const rataRataNilai = useMemo(() => {
    if (nilaiList.length === 0) return 0;
    const total = nilaiList.reduce((sum, n) => sum + (n.nilaiAkhir ?? 0), 0);
    return (total / nilaiList.length).toFixed(1);
  }, [nilaiList]);

  // 3 pelanggaran terbaru
  const recentViolations = useMemo(
    () => creditPoints.slice(0, 3),
    [creditPoints],
  );

  // 5 nilai terbaru
  const recentNilai = useMemo(() => nilaiList.slice(0, 5), [nilaiList]);

  if (loading)
    return (
      <div className="min-h-screen bg-gray-50">
        <StudentSidebar activeMenu="Dashboard" />
        <div className="ml-64">
          <StudentTopNavbar title="Dashboard Siswa" />
          <main className="pt-16 p-6 flex items-center justify-center min-h-[60vh]">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
              <p className="text-gray-500">Memuat dashboard...</p>
            </div>
          </main>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <StudentSidebar activeMenu="Dashboard" />
      <div className="ml-64">
        <StudentTopNavbar title="Dashboard Siswa" />
        <main className="pt-16 p-6 pb-24">
          {/* Welcome */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">
              Selamat Datang, {profile?.nama ?? "-"}!
            </h1>
            <p className="text-gray-600">
              NIS: {profile?.nis ?? "-"} | Kelas: {profile?.kelas ?? "-"}
            </p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {/* Kredit Poin */}
            <Card className="p-6 shadow-sm hover:shadow-md transition-shadow">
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
              <h3 className="text-sm text-gray-600 mb-1">Total Kredit Poin</h3>
              <div className="flex items-baseline gap-2 mb-3">
                <p className="text-3xl font-bold text-gray-900">{totalPoint}</p>
                <p className="text-sm text-gray-500">/ 100</p>
              </div>
              <Progress value={(totalPoint / 100) * 100} className="h-2" />
            </Card>

            {/* Kehadiran */}
            <Card className="p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <ClipboardList className="w-6 h-6 text-blue-600" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="text-sm text-gray-600 mb-1">Kehadiran</h3>
              <div className="flex items-baseline gap-2 mb-1">
                <p className="text-3xl font-bold text-gray-900">
                  {attendancePersen}%
                </p>
              </div>
              <p className="text-xs text-gray-500">
                {totalHadir} dari {totalHari} hari
              </p>
            </Card>

            {/* Rata-rata Nilai */}
            <Card className="p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
                <Badge
                  className={
                    Number(rataRataNilai) >= 80
                      ? "bg-green-100 text-green-700"
                      : Number(rataRataNilai) >= 65
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                  }
                >
                  {Number(rataRataNilai) >= 80
                    ? "Baik"
                    : Number(rataRataNilai) >= 65
                      ? "Cukup"
                      : "Kurang"}
                </Badge>
              </div>
              <h3 className="text-sm text-gray-600 mb-1">Rata-rata Nilai</h3>
              <div className="flex items-baseline gap-2 mb-1">
                <p className="text-3xl font-bold text-gray-900">
                  {rataRataNilai}
                </p>
              </div>
              <p className="text-xs text-gray-500">
                {nilaiList.length} mata pelajaran
              </p>
            </Card>

            {/* Status Akademik */}
            <Card className="p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-purple-600" />
                </div>
              </div>
              <h3 className="text-sm text-gray-600 mb-1">Status Akademik</h3>
              <p className="text-lg font-bold text-gray-900 mb-1">Aktif</p>
              <p className="text-xs text-gray-500">
                Kelas {profile?.kelas ?? "-"}
              </p>
            </Card>
          </div>

          {/* Recent Data */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pelanggaran Terbaru */}
            <Card className="p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">
                  Pelanggaran Terbaru
                </h3>
                <Link
                  to="/kredit-poin"
                  className="text-sm text-blue-600 hover:underline"
                >
                  Lihat Semua
                </Link>
              </div>

              {recentViolations.length === 0 ? (
                <div className="text-center py-8 text-gray-400">
                  <CheckCircle className="w-10 h-10 mx-auto mb-2" />
                  <p className="text-sm">Tidak ada pelanggaran</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentViolations.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <AlertTriangle className="w-5 h-5 text-orange-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 mb-1">
                          {item.pelanggaran}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <Clock className="w-3 h-3" />
                          <span>
                            {item.tanggal
                              ? new Date(item.tanggal).toLocaleDateString(
                                  "id-ID",
                                  {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric",
                                  },
                                )
                              : "-"}
                          </span>
                        </div>
                      </div>
                      <Badge variant="destructive" className="flex-shrink-0">
                        +{item.poin}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* Nilai Terbaru */}
            <Card className="p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Nilai Terbaru</h3>
                <Link
                  to="/nilai"
                  className="text-sm text-blue-600 hover:underline"
                >
                  Lihat Semua
                </Link>
              </div>

              {recentNilai.length === 0 ? (
                <div className="text-center py-8 text-gray-400">
                  <FileText className="w-10 h-10 mx-auto mb-2" />
                  <p className="text-sm">Belum ada data nilai</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentNilai.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {item.mapel}
                          </p>
                          <p className="text-xs text-gray-500">
                            Semester {item.semester} • {item.tahunAjaran}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900">
                          {item.nilaiAkhir ?? "-"}
                        </p>
                        <Badge className="bg-blue-100 text-blue-700 mt-1">
                          {getGrade(item.nilaiAkhir ?? 0)}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
