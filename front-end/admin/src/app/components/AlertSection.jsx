import { AlertTriangle, X } from 'lucide-react';

const criticalStudents = [
  { id: 1, name: 'Andi Firmansyah', class: 'XII-B', totalPoints: 98, maxPoints: 100 },
  { id: 2, name: 'Rina Kusuma', class: 'XI-A', totalPoints: 105, maxPoints: 100 },
  { id: 3, name: 'Dimas Prasetyo', class: 'X-B', totalPoints: 112, maxPoints: 100 },
];

export function AlertSection() {
  return (
    <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-6">
      <div className="flex items-start gap-3">
        <div className="bg-red-100 p-2 rounded-lg">
          <AlertTriangle className="w-5 h-5 text-red-600" />
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-semibold text-red-900 mb-2">
            Peringatan: Siswa Melebihi Batas Poin Maksimal
          </h3>

          <p className="text-sm text-red-700 mb-4">
            Terdapat {criticalStudents.length} siswa yang telah mencapai atau
            melebihi batas poin pelanggaran maksimal (100 poin). Tindakan
            segera diperlukan.
          </p>

          <div className="space-y-3">
            {criticalStudents.map((student) => (
              <div
                key={student.id}
                className="bg-white rounded-lg p-4 flex items-center justify-between border border-red-200"
              >
                <div className="flex items-center gap-4">
                  <div>
                    <p className="font-semibold text-gray-900">
                      {student.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      Kelas {student.class}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Total Poin</p>

                    <p
                      className={`text-xl font-bold ${
                        student.totalPoints >= student.maxPoints
                          ? 'text-red-600'
                          : 'text-orange-600'
                      }`}
                    >
                      {student.totalPoints} / {student.maxPoints}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
                      Lihat Detail
                    </button>

                    <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}