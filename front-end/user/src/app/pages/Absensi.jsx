import React, { useMemo, useState } from "react";
import { StudentSidebar } from "../components/StudentSidebar";
import { StudentTopNavbar } from "../components/StudentTopNavbar";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import useStudentAttendance from "../../hooks/useAbsensi";

const DAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];

const STATUS_STYLE = {
  Hadir: {
    cell: "bg-green-100 text-green-700 font-medium",
    dot: "bg-green-500",
  },
  Alpha: { cell: "bg-red-100 text-red-700", dot: "bg-red-500" },
  Sakit: { cell: "bg-yellow-100 text-yellow-700", dot: "bg-yellow-500" },
  Izin: { cell: "bg-blue-100 text-blue-700", dot: "bg-blue-500" },
};

// Buat grid kalender untuk 1 bulan
function buildCalendarDays(year, month) {
  const firstDay = new Date(year, month - 1, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(year, month, 0).getDate();
  // prefix kosong
  const cells = Array(firstDay).fill(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  // suffix biar total kelipatan 7
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

function MonthCalendar({ year, month, monthLabel, attendanceMap }) {
  const cells = useMemo(() => buildCalendarDays(year, month), [year, month]);

  return (
    <Card className="p-6">
      <h3 className="font-semibold text-gray-900 mb-4">{monthLabel}</h3>
      <div className="grid grid-cols-7 gap-1">
        {DAY_LABELS.map((d, i) => (
          <div
            key={i}
            className="text-center text-xs text-gray-400 font-medium py-1"
          >
            {d}
          </div>
        ))}
        {cells.map((day, i) => {
          if (!day) return <div key={i} />;
          // key: "YYYY-MM-DD"
          const dateKey = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const status = attendanceMap[dateKey];
          const style = STATUS_STYLE[status];
          return (
            <div
              key={i}
              title={status || ""}
              className={`aspect-square flex items-center justify-center text-xs rounded border border-gray-100 transition-colors
                ${style ? style.cell : "text-gray-700 hover:bg-gray-50"}`}
            >
              {day}
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export default function Absensi() {
  const { attendanceList, loading, error } = useStudentAttendance();

  // Ambil tahun & bulan unik dari data, untuk render kalender dinamis
  const { months, attendanceMap, rekap, totalHadir, totalHari } =
    useMemo(() => {
      // Map: "YYYY-MM-DD" → status
      const map = {};
      const monthSet = new Set();
      const rekap = { Hadir: 0, Alpha: 0, Sakit: 0, Izin: 0 };

      attendanceList.forEach((item) => {
        const date = new Date(item.tanggal);
        const yyyy = date.getFullYear();
        const mm = date.getMonth() + 1;
        const dd = date.getDate();
        const key = `${yyyy}-${String(mm).padStart(2, "0")}-${String(dd).padStart(2, "0")}`;
        map[key] = item.status;
        monthSet.add(`${yyyy}-${String(mm).padStart(2, "0")}`);
        if (rekap[item.status] !== undefined) rekap[item.status]++;
      });

      // Sort bulan ascending
      const months = Array.from(monthSet)
        .sort()
        .map((ym) => {
          const [y, m] = ym.split("-").map(Number);
          return { year: y, month: m };
        });

      const totalHadir = rekap.Hadir;
      const totalHari = attendanceList.length;

      return { months, attendanceMap: map, rekap, totalHadir, totalHari };
    }, [attendanceList]);

  const rekapList = [
    { label: "Hadir", color: "bg-green-500", count: rekap.Hadir },
    { label: "Alpha", color: "bg-red-500", count: rekap.Alpha },
    { label: "Sakit", color: "bg-yellow-500", count: rekap.Sakit },
    { label: "Izin", color: "bg-blue-500", count: rekap.Izin },
  ];

  const persen = totalHari > 0 ? Math.round((totalHadir / totalHari) * 100) : 0;

  // Nama bulan Indonesia
  const MONTH_NAMES = [
    "",
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  if (loading)
    return (
      <div className="min-h-screen bg-gray-50">
        <StudentSidebar activeMenu="Absensi Saya" />
        <div className="ml-64">
          <StudentTopNavbar title="Absensi Saya" />
          <main className="pt-16 p-6 flex items-center justify-center min-h-[60vh]">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
              <p className="text-gray-500">Memuat data absensi...</p>
            </div>
          </main>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen bg-gray-50">
        <StudentSidebar activeMenu="Absensi Saya" />
        <div className="ml-64">
          <StudentTopNavbar title="Absensi Saya" />
          <main className="pt-16 p-6 flex items-center justify-center min-h-[60vh]">
            <div className="text-center text-red-600">
              <p className="text-lg font-medium">Gagal memuat data</p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          </main>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <StudentSidebar activeMenu="Absensi Saya" />
      <div className="ml-64">
        <StudentTopNavbar title="Absensi Saya" />
        <main className="pt-16 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900">Absensi Saya</h1>
              <p className="text-gray-600 mt-1">Rekap kehadiran semester ini</p>
            </div>

            {attendanceList.length === 0 ? (
              <Card className="p-12 text-center text-gray-500">
                <p className="text-lg font-medium">Belum ada data absensi</p>
              </Card>
            ) : (
              <div className="flex gap-6">
                {/* Kalender per bulan */}
                <div className="flex-1">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {months.map(({ year, month }) => (
                      <MonthCalendar
                        key={`${year}-${month}`}
                        year={year}
                        month={month}
                        monthLabel={`${MONTH_NAMES[month]} ${year}`}
                        attendanceMap={attendanceMap}
                      />
                    ))}
                  </div>
                </div>

                {/* Rekap Sidebar */}
                <div className="w-80 flex-shrink-0">
                  <Card className="p-6 sticky top-6">
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Rekap Absensi
                    </h3>
                    <p className="text-sm text-gray-500 mb-6">
                      {months.length > 0
                        ? `${MONTH_NAMES[months[0].month]} – ${MONTH_NAMES[months[months.length - 1].month]} ${months[months.length - 1].year}`
                        : "-"}
                    </p>

                    <div className="space-y-4">
                      {rekapList.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded ${item.color}`} />
                            <span className="text-gray-700 font-medium">
                              {item.label}
                            </span>
                          </div>
                          <Badge variant="outline" className="font-mono">
                            {item.count} Hari
                          </Badge>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 pt-6 border-t">
                      <div className="flex justify-between items-baseline">
                        <span className="text-gray-600">Total Kehadiran</span>
                        <span className="text-3xl font-bold text-green-600">
                          {totalHadir}/{totalHari}
                        </span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full mt-3 overflow-hidden">
                        <div
                          className="h-full bg-green-500 rounded-full transition-all"
                          style={{ width: `${persen}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        {persen}% Kehadiran
                      </p>
                    </div>
                  </Card>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
