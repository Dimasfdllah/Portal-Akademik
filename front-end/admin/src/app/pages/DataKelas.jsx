import React, { useState, useMemo } from 'react';
import { Sidebar } from '../components/Sidebar';
import { TopNavbar } from '../components/TopNavbar';
import { Search, Plus, Eye, Pencil, Trash2, Users } from 'lucide-react';
import { useKelas } from '../../context/KelasContext';
 
export function DataKelas() {
  const { kelasList, addKelas, updateKelas, deleteKelas } = useKelas();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterKelas, setFilterKelas] = useState('Semua Kelas');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('add');
  const [currentClass, setCurrentClass] = useState(null);

  const [formData, setFormData] = useState({
    namaKelas: '',
    jumlahSiswa: '',
    waliKelas: ''
  });
 
  // Filter & Search
const filteredClasses = useMemo(() => {
    return kelasList
      .filter(kelas => {
        const matchesSearch = kelas.namaKelas.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterKelas === 'Semua Kelas' || kelas.namaKelas === filterKelas;
        return matchesSearch && matchesFilter;
      })
      .sort((a, b) => a.namaKelas.localeCompare(b.namaKelas));
  }, [kelasList, searchTerm, filterKelas]);
 
  const openAddModal = () => {
    setModalType('add');
    setFormData({ namaKelas: '', jumlahSiswa: '', waliKelas: '' });
    setCurrentClass(null);
    setShowModal(true);
  };
 
  const openEditModal = (kelas) => {
    setModalType('edit');
    setCurrentClass(kelas);
    setFormData({
      namaKelas: kelas.namaKelas,
      jumlahSiswa: kelas.jumlahSiswa,
      waliKelas: kelas.waliKelas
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
 
    if (modalType === 'add') {
      const newClass = {
        namaKelas: formData.namaKelas,
        jumlahSiswa: parseInt(formData.jumlahSiswa) || 0,
        waliKelas: formData.waliKelas
      };
      addKelas(newClass);
      alert('✅ Kelas berhasil ditambahkan!');
    } else {
      const updatedData = {
        namaKelas: formData.namaKelas,
        jumlahSiswa: parseInt(formData.jumlahSiswa) || 0,
        waliKelas: formData.waliKelas
      };
      updateKelas(currentClass.id, updatedData);
      alert('✅ Data kelas berhasil diperbarui!');
    }
    closeModal();
  };
 
  const handleDelete = (id, nama) => {
    if (window.confirm(`Yakin ingin menghapus kelas "${nama}"?`)) {
      deleteKelas(id);
    }
  };
 
  const handleView = (kelas) => {
    alert(`📋 Detail Kelas
 
Nama Kelas   : ${kelas.namaKelas}
Jumlah Siswa : ${kelas.jumlahSiswa}
Wali Kelas   : ${kelas.waliKelas}`);
  };
 
  return (
<div className="min-h-screen bg-gray-50">
<Sidebar activeMenu="Data Kelas" />
<div className="ml-64">
<TopNavbar title="Data Kelas" />
<main className="pt-16 p-6">
<div className="max-w-7xl mx-auto">
            {/* Header Card */}
<div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
<div className="flex items-center justify-between mb-6">
<div>
<h1 className="text-2xl font-bold text-gray-900">Data Kelas</h1>
<p className="text-gray-600 mt-1">Kelola data kelas SMA Budi Murni 1 Medan</p>
</div>
<button
                  onClick={openAddModal}
                  className="flex items-center gap-2 bg-gray-800 hover:bg-gray-900 transition-colors text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm"
>
<Plus className="w-4 h-4" />
                  Tambah Kelas
</button>
</div>
 
              {/* Search & Filter */}
<div className="flex flex-col md:flex-row gap-4">
<div className="relative flex-1">
<Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
<input
                    type="text"
                    placeholder="Cari kelas"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
</div>
<select
                  value={filterKelas}
                  onChange={(e) => setFilterKelas(e.target.value)}
                  className="border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white w-full md:w-48"
>
<option value="Semua Kelas">Semua Kelas</option>
                {kelasList.map(k => (
<option key={k.id} value={k.namaKelas}>{k.namaKelas}</option>
))}
</select>
</div>
</div>
 
            {/* Table */}
<div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
<div className="overflow-x-auto">
<table className="w-full">
<thead>
<tr className="bg-gray-50 border-b border-gray-200">
<th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider w-16">No.</th>
<th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">Nama Kelas</th>
<th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">Jumlah Siswa</th>
<th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">Wali Kelas</th>
<th className="text-center px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider w-28">Aksi</th>
</tr>
</thead>
<tbody className="divide-y divide-gray-100 text-sm">
                    {filteredClasses.length > 0 ? (
                      filteredClasses.map((kelas, index) => (
<tr key={kelas.id} className="hover:bg-gray-50 transition-colors">
<td className="px-6 py-4 text-gray-600">{index + 1}</td>
<td className="px-6 py-4 font-medium text-gray-900">{kelas.namaKelas}</td>
<td className="px-6 py-4 text-gray-600">{kelas.jumlahSiswa} siswa</td>
<td className="px-6 py-4 text-gray-600">{kelas.waliKelas}</td>
<td className="px-6 py-4">
<div className="flex items-center justify-center gap-1">
<button onClick={() => handleView(kelas)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Lihat Detail">
<Eye className="w-4 h-4" />
</button>
<button onClick={() => openEditModal(kelas)} className="p-2 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors" title="Edit">
<Pencil className="w-4 h-4" />
</button>
<button onClick={() => handleDelete(kelas.id, kelas.namaKelas)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Hapus">
<Trash2 className="w-4 h-4" />
</button>
</div>
</td>
</tr>
                      ))
                    ) : (
<tr>
<td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                          Tidak ada data kelas yang cocok.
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
 
      {/* ==================== MODAL TAMBAH / EDIT KELAS ==================== */}
      {showModal && (
<div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
<div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
<div className="px-6 pt-6 pb-4 border-b">
<h2 className="text-xl font-bold text-gray-900">Tambah Kelas</h2>
</div>
 
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Nama Kelas */}
<div>
<label className="block text-sm font-medium text-gray-700 mb-1.5">Kelas <span className="text-red-500">*</span></label>
<input
                  type="text"
                  name="namaKelas"
                  value={formData.namaKelas}
                  onChange={handleInputChange}
                  placeholder="Kelas"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
</div>
 
              {/* Jumlah Siswa */}
<div>
<label className="block text-sm font-medium text-gray-700 mb-1.5">Jumlah siswa <span className="text-red-500">*</span></label>
<input
                  type="number"
                  name="jumlahSiswa"
                  value={formData.jumlahSiswa}
                  onChange={handleInputChange}
                  placeholder="Jumlah Siswa"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
</div>
 
              {/* Wali Kelas */}
<div>
<label className="block text-sm font-medium text-gray-700 mb-1.5">Wali kelas</label>
<input
                  type="text"
                  name="waliKelas"
                  value={formData.waliKelas}
                  onChange={handleInputChange}
                  placeholder="Wali kelas"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
</div>
 
              {/* Buttons */}
<div className="flex justify-center gap-4 pt-4">
<button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-lg transition-colors"
>
                  Batal
</button>
<button
                  type="submit"
                  className="px-6 py-2.5 bg-gray-700 hover:bg-gray-800 text-white font-medium rounded-lg transition-colors"
>
                  Simpan
</button>
</div>
</form>
</div>
</div>
      )}
</div>
  );
}