import { X, Eye } from 'lucide-react';

export function ViewViolationModal({ isOpen, onClose, violation }) {
  if (!isOpen || !violation) return null;

  const categoryLabel = {
    Minor: 'Ringan',
    Moderate: 'Sedang',
    Major: 'Berat',
  };

  const categoryColor = {
    Minor: 'bg-blue-100 text-blue-700',
    Moderate: 'bg-orange-100 text-orange-700',
    Major: 'bg-red-100 text-red-700',
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Eye className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">
              Detail Pelanggaran
            </h2>
          </div>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="space-y-5">

            {/* Student Info */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-sm font-medium text-gray-600 mb-3">
                Informasi Siswa
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Nama Siswa</p>
                  <p className="font-semibold text-gray-900">
                    {violation.studentName}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-1">Kelas</p>
                  <p className="font-semibold text-gray-900">
                    {violation.class}
                  </p>
                </div>
              </div>

              {violation.currentTotalPoints !== undefined && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-500 mb-1">
                    Total Akumulasi Poin
                  </p>

                  <p
                    className={`text-2xl font-bold ${
                      violation.currentTotalPoints >= 100
                        ? 'text-red-600'
                        : violation.currentTotalPoints >= 80
                        ? 'text-orange-600'
                        : 'text-gray-900'
                    }`}
                  >
                    {violation.currentTotalPoints} / 100 Poin
                  </p>
                </div>
              )}
            </div>

            {/* Violation Details */}
            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-3">
                Detail Pelanggaran
              </h3>

              <div className="space-y-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">
                    Jenis Pelanggaran
                  </p>
                  <p className="font-semibold text-gray-900">
                    {violation.violationType}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-2">Kategori</p>

                    <span
                      className={`inline-block px-3 py-1.5 rounded-lg font-medium text-sm ${
                        categoryColor[violation.violationCategory]
                      }`}
                    >
                      {categoryLabel[violation.violationCategory]}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500 mb-2">
                      Poin Pelanggaran
                    </p>

                    <span className="inline-block px-4 py-1.5 bg-gray-900 text-white rounded-lg font-bold text-lg">
                      {violation.points} Poin
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">
                      Dilaporkan Oleh
                    </p>

                    <p className="font-medium text-gray-900">
                      {violation.reportedBy}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500 mb-1">
                      Tanggal Kejadian
                    </p>

                    <p className="font-medium text-gray-900">
                      {new Date(violation.date).toLocaleDateString('id-ID', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-2">Status</p>

                  <span
                    className={`inline-block px-3 py-1.5 rounded-lg font-medium text-sm ${
                      violation.status === 'Handled'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {violation.status === 'Handled'
                      ? 'Tertangani'
                      : 'Menunggu Penanganan'}
                  </span>
                </div>

                {violation.notes && (
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Catatan</p>

                    <p className="text-gray-700 text-sm leading-relaxed">
                      {violation.notes}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50 rounded-b-xl">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            Tutup
          </button>

          <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Edit Pelanggaran
          </button>
        </div>
      </div>
    </div>
  );
}

export default ViewViolationModal;