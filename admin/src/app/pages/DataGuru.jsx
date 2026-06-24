import React, { useState, useMemo } from 'react';
import { Sidebar } from '../components/Sidebar';
import { TopNavbar } from '../components/TopNavbar';
import { Search, Plus, Eye, Pencil, Trash2, Users } from 'lucide-react';
 
export function DataGuru() {
  const [teachers, setTeachers] = useState([
    {
      id: 1,
      nip: '197805152003012002',
      nama: 'Dra. Siti Aminah, M.Pd.',
      kelas: 'X IPA 1',
      jabatan: 'Wali Kelas',
      status: 'Tetap',
      jenisKelamin: 'Perempuan',
      bidangStudi: 'Matematika',
      agama: 'Islam',
      tempatLahir: 'Medan',
      tanggalLahir: '1985-05-15',
      email: 'siti.aminah@smabudimurni.sch.id',
      nomorTelepon: '081234567890',
      tanggalMulaiBekerja: '2010-07-01',
      pengalamanMengajar: '15 tahun',
      alamat: 'Jl. Gatot Subroto No. 45, Medan'
    },
    {
      id: 2,
      nip: '198512102010011003',
      nama: 'Ahmad Fauzi, S.Pd.',
      kelas: '-',
      jabatan: 'Guru Bidang Studi',
      status: 'Tetap',
      jenisKelamin: 'Laki-laki',
      bidangStudi: 'Fisika',
      agama: 'Islam',
      tempatLahir: 'Binjai',
      tanggalLahir: '1988-03-20',
      email: 'ahmad.fauzi@smabudimurni.sch.id',
      nomorTelepon: '082345678901',
      tanggalMulaiBekerja: '2015-01-10',
      pengalamanMengajar: '9 tahun',
      alamat: 'Jl. Pemuda No. 12, Medan'
    },
    {
      id: 3,
      nip: '199003252015012001',
      nama: 'Rina Marlina, S.Pd., M.Si.',
      kelas: 'XI IPA 2',
      jabatan: 'Wali Kelas',
      status: 'Tetap',
      jenisKelamin: 'Perempuan',
      bidangStudi: 'Biologi',
      agama: 'Kristen Protestan',
      tempatLahir: 'Medan',
      tanggalLahir: '1990-08-10',
      email: 'rina.marlina@smabudimurni.sch.id',
      nomorTelepon: '081356789012',
      tanggalMulaiBekerja: '2018-07-15',
      pengalamanMengajar: '6 tahun',
      alamat: 'Jl. Setiabudi No. 88, Medan'
    }
  ]);
 
  const [searchTerm, setSearchTerm] = useState('');
  const [filterKelas, setFilterKelas] = useState('Semua Kelas');
  const [filterBidang, setFilterBidang] = useState('Semua Bidang Studi');
  const [filterJabatan, setFilterJabatan] = useState('Semua Jabatan');
 
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('add');
  const [currentTeacher, setCurrentTeacher] = useState(null);
 
  const [formData, setFormData] = useState({
    nip: '',
    nama: '',
    jenisKelamin: 'Laki-laki',
    agama: '',
    tempatLahir: '',
    tanggalLahir: '',
    email: '',
    kelas: '',
    nomorTelepon: '',
    status: 'Tetap',
    tanggalMulaiBekerja: '',
    pengalamanMengajar: '',
    bidangStudi: '',
    jabatan: '',
    alamat: ''
  });
 
  const kelasOptions = ['Semua Kelas', 'X IPA 1', 'X IPA 2', 'X IPS 1', 'XI IPA 1', 'XI IPA 2', 'XII IPA 1', 'XII IPS 1'];
  const bidangStudiOptions = ['Semua Bidang Studi', 'Matematika', 'Bahasa Indonesia', 'Bahasa Inggris', 'Fisika', 'Kimia', 'Biologi', 'Sejarah'];
  const jabatanOptions = ['Semua Jabatan', 'Wali Kelas', 'Guru Bidang Studi'];
 
  const filteredTeachers = useMemo(() => {
    return teachers.filter(teacher => {
      const matchesSearch =
        teacher.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.nip.includes(searchTerm);
      const matchesKelas = filterKelas === 'Semua Kelas' || teacher.kelas === filterKelas;
      const matchesBidang = filterBidang === 'Semua Bidang Studi' || teacher.bidangStudi === filterBidang;
      const matchesJabatan = filterJabatan === 'Semua Jabatan' || teacher.jabatan === filterJabatan;
      return matchesSearch && matchesKelas && matchesBidang && matchesJabatan;
    });
  }, [teachers, searchTerm, filterKelas, filterBidang, filterJabatan]);
 
  const openAddModal = () => {
    setModalType('add');
    setFormData({
      nip: '', nama: '', jenisKelamin: 'Laki-laki', agama: '',
      tempatLahir: '', tanggalLahir: '', email: '', kelas: '',
      nomorTelepon: '', status: 'Tetap', tanggalMulaiBekerja: '',
      pengalamanMengajar: '', bidangStudi: '', jabatan: '', alamat: ''
    });
    setCurrentTeacher(null);
    setShowModal(true);
  };
 
  const openEditModal = (teacher) => {
    setModalType('edit');
    setCurrentTeacher(teacher);
    setFormData({
      nip: teacher.nip || '',
      nama: teacher.nama || '',
      jenisKelamin: teacher.jenisKelamin || 'Laki-laki',
      agama: teacher.agama || '',
      tempatLahir: teacher.tempatLahir || '',
      tanggalLahir: teacher.tanggalLahir || '',
      email: teacher.email || '',
      kelas: teacher.kelas || '',
      nomorTelepon: teacher.nomorTelepon || '',
      status: teacher.status || 'Tetap',
      tanggalMulaiBekerja: teacher.tanggalMulaiBekerja || '',
      pengalamanMengajar: teacher.pengalamanMengajar || '',
      bidangStudi: teacher.bidangStudi || '',
      jabatan: teacher.jabatan || '',
      alamat: teacher.alamat || ''
    });
    setShowModal(true);
  };
 
  const handleViewGuru = (teacher) => {
    setModalType('view');
    setCurrentTeacher(teacher);
    setFormData({
      nip: teacher.nip || '',
      nama: teacher.nama || '',
      jenisKelamin: teacher.jenisKelamin || 'Laki-laki',
      agama: teacher.agama || '',
      tempatLahir: teacher.tempatLahir || '',
      tanggalLahir: teacher.tanggalLahir || '',
      email: teacher.email || '',
      kelas: teacher.kelas || '',
      nomorTelepon: teacher.nomorTelepon || '',
      status: teacher.status || 'Tetap',
      tanggalMulaiBekerja: teacher.tanggalMulaiBekerja || '',
      pengalamanMengajar: teacher.pengalamanMengajar || '',
      bidangStudi: teacher.bidangStudi || '',
      jabatan: teacher.jabatan || '',
      alamat: teacher.alamat || ''
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setCurrentTeacher(null);
  };
 
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();

    if (modalType === 'add') {
      const newTeacher = { ...formData, id: Date.now() };
      setTeachers(prev => [...prev, newTeacher]);
      alert('✅ Data guru berhasil ditambahkan!');
    } else {
      setTeachers(prev =>
        prev.map(t => (t.id === currentTeacher.id ? { ...formData, id: currentTeacher.id } : t))
      );
      alert('✅ Data guru berhasil diperbarui!');
    }
    closeModal();
  };
 
  const handleDelete = (id, nama) => {
    if (window.confirm(`Yakin ingin menghapus data guru "${nama}"?`)) {
      setTeachers(prev => prev.filter(t => t.id !== id));
    }
  };
 

  return (
<div className="min-h-screen bg-gray-50">
<Sidebar activeMenu="Data Guru" />
<div className="ml-64">
<TopNavbar title="Data Guru" />
<main className="pt-16 p-6">
<div className="max-w-7xl mx-auto">
            {/* Header Card */}
<div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
<div className="flex items-center justify-between mb-6">
<div>
<h1 className="text-2xl font-bold text-gray-900">Data Master Guru</h1>
<p className="text-gray-600 mt-1">Kelola data induk guru SMA Budi Murni 1 Medan</p>
</div>
<button
                  onClick={openAddModal}
                  className="flex items-center gap-2 bg-gray-800 hover:bg-gray-900 transition-colors text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm"
>
<Plus className="w-4 h-4" />
                  Tambah Guru
</button>
</div>
 
              {/* Search */}
<div className="mb-4">
<div className="relative">
<Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
<input
                    type="text"
                    placeholder="Cari Nama Guru Atau NIP..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
</div>
</div>
 
              {/* Filters */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
<select
                  value={filterKelas}
                  onChange={(e) => setFilterKelas(e.target.value)}
                  className="border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
>
                  {kelasOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
</select>
<select
                  value={filterBidang}
                  onChange={(e) => setFilterBidang(e.target.value)}
                  className="border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
>
                  {bidangStudiOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
</select>
<select
                  value={filterJabatan}
                  onChange={(e) => setFilterJabatan(e.target.value)}
                  className="border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
>
                  {jabatanOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
</select>
</div>
</div>
 
            {/* Stats + Table */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
<div className="lg:col-span-3">
<div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 h-fit">
<div className="flex items-center gap-4">
<div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
<Users className="w-6 h-6 text-blue-600" />
</div>
<div>
<div className="text-3xl font-bold text-gray-900">{teachers.length}</div>
<div className="text-sm text-gray-600">Total Guru</div>
<div className="text-xs text-gray-500 mt-0.5">Seluruh data guru</div>
</div>
</div>
</div>
</div>
 
              {/* Table */}
<div className="lg:col-span-9">
<div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
<div className="overflow-x-auto">
<table className="w-full">
<thead>
<tr className="bg-gray-50 border-b border-gray-200">
<th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">NIP</th>
<th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">Nama Guru</th>
<th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">Kelas</th>
<th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">Jabatan</th>
<th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
<th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">Jenis Kelamin</th>
<th className="text-center px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider w-28">Aksi</th>
</tr>
</thead>
<tbody className="divide-y divide-gray-100 text-sm">
                        {filteredTeachers.length > 0 ? (
                          filteredTeachers.map((teacher) => (
<tr key={teacher.id} className="hover:bg-gray-50 transition-colors">
<td className="px-6 py-4 font-mono text-gray-700">{teacher.nip}</td>
<td className="px-6 py-4 font-medium text-gray-900">{teacher.nama}</td>
<td className="px-6 py-4 text-gray-600">{teacher.kelas || '-'}</td>
<td className="px-6 py-4">
<span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                                  teacher.jabatan === 'Wali Kelas' ? 'bg-purple-100 text-purple-700' : 'bg-sky-100 text-sky-700'
                                }`}>
                                  {teacher.jabatan}
</span>
</td>
<td className="px-6 py-4">
<span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                                  teacher.status === 'Tetap' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                                }`}>
                                  {teacher.status}
</span>
</td>
<td className="px-6 py-4 text-gray-600">{teacher.jenisKelamin}</td>
<td className="px-6 py-4">
<div className="flex items-center justify-center gap-1">
<button onClick={() => handleViewGuru(teacher)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Lihat Detail">
<Eye className="w-4 h-4" />
</button>
<button onClick={() => openEditModal(teacher)} className="p-2 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors" title="Edit">
<Pencil className="w-4 h-4" />
</button>
<button onClick={() => handleDelete(teacher.id, teacher.nama)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Hapus">
<Trash2 className="w-4 h-4" />
</button>
</div>
</td>
</tr>
                          ))
                        ) : (
<tr>
<td colSpan="7" className="px-6 py-12 text-center text-gray-500">
                              Tidak ada data yang cocok dengan filter pencarian.
</td>
</tr>
                        )}
</tbody>
</table>
</div>
</div>
</div>
</div>
</div>
</main>
</div>
 
      {/* ==================== MODAL INFORMASI PRIBADI (FINAL) ==================== */}
      {showModal && (
<div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
<div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden">
            {/* Header */}
<div className="px-8 pt-6 pb-4 border-b flex-shrink-0 bg-white">
<h2 className="text-xl font-bold text-gray-900">INFORMASI PRIBADI</h2>
</div>
 
            {/* Form (Scrollable) */}
<form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8">
<div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
 
                {/* NIP */}
<div>
<label className="block text-sm font-medium text-gray-700 mb-1.5">NIP (Nomor Induk Pegawai)</label>
<input type="text" name="nip" value={formData.nip} onChange={handleInputChange} placeholder="Contoh: 2024001"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
</div>
 
                {/* Nama Lengkap */}
<div>
<label className="block text-sm font-medium text-gray-700 mb-1.5">Nama Lengkap <span className="text-red-500">*</span></label>
<input type="text" name="nama" value={formData.nama} onChange={handleInputChange} placeholder="Nama lengkap" required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
</div>
 
                {/* Jenis Kelamin */}
<div>
<label className="block text-sm font-medium text-gray-700 mb-1.5">Jenis Kelamin <span className="text-red-500">*</span></label>
<select name="jenisKelamin" value={formData.jenisKelamin} onChange={handleInputChange} required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
<option value="Laki-laki">Laki-laki</option>
<option value="Perempuan">Perempuan</option>
</select>
</div>
 
                {/* Agama */}
<div>
<label className="block text-sm font-medium text-gray-700 mb-1.5">Agama <span className="text-red-500">*</span></label>
<select name="agama" value={formData.agama} onChange={handleInputChange} required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
<option value="">-- Pilih Agama --</option>
<option value="Islam">Islam</option>
<option value="Kristen Protestan">Kristen Protestan</option>
<option value="Katolik">Katolik</option>
<option value="Hindu">Hindu</option>
<option value="Buddha">Buddha</option>
<option value="Konghucu">Konghucu</option>
</select>
</div>
 
                {/* Tempat Lahir */}
<div>
<label className="block text-sm font-medium text-gray-700 mb-1.5">Tempat Lahir <span className="text-red-500">*</span></label>
<input type="text" name="tempatLahir" value={formData.tempatLahir} onChange={handleInputChange} placeholder="Kota tempat lahir" required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
</div>
 
                {/* Tanggal Lahir */}
<div>
<label className="block text-sm font-medium text-gray-700 mb-1.5">Tanggal Lahir <span className="text-red-500">*</span></label>
<input type="date" name="tanggalLahir" value={formData.tanggalLahir} onChange={handleInputChange} required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
</div>
 
                {/* Email */}
<div>
<label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
<input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="email@example.com"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
</div>
 
                {/* Kelas */}
<div>
<label className="block text-sm font-medium text-gray-700 mb-1.5">Kelas <span className="text-red-500">*</span></label>
<select name="kelas" value={formData.kelas} onChange={handleInputChange} required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
<option value="">-- Pilih Kelas --</option>
<option value="X IPA 1">X IPA 1</option>
<option value="X IPA 2">X IPA 2</option>
<option value="X IPS 1">X IPS 1</option>
<option value="XI IPA 1">XI IPA 1</option>
<option value="XI IPA 2">XI IPA 2</option>
<option value="XII IPA 1">XII IPA 1</option>
<option value="XII IPS 1">XII IPS 1</option>
</select>
</div>
 
                {/* Nomor Telepon Rumah */}
<div>
<label className="block text-sm font-medium text-gray-700 mb-1.5">Nomor Telepon Rumah</label>
<input type="text" name="nomorTelepon" value={formData.nomorTelepon} onChange={handleInputChange} placeholder="0812xxxxxxx"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
</div>
 
                {/* Status */}
<div>
<label className="block text-sm font-medium text-gray-700 mb-1.5">Status (Honorer / Tetap)</label>
<select name="status" value={formData.status} onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
<option value="Tetap">Tetap</option>
<option value="Honorer">Honorer</option>
</select>
</div>
 
                {/* Tanggal Mulai Bekerja */}
<div>
<label className="block text-sm font-medium text-gray-700 mb-1.5">Tanggal Mulai Bekerja <span className="text-red-500">*</span></label>
<input type="date" name="tanggalMulaiBekerja" value={formData.tanggalMulaiBekerja} onChange={handleInputChange} required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
</div>
 
                {/* Pengalaman Mengajar */}
<div>
<label className="block text-sm font-medium text-gray-700 mb-1.5">Pengalaman Mengajar</label>
<input type="text" name="pengalamanMengajar" value={formData.pengalamanMengajar} onChange={handleInputChange} placeholder="Contoh: 5 tahun"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
</div>
 
                {/* Bidang Studi */}
<div>
<label className="block text-sm font-medium text-gray-700 mb-1.5">Bidang Studi</label>
<input type="text" name="bidangStudi" value={formData.bidangStudi} onChange={handleInputChange} placeholder="Matematika"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
</div>
 
                {/* Jabatan */}
<div>
<label className="block text-sm font-medium text-gray-700 mb-1.5">Jabatan</label>
<input type="text" name="jabatan" value={formData.jabatan} onChange={handleInputChange} placeholder="Wali Kelas / Guru Bidang Studi"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
</div>
 
                {/* Alamat Lengkap */}
<div className="md:col-span-2">
<label className="block text-sm font-medium text-gray-700 mb-1.5">Alamat Lengkap <span className="text-red-500">*</span></label>
<textarea name="alamat" value={formData.alamat} onChange={handleInputChange} rows={3} placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kota" required
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y" />
</div>
 
              </div>
</form>
 
            {/* Footer Button */}
<div className="flex justify-center gap-4 px-8 py-5 border-t bg-white flex-shrink-0">
<button type="button" onClick={closeModal} className="px-8 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-lg transition-colors">
                Batal
</button>
<button type="submit" onClick={handleSubmit} className="px-8 py-2.5 bg-gray-700 hover:bg-gray-800 text-white font-medium rounded-lg transition-colors">
                Simpan
</button>
</div>
 
          </div>
</div>
      )}
      {/* ==================== END MODAL ==================== */}
</div>
  );
}
export default DataGuru;