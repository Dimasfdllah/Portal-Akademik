import React from 'react';
import { StudentSidebar } from '../components/StudentSidebar';
import { StudentTopNavbar } from '../components/StudentTopNavbar';
import { Card } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';

const months = [1, 2, 3, 4, 5, 6];

const rekapData = [
  { label: 'Hadir', color: 'bg-green-500', count: 18 },
  { label: 'Absen', color: 'bg-red-500', count: 3 },
  { label: 'Sakit', color: 'bg-yellow-500', count: 2 },
  { label: 'Izin', color: 'bg-blue-500', count: 1 },
];

export default function Absensi() {
  return (
    <div className="min-h-screen bg-gray-50">
      <StudentSidebar activeMenu="Absensi Saya" />
      
      <div className="ml-64">
        <StudentTopNavbar title="Absensi Saya" />

        <main className="pt-16 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Absensi Saya</h1>
                <p className="text-gray-600 mt-1">Rekap kehadiran semester ini</p>
              </div>

              <div className="flex items-center gap-4">
            <Select defaultValue="all">
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Pilih Kelas" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Pilih Kelas</SelectItem>
                <SelectItem value="x-a">X IPA 1</SelectItem>
                <SelectItem value="x-b">X IPA 2</SelectItem>
                <SelectItem value="xi-a">XI IPA 1</SelectItem>
                <SelectItem value="xii-a">XII IPA 1</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="all">   
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Pilih Semester" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Pilih Semester</SelectItem>
                <SelectItem value="1">Semester 1</SelectItem>
                <SelectItem value="2">Semester 2</SelectItem>
              </SelectContent>
            </Select>
          </div>
            </div>

            <div className="flex gap-6">
              {/* Calendar Grid */}
              <div className="flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {months.map((month) => (
                    <Card key={month} className="p-6">
                      <h3 className="font-semibold text-gray-900 mb-4">
                        Bulan Ke - {month}
                      </h3>
                      <div className="grid grid-cols-7 gap-1.5">
                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                          <div key={i} className="text-center text-xs text-gray-400 font-medium py-1">
                            {day}
                          </div>
                        ))}
                        
                        {Array.from({ length: 35 }).map((_, i) => (
                          <div
                            key={i}
                            className={`aspect-square flex items-center justify-center text-xs rounded border border-gray-100 hover:bg-gray-50 transition-colors
                              ${i % 7 === 0 || i % 7 === 6 ? 'text-gray-400' : 'text-gray-700'}
                              ${[5, 12, 19, 26].includes(i) ? 'bg-green-100 text-green-700 font-medium' : ''}
                              ${[8, 15, 22].includes(i) ? 'bg-red-100 text-red-700' : ''}
                            `}
                          >
                            {i + 1 > 31 ? '' : i + 1}
                          </div>
                        ))}
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Rekap Sidebar */}
              <div className="w-80 flex-shrink-0">
                <Card className="p-6 sticky top-6">
                  <h3 className="font-semibold text-gray-900 mb-1">Rekap Absensi</h3>
                  <p className="text-sm text-gray-500 mb-6">Semester 1 • Tahun Ajaran 2025/2026</p>

                  <div className="space-y-4">
                    {rekapData.map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-4 h-4 rounded ${item.color}`} />
                          <span className="text-gray-700 font-medium">{item.label}</span>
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
                      <span className="text-3xl font-bold text-green-600">18/24</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full mt-3 overflow-hidden">
                      <div className="h-full w-[75%] bg-green-500 rounded-full" />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">75% Kehadiran</p>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}