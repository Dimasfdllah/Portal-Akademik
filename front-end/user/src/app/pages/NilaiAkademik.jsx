import React from 'react';
import { StudentSidebar } from '../components/StudentSidebar';
import { StudentTopNavbar } from '../components/StudentTopNavbar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';

const subjects = [
  { name: 'Matematika', score: 85, grade: 'B', type: 'UTS Semester Genap' },
  { name: 'Bahasa Indonesia', score: 92, grade: 'A', type: 'UTS Semester Genap' },
  { name: 'Bahasa Inggris', score: 88, grade: 'B+', type: 'UTS Semester Genap' },
  { name: 'Fisika', score: 78, grade: 'B-', type: 'UTS Semester Genap' },
  { name: 'Kimia', score: 83, grade: 'B', type: 'UTS Semester Genap' },
  { name: 'Biologi', score: 90, grade: 'A-', type: 'UTS Semester Genap' },
  { name: 'Sejarah', score: 76, grade: 'C+', type: 'UTS Semester Genap' },
  { name: 'Ekonomi', score: 87, grade: 'B', type: 'UTS Semester Genap' },
  { name: 'PKN', score: 89, grade: 'A-', type: 'UTS Semester Genap' },
  { name: 'Sosiologi', score: 84, grade: 'B', type: 'UTS Semester Genap' },
];

export default function NilaiAkademik() {
  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <StudentSidebar activeMenu="Nilai Akademik" />

      <div className="ml-64">
        <StudentTopNavbar title="Nilai Akademik" />

        <main className="pt-20 px-8 pb-8">
          <div className="max-w-7xl mx-auto">
            
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-bold text-black">
                Nilai Akademik
              </h1>

              <div className="flex gap-4">
                <Select defaultValue="all">
                  <SelectTrigger className="w-40 bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Pilih Kelas</SelectItem>
                    <SelectItem value="x">X</SelectItem>
                    <SelectItem value="xi">XI</SelectItem>
                    <SelectItem value="xii">XII</SelectItem>
                  </SelectContent>
                </Select>

                <Select defaultValue="all">
                  <SelectTrigger className="w-52 bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Jenis Ujian</SelectItem>
                    <SelectItem value="uts">UTS</SelectItem>
                    <SelectItem value="uas">UAS</SelectItem>
                    <SelectItem value="uts">Harian</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Container Abu-Abu */}
            <div className="bg-[#D9D9D9] rounded-[24px] p-7">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-8">

                {subjects.map((subject, index) => (
                  <div
                    key={index}
                    className="
                      bg-white
                      border
                      border-gray-300
                      rounded-[16px]
                      px-4
                      py-3
                      flex
                      items-center
                      justify-between
                      shadow-sm
                    "
                  >
                    {/* Left Section */}
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-[#CFCFCF] rounded-xl flex items-center justify-center">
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
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 12h6M9 16h6"
                          />
                        </svg>
                      </div>

                      <div>
                        <h3 className="font-bold text-[20px] text-black leading-none mb-2">
                          {subject.name}
                        </h3>

                        <p className="text-sm text-gray-700">
                          {subject.type}
                        </p>
                      </div>
                    </div>

                    {/* Right Section */}
                    <div className="text-right">
                      <div className="text-[25px] font-bold text-black leading-none">
                        {subject.score}
                      </div>

                      <span
                        className="
                          inline-flex
                          items-center
                          justify-center
                          mt-2
                          px-3
                          py-1
                          text-sm
                          rounded-md
                          bg-[#CFCFCF]
                          text-black
                        "
                      >
                        {subject.grade}
                      </span>
                    </div>
                  </div>
                ))}

              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}