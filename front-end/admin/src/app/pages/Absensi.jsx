import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/Sidebar';
import { TopNavbar } from '../components/TopNavbar';
import { Plus, Search, Edit, Trash2, Calendar } from 'lucide-react';

export function Absensi() {
  // Load data dari localStorage saat pertama kali
  const [absensiData, setAbsensiData] = useState(() => {
    const saved = localStorage.getItem('absensiData');
    return saved ? JSON.parse(saved) : [
      { id: 1, nis: '2024001', nama: 'Ahmad Rizki Pratama', kelas: 'XI-A', tanggal: '2026-06-12', keterangan: 'Hadir' },
      { id: 2, nis: '2024002', nama: 'Siti Nurhaliza', kelas: 'X-B', tanggal: '2026-06-12', keterangan: 'Sakit' },
    ];
  });

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedKelas, setSelectedKelas] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  const [formData, setFormData] = useState({
    nama: '',
    kelas: '',
    nis: '',
    tanggal: '',
    keterangan: 'Hadir'
  });

  // Simpan ke localStorage setiap kali data berubah
  useEffect(() => {
    localStorage.setItem('absensiData', JSON.stringify(absensiData));
  }, [absensiData]);

  const filteredData = absensiData.filter(item => {
    const matchSearch = item.nama.toLowerCase().includes(searchTerm.toLowerCase()) || 
                       item.nis.includes(searchTerm);
    const matchKelas = !selectedKelas || item.kelas === selectedKelas;
    const matchDate = !selectedDate || item.tanggal === selectedDate;
    return matchSearch && matchKelas && matchDate;
  });

  const openModal = (data = null) => {
    if (data) {
      setFormData(data);
      setEditingId(data.id);
    } else {
      setFormData({ nama: '', kelas: '', nis: '', tanggal: '', keterangan: 'Hadir' });
      setEditingId(null);
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nama || !formData.nis || !formData.tanggal) {
      alert("Nama, NIS, dan Tanggal wajib diisi!");
      return;
    }

    if (editingId) {
      setAbsensiData(prev => prev.map(item => 
        item.id === editingId ? { ...item, ...formData } : item
      ));
    } else {
      const newData = {
        id: Date.now(),
        ...formData
      };
      setAbsensiData(prev => [...prev, newData]);
    }
    closeModal();
  };

  const handleDelete = (id, nama) => {
    if (window.confirm(`Hapus data absensi ${nama}?`)) {
      setAbsensiData(prev => prev.filter(item => item.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar activeMenu="Absensi" />
      
      <div className="ml-64">
        <TopNavbar title="Absensi" />
        
        <main className="pt-16 p-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Absensi</h1>
                <p className="text-gray-500">Kelola absensi siswa</p>
              </div>
              <button
                onClick={() => openModal()}
                className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-5 py-2.5 rounded-xl font-medium"
              >
                <Plus className="w-5 h-5" />
                Tambah
              </button>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-2xl shadow-sm border p-6 mb-6">
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[300px] relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Cari Nama Siswa Atau NIS..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <select
                  value={selectedKelas}
                  onChange={(e) => setSelectedKelas(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Semua Kelas</option>
                  <option value="X-A">X-A</option>
                  <option value="X-B">X-B</option>
                  <option value="XI-A">XI-A</option>
                  <option value="XI-B">XI-B</option>
                  <option value="XII-A">XII-A</option>
                </select>

                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">No</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">NIS</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Nama</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Kelas</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Tanggal</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Keterangan</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-600">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredData.map((item, index) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">{index + 1}</td>
                      <td className="px-6 py-4 font-mono">{item.nis}</td>
                      <td className="px-6 py-4 font-medium">{item.nama}</td>
                      <td className="px-6 py-4">{item.kelas}</td>
                      <td className="px-6 py-4">{item.tanggal}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium
                          ${item.keterangan === 'Hadir' ? 'bg-green-100 text-green-700' : 
                            item.keterangan === 'Sakit' ? 'bg-orange-100 text-orange-700' : 
                            'bg-yellow-100 text-yellow-700'}`}>
                          {item.keterangan}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-2">
                          <button onClick={() => openModal(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDelete(item.id, item.nama)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredData.length === 0 && (
                    <tr>
                      <td colSpan="7" className="px-6 py-12 text-center text-gray-500">
                        Tidak ada data absensi.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold">{editingId ? 'Edit Absensi' : 'Tambah Absensi'}</h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Form fields sama seperti sebelumnya */}
              <div>
                <label className="block text-sm font-medium mb-1">Nama Lengkap <span className="text-red-500">*</span></label>
                <input type="text" value={formData.nama} onChange={(e) => setFormData({...formData, nama: e.target.value})} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" required />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Kelas</label>
                <select value={formData.kelas} onChange={(e) => setFormData({...formData, kelas: e.target.value})} className="w-full border border-gray-300 rounded-lg px-4 py-2.5">
                  <option value="">Pilih Kelas</option>
                  <option value="X-A">X-A</option>
                  <option value="X-B">X-B</option>
                  <option value="XI-A">XI-A</option>
                  <option value="XI-B">XI-B</option>
                  <option value="XII-A">XII-A</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">NIS</label>
                <input type="text" value={formData.nis} onChange={(e) => setFormData({...formData, nis: e.target.value})} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Tanggal <span className="text-red-500">*</span></label>
                <input type="date" value={formData.tanggal} onChange={(e) => setFormData({...formData, tanggal: e.target.value})} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" required />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Keterangan</label>
                <select value={formData.keterangan} onChange={(e) => setFormData({...formData, keterangan: e.target.value})} className="w-full border border-gray-300 rounded-lg px-4 py-2.5">
                  <option value="Hadir">Hadir</option>
                  <option value="Sakit">Sakit</option>
                  <option value="Izin">Izin</option>
                  <option value="Alpha">Alpha</option>
                </select>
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