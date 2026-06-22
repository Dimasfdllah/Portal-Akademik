import React, { useState, useMemo } from 'react';
import { Sidebar } from '../components/Sidebar';
import { TopNavbar } from '../components/TopNavbar';
import { Search, Plus, Eye, Pencil, Trash2 } from 'lucide-react';
import { useSubject } from '../../context/SubjectContext';

export function DataMapel() {
  const { subjects, addSubject, updateSubject, deleteSubject } = useSubject();

  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('add');
  const [currentSubject, setCurrentSubject] = useState(null);

  const [formData, setFormData] = useState({
    kode: '',
    nama: '',
    guruPengampu: ''
  });

  const filteredSubjects = useMemo(() => {
    return subjects.filter(subject =>
      subject.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      subject.guruPengampu.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (subject.kode && subject.kode.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [subjects, searchTerm]);

  const openAddModal = () => {
    setModalType('add');
    setFormData({ kode: '', nama: '', guruPengampu: '' });
    setCurrentSubject(null);
    setShowModal(true);
  };

  const openEditModal = (subject) => {
    setModalType('edit');
    setCurrentSubject(subject);
    setFormData({
      kode: subject.kode || '',
      nama: subject.nama,
      guruPengampu: subject.guruPengampu || ''
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nama.trim()) {
      alert('Nama mata pelajaran wajib diisi!');
      return;
    }

    if (modalType === 'add') {
      addSubject(formData);
      alert('✅ Mata Pelajaran berhasil ditambahkan!');
    } else if (currentSubject) {
      updateSubject(currentSubject.id, formData);
      alert('✅ Data berhasil diperbarui!');
    }
    closeModal();
  };

  const handleDelete = (id, nama) => {
    if (window.confirm(`Yakin ingin menghapus mata pelajaran "${nama}"?`)) {
      deleteSubject(id);
    }
  };

  const handleView = (subject) => {
    alert(`📋 Detail Mata Pelajaran\n\nKode: ${subject.kode || '-'}\nNama: ${subject.nama}\nGuru Pengampu: ${subject.guruPengampu || '-'}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar activeMenu="Mata Pelajaran" />
      <div className="ml-64">
        <TopNavbar title="Mata Pelajaran" />

        <main className="pt-16 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Mata Pelajaran</h1>
                  <p className="text-gray-600 mt-1">Kelola Mata Pelajaran SMA Budi Murni 1 Medan</p>
                </div>
                <button
                  onClick={openAddModal}
                  className="flex items-center gap-2 bg-gray-700 hover:bg-gray-800 transition-colors text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  Tambah
                </button>
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Cari Nama Guru Atau Mata Pelajaran..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b">
                      <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">No</th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Kode</th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Mata Pelajaran</th>
                      <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Guru Pengampu</th>
                      <th className="text-center px-6 py-4 text-sm font-semibold text-gray-600 w-32">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm">
                    {filteredSubjects.length > 0 ? (
                      filteredSubjects.map((subject, index) => (
                        <tr key={subject.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 text-gray-600">{index + 1}</td>
                          <td className="px-6 py-4 font-mono text-gray-700">{subject.kode || '-'}</td>
                          <td className="px-6 py-4 font-medium text-gray-900">{subject.nama}</td>
                          <td className="px-6 py-4 text-gray-600">{subject.guruPengampu || '-'}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-1">
                              <button onClick={() => handleView(subject)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg" title="Lihat">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button onClick={() => openEditModal(subject)} className="p-2 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg" title="Edit">
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button onClick={() => handleDelete(subject.id, subject.nama)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg" title="Hapus">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                          Belum ada data mata pelajaran.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Modal Tambah/Edit */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="px-6 pt-6 pb-4 border-b">
              <h2 className="text-xl font-bold">{modalType === 'add' ? 'Tambah Mata Pelajaran' : 'Edit Mata Pelajaran'}</h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Kode</label>
                <input type="text" name="kode" value={formData.kode} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" placeholder="MP001" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Mata Pelajaran <span className="text-red-500">*</span></label>
                <input type="text" name="nama" value={formData.nama} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Guru Pengampu</label>
                <input type="text" name="guruPengampu" value={formData.guruPengampu} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={closeModal} className="px-6 py-2.5 border rounded-lg hover:bg-gray-50">Batal</button>
                <button type="submit" className="px-6 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}