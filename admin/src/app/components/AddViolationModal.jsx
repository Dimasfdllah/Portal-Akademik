import React, { useState, useEffect } from 'react';
import { useViolation } from '../../context/ViolationContext';
 
const AddViolationModal = ({ isOpen, onClose, onSave, student }) => {
  const { violationTypes } = useViolation();
 
  const [formData, setFormData] = useState({
    studentName: student?.name || '',
    class: student?.class || '',
    violationTypeId: '',
    points: 0,
    reportedBy: '',
    date: new Date().toISOString().split('T')[0],
    notes: '',
  });
 
  // Update poin otomatis saat jenis pelanggaran dipilih
  useEffect(() => {
    if (formData.violationTypeId) {
      const selected = violationTypes.find(v => v.id === formData.violationTypeId);
      if (selected) {
        setFormData(prev => ({ ...prev, points: selected.points }));
      }
    }
  }, [formData.violationTypeId, violationTypes]);
 
  if (!isOpen) return null;
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
 
    if (!formData.violationTypeId) {
      alert('Pilih jenis pelanggaran terlebih dahulu!');
      return;
    }
 
    const selectedType = violationTypes.find(v => v.id === formData.violationTypeId);
 
    const newViolation = {
      id: Date.now().toString(),
      studentId: student?.id || null,
      studentName: formData.studentName,
      class: formData.class,
      violationTypeId: formData.violationTypeId,
      violationName: selectedType.name,
      category: selectedType.category,
      points: selectedType.points,
      reportedBy: formData.reportedBy,
      date: formData.date,
      notes: formData.notes.trim(),
      createdAt: new Date().toISOString(),
    };
 
    
    onSave(newViolation);
    onClose();
 
    // Reset form
    setFormData({
      studentName: student?.name || '',
      class: student?.class || '',
      violationTypeId: '',
      points: 0,
      reportedBy: '',
      date: new Date().toISOString().split('T')[0],
      notes: '',
    });
  };
 
return (
  <div
    className="
      fixed inset-0 z-50
      flex items-center justify-center
      p-6
      bg-black/40
      backdrop-blur-md
    "
  >
    <div
      className="
        bg-white
        rounded-2xl
        w-full
        max-w-2xl
        shadow-2xl
        max-h-[90vh]
        flex flex-col
      "
    >
      {/* Header */}
      <div className="px-6 py-4 border-b shrink-0">
        <h2 className="text-xl font-semibold text-gray-800">
          Tambah Pelanggaran Terbaru
        </h2>
      </div>

      {/* Body */}
      <div className="overflow-y-auto flex-1">
        <form onSubmit={handleSubmit} className="p-6 space-y-5">

          {/* Nama Lengkap */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nama Lengkap
            </label>
            <input
              type="text"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm"
              placeholder="Nama siswa"
              required
            />
          </div>

          {/* Kelas */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Kelas
            </label>

            <select
              name="class"
              value={formData.class}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm"
              required
            >
              <option value="">-- Pilih Kelas --</option>
              <option value="X-A">X-A</option>
              <option value="X-B">X-B</option>
              <option value="XI-A">XI-A</option>
              <option value="XI-B">XI-B</option>
              <option value="XI-IPA-1">XI-IPA-1</option>
              <option value="XII-A">XII-A</option>
              <option value="XII-B">XII-B</option>
              <option value="XII-IPS-1">XII-IPS-1</option>
            </select>
          </div>

          {/* Jenis Pelanggaran */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Jenis Pelanggaran
            </label>

            <select
              name="violationTypeId"
              value={formData.violationTypeId}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm"
              required
            >
              <option value="">-- Pilih Jenis Pelanggaran --</option>
              {violationTypes.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>

          {/* Poin */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Poin Pelanggaran
            </label>

            <input
              type="text"
              value={formData.points ? `+${formData.points}` : ''}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm bg-gray-100"
              disabled
            />
          </div>

          {/* Dilaporkan Oleh */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Dilaporkan Oleh
            </label>

            <input
              type="text"
              name="reportedBy"
              value={formData.reportedBy}
              onChange={handleChange}
              placeholder="Masukkan nama pelapor"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm"
              required
            />
          </div>

          {/* Tanggal */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tanggal Pelanggaran
            </label>

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm"
            />
          </div>

          {/* Catatan */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Catatan Tambahan
            </label>

            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={4}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm resize-none"
              placeholder="Deskripsi detail pelanggaran..."
            />
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Batal
            </button>

            <button
              type="submit"

              className="px-5 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              Simpan Pelanggaran
            </button>
          </div>

        </form>
      </div>
    </div>
  </div>
);
 
};

export default AddViolationModal;