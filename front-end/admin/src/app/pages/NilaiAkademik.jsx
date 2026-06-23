import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/Sidebar';
import { TopNavbar } from '../components/TopNavbar';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { useSubject } from '../../context/SubjectContext';
import { useKelas } from '../../context/KelasContext';

export function NilaiAkademik() {
  const { subjects } = useSubject();
  const { getKelasNames } = useKelas();
  const kelasOptions = getKelasNames();

  const [nilaiData, setNilaiData] = useState(() => {
    const saved = localStorage.getItem('nilaiAkademikData');
    return saved ? JSON.parse(saved) : [];
  });

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterKelas, setFilterKelas] = useState('');
  const [filterMapel, setFilterMapel] = useState('');
  const [filterJenis, setFilterJenis] = useState('');
  

  const [formData, setFormData] = useState({
    namaSiswa: '',
    kelas: '',
    mataPelajaran: '',
    jenisUjian: '',
    nilai: ''
  });

  useEffect(() => {
    localStorage.setItem('nilaiAkademikData', JSON.stringify(nilaiData));
  }, [nilaiData]);

  const filteredData = nilaiData.filter(item => {
    const matchSearch = item.namaSiswa.toLowerCase().includes(searchTerm.toLowerCase());
    const matchKelas = !filterKelas || item.kelas === filterKelas;
    const matchMapel = !filterMapel || item.mataPelajaran === filterMapel;
    const matchJenis = !filterJenis || item.jenisUjian === filterJenis;
    return matchSearch && matchKelas && matchMapel && matchJenis;
  });

  const openModal = (data = null) => {
    if (data) {
      setFormData(data);
      setEditingId(data.id);
    } else {
      setFormData({ namaSiswa: '', kelas: '', mataPelajaran: '', jenisUjian: '', nilai: '' });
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
    if (!formData.namaSiswa || !formData.kelas || !formData.mataPelajaran || !formData.nilai) {
      alert("Semua field wajib diisi!");
      return;
    }

    if (editingId) {
      setNilaiData(prev => prev.map(item => item.id === editingId ? { ...item, ...formData } : item));
    } else {
      const newData = { id: Date.now(), ...formData };
      setNilaiData(prev => [...prev, newData]);
    }
    closeModal();
  };

  const handleDelete = (id, nama) => {
    if (window.confirm(`Hapus nilai ${nama}?`)) {
      setNilaiData(prev => prev.filter(item => item.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar activeMenu="Nilai Akademik" />
      <div className="ml-64">
        <TopNavbar title="Nilai Akademik" />
        <main className="pt-16 p-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Nilai Akademik</h1>
                <p className="text-gray-500">Kelola nilai akademik siswa</p>
              </div>
              <button onClick={() => openModal()} className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-5 py-2.5 rounded-xl font-medium">
                <Plus className="w-5 h-5" /> Input Nilai
              </button>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-2xl shadow-sm border p-6 mb-6 flex flex-wrap gap-4">
              <div className="flex-1 min-w-[280px] relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Cari kelas atau nama siswa..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              <select value={filterKelas} onChange={(e) => setFilterKelas(e.target.value)} className="px-4 py-3 border border-gray-300 rounded-xl">
                <option value="">Semua Kelas</option>
                <option value="X-A">X-A</option>
                <option value="X-B">X-B</option>
                <option value="XI-A">XI-A</option>
                <option value="XI-B">XI-B</option>
                <option value="XII-A">XII-A</option>
              </select>

              <select value={filterMapel} onChange={(e) => setFilterMapel(e.target.value)} className="px-4 py-3 border border-gray-300 rounded-xl">
                <option value="">Mata Pelajaran</option>
                {subjects.map(s => <option key={s.id} value={s.nama}>{s.nama}</option>)}
              </select>

              <select value={filterJenis} onChange={(e) => setFilterJenis(e.target.value)} className="px-4 py-3 border border-gray-300 rounded-xl">
                <option value="">Jenis Ujian</option>
                <option value="UTS">UTS</option>
                <option value="UAS">UAS</option>
                <option value="Harian">Harian</option>
              </select>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-4 text-left">No</th>
                    <th className="px-6 py-4 text-left">Kelas</th>
                    <th className="px-6 py-4 text-left">Nama Siswa</th>
                    <th className="px-6 py-4 text-left">Mata Pelajaran</th>
                    <th className="px-6 py-4 text-left">Jenis Ujian</th>
                    <th className="px-6 py-4 text-center">Nilai</th>
                    <th className="px-6 py-4 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredData.map((item, index) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">{index + 1}</td>
                      <td className="px-6 py-4">{item.kelas}</td>
                      <td className="px-6 py-4 font-medium">{item.namaSiswa}</td>
                      <td className="px-6 py-4">{item.mataPelajaran}</td>
                      <td className="px-6 py-4">{item.jenisUjian}</td>
                      <td className="px-6 py-4 text-center font-bold">{item.nilai}</td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-2">
                          <button onClick={() => openModal(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit className="w-4 h-4" /></button>
                          <button onClick={() => handleDelete(item.id, item.namaSiswa)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredData.length === 0 && (
                    <tr><td colSpan="7" className="py-12 text-center text-gray-500">Belum ada data nilai.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Modal Input Nilai */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold">Input Nilai Akademik</h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium mb-1">Nama Siswa</label>
                <input type="text" value={formData.namaSiswa} onChange={(e) => setFormData({ ...formData, namaSiswa: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" required />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Kelas</label>
                <select 
                  value={formData.kelas} 
                  onChange={(e) => setFormData({ ...formData, kelas: e.target.value })} 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5" 
                  required
>
<option value="">Pilih Kelas</option>
                  {kelasOptions.map((kelas, index) => (
<option key={index} value={kelas}>{kelas}</option>
                  ))}
</select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Mata Pelajaran</label>
                <select value={formData.mataPelajaran} onChange={(e) => setFormData({ ...formData, mataPelajaran: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" required>
                  <option value="">Pilih Mata Pelajaran</option>
                  {subjects.map(subject => (
                    <option key={subject.id} value={subject.nama}>
                      {subject.nama}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Jenis Ujian</label>
                <select value={formData.jenisUjian} onChange={(e) => setFormData({ ...formData, jenisUjian: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" required>
                  <option value="">Pilih Jenis Ujian</option>
                  <option value="UTS">UTS</option>
                  <option value="UAS">UAS</option>
                  <option value="Harian">Harian</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Nilai</label>
                <input type="number" value={formData.nilai} onChange={(e) => setFormData({ ...formData, nilai: e.target.value })} min="0" max="100" className="w-full border border-gray-300 rounded-lg px-4 py-2.5" required />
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