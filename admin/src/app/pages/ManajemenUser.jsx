import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/Sidebar';
import { TopNavbar } from '../components/TopNavbar';
import { Plus, Search, Eye, Edit, Trash2 } from 'lucide-react';

export function ManajemenUser() {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('usersData');
    return saved ? JSON.parse(saved) : [
      { id: 1, nama: 'Sina Budi', username: 'siswa', password: 'siswa123', role: 'Siswa' },
      { id: 2, nama: 'Ahmad Guru', username: 'ahmad.guru', password: 'guru123', role: 'Guru' },
      { id: 3, nama: 'Rina Admin', username: 'rina.admin', password: 'admin456', role: 'Admin' },
    ];
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    nama: '',
    username: '',
    password: '',
    role: 'Admin'
  });

  // Simpan ke localStorage
  useEffect(() => {
    localStorage.setItem('usersData', JSON.stringify(users));
  }, [users]);

  const filteredUsers = users.filter(user => {
    const matchSearch = user.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       user.username.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRole = !filterRole || user.role === filterRole;
    return matchSearch && matchRole;
  });

  const openModal = (user = null) => {
    if (user) {
      setFormData({
        nama: user.nama,
        username: user.username,
        password: user.password,
        role: user.role
      });
      setEditingId(user.id);
    } else {
      setFormData({ nama: '', username: '', password: '', role: 'Admin' });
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
    if (!formData.nama || !formData.username || !formData.password) {
      alert("Nama, Username, dan Password wajib diisi!");
      return;
    }

    if (editingId) {
      setUsers(prev => prev.map(u => u.id === editingId ? { ...u, ...formData } : u));
      alert("✅ Data user berhasil diperbarui!");
    } else {
      const newUser = { id: Date.now(), ...formData };
      setUsers(prev => [...prev, newUser]);
      alert("✅ User baru berhasil ditambahkan!");
    }
    closeModal();
  };

  const handleDelete = (id, nama) => {
    if (window.confirm(`Yakin ingin menghapus user "${nama}"?`)) {
      setUsers(prev => prev.filter(u => u.id !== id));
    }
  };

  const handleView = (user) => {
    alert(`👤 Detail User\n\nNama: ${user.nama}\nUsername: ${user.username}\nPassword: ${user.password}\nRole: ${user.role}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar activeMenu="Manajemen User" />
      <div className="ml-64">
        <TopNavbar title="Manajemen User" />

        <main className="pt-16 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Manajemen User</h1>
                <p className="text-gray-500">Kelola akun administrator dan guru</p>
              </div>
              <button
                onClick={() => openModal()}
                className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-5 py-2.5 rounded-xl font-medium"
              >
                <Plus className="w-5 h-5" />
                Tambah Akun
              </button>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-2xl shadow-sm border p-6 mb-6">
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[300px] relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Cari nama atau username..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <select
                  value={filterRole}
                  onChange={(e) => setFilterRole(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Semua Role</option>
                  <option value="Siswa">Siswa</option>
                  <option value="Admin">Admin</option>
                  <option value="Guru">Guru</option>
                </select>
              </div>
            </div>

            {/* Tabel */}
            <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">No</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Nama</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Username</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Password</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-600">Role</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-600">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredUsers.map((user, index) => (
                    <tr key={user.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">{index + 1}</td>
                      <td className="px-6 py-4 font-medium">{user.nama}</td>
                      <td className="px-6 py-4 font-mono text-gray-700">{user.username}</td>
                      <td className="px-6 py-4 font-mono text-gray-500">{user.password}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-2">
                          <button onClick={() => handleView(user)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg" title="Lihat">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button onClick={() => openModal(user)} className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg" title="Edit">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDelete(user.id, user.nama)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg" title="Hapus">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                        Tidak ada data user.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Modal Tambah / Edit User */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold">{editingId ? 'Edit User' : 'Tambah Akun Baru'}</h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium mb-1">Nama Lengkap</label>
                <input type="text" value={formData.nama} onChange={(e) => setFormData({ ...formData, nama: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" required />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Username</label>
                <input type="text" value={formData.username} onChange={(e) => setFormData({ ...formData, username: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" required />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Password</label>
                <input type="text" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" required />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Role</label>
                <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2.5">
                  <option value="Siswa">Siswa</option>
                  <option value="Admin">Admin</option>
                  <option value="Guru">Guru</option>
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