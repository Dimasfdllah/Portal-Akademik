import React, { useMemo, useState } from "react";
import { StudentSidebar } from "../components/StudentSidebar";
import { StudentTopNavbar } from "../components/StudentTopNavbar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import useStudentNilai from "../../hooks/useNilai";

// Hitung grade dari nilai akhir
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

const FileIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth="2"
    stroke="currentColor"
    className="w-8 h-8 text-black"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 3h7l5 5v13a1 1 0 01-1 1H7a2 2 0 01-2-2V5a2 2 0 012-2z"
    />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6M9 16h6" />
  </svg>
);

export default function NilaiAkademik() {
  const { nilaiList, loading, error } = useStudentNilai();
  const [filterSemester, setFilterSemester] = useState("all");
  const [filterTahun, setFilterTahun] = useState("all");

  // Ambil opsi semester & tahun ajaran unik dari data
  const { semesterOptions, tahunOptions } = useMemo(() => {
    const semesters = [
      ...new Set(nilaiList.map((n) => n.semester).filter(Boolean)),
    ].sort();
    const tahuns = [
      ...new Set(nilaiList.map((n) => n.tahunAjaran).filter(Boolean)),
    ].sort();
    return { semesterOptions: semesters, tahunOptions: tahuns };
  }, [nilaiList]);

  // Filter data
  const filteredNilai = useMemo(() => {
    return nilaiList.filter((n) => {
      const matchSemester =
        filterSemester === "all" || String(n.semester) === filterSemester;
      const matchTahun = filterTahun === "all" || n.tahunAjaran === filterTahun;
      return matchSemester && matchTahun;
    });
  }, [nilaiList, filterSemester, filterTahun]);

  if (loading)
    return (
      <div className="min-h-screen bg-[#F5F5F5]">
        <StudentSidebar activeMenu="Nilai Akademik" />
        <div className="ml-64">
          <StudentTopNavbar title="Nilai Akademik" />
          <main className="pt-20 px-8 pb-8 flex items-center justify-center min-h-[60vh]">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
              <p className="text-gray-500">Memuat data nilai...</p>
            </div>
          </main>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen bg-[#F5F5F5]">
        <StudentSidebar activeMenu="Nilai Akademik" />
        <div className="ml-64">
          <StudentTopNavbar title="Nilai Akademik" />
          <main className="pt-20 px-8 pb-8 flex items-center justify-center min-h-[60vh]">
            <div className="text-center text-red-600">
              <p className="text-lg font-medium">Gagal memuat data</p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          </main>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <StudentSidebar activeMenu="Nilai Akademik" />
      <div className="ml-64">
        <StudentTopNavbar title="Nilai Akademik" />
        <main className="pt-20 px-8 pb-8">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-bold text-black">Nilai Akademik</h1>
              <div className="flex gap-4">
                {/* Filter Semester */}
                <Select
                  value={filterSemester}
                  onValueChange={setFilterSemester}
                >
                  <SelectTrigger className="w-44 bg-white">
                    <SelectValue placeholder="Pilih Semester" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Semester</SelectItem>
                    {semesterOptions.map((s) => (
                      <SelectItem key={s} value={String(s)}>
                        Semester {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Filter Tahun Ajaran */}
                <Select value={filterTahun} onValueChange={setFilterTahun}>
                  <SelectTrigger className="w-52 bg-white">
                    <SelectValue placeholder="Tahun Ajaran" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Tahun</SelectItem>
                    {tahunOptions.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Empty state */}
            {filteredNilai.length === 0 ? (
              <div className="bg-[#D9D9D9] rounded-[24px] p-12 text-center text-gray-600">
                <p className="text-lg font-medium">Belum ada data nilai</p>
              </div>
            ) : (
              <div className="bg-[#D9D9D9] rounded-[24px] p-7">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-8">
                  {filteredNilai.map((item) => {
                    const grade = getGrade(item.nilaiAkhir ?? 0);
                    return (
                      <div
                        key={item.id}
                        className="bg-white border border-gray-300 rounded-[16px] px-4 py-3 flex items-center justify-between shadow-sm"
                      >
                        {/* Kiri */}
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-[#CFCFCF] rounded-xl flex items-center justify-center">
                            <FileIcon />
                          </div>
                          <div>
                            <h3 className="font-bold text-[20px] text-black leading-none mb-2">
                              {item.mapel}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              {/* Detail nilai */}
                              {item.tugas != null && (
                                <span>
                                  Tugas:{" "}
                                  <span className="font-medium text-black">
                                    {item.tugas}
                                  </span>
                                </span>
                              )}
                              {item.uts != null && (
                                <span>
                                  • UTS:{" "}
                                  <span className="font-medium text-black">
                                    {item.uts}
                                  </span>
                                </span>
                              )}
                              {item.uas != null && (
                                <span>
                                  • UAS:{" "}
                                  <span className="font-medium text-black">
                                    {item.uas}
                                  </span>
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-gray-400 mt-1">
                              Semester {item.semester} • {item.tahunAjaran}
                            </p>
                          </div>
                        </div>

                        {/* Kanan */}
                        <div className="text-right flex-shrink-0">
                          <div className="text-[25px] font-bold text-black leading-none">
                            {item.nilaiAkhir ?? "-"}
                          </div>
                          <span className="inline-flex items-center justify-center mt-2 px-3 py-1 text-sm rounded-md bg-[#CFCFCF] text-black">
                            {grade}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
