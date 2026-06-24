import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { TopNavbar } from '../components/TopNavbar';
import { useViolation } from '../../context/ViolationContext';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';

const JenisPelanggaran = () => {
  const { 
    violationTypes, 
    addViolationType, 
    updateViolationType, 
    deleteViolationType 
  } = useViolation();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    category: 'Minor',
    points: 5
  });

  const filteredTypes = violationTypes.filter(type =>
    type.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    type.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('Nama pelanggaran wajib diisi!');
      return;
    }

    if (editingId) {
      updateViolationType(editingId, formData);
    } else {
      addViolationType(formData);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({ name: '', category: 'Minor', points: 5 });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (type) => {
    setFormData({
      name: type.name,
      category: type.category,
      points: type.points
    });
    setEditingId(type.id);
    setShowForm(true);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Yakin ingin menghapus "${name}"?`)) {
      deleteViolationType(id);
    }
  };

  const getCategoryColor = (category) => {
    if (category === 'Minor') return 'bg-yellow-100 text-yellow-800';
    if (category === 'Moderate') return 'bg-orange-100 text-orange-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar activeMenu="Jenis Pelanggaran" />
      
      <div className="ml-64">
        <TopNavbar title="Data Jenis Pelanggaran" />
        
        <main className="pt-16 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Data Jenis Pelanggaran</h1>
                <p className="text-gray-500">Kelola master data pelanggaran siswa SMA Budi Murni 1 Medan</p>
              </div>
              <button
                onClick={() => {
                  resetForm();
                  setShowForm(true);
                }}
                className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-5 py-2.5 rounded-xl font-medium"
              >
                <Plus className="w-5 h-5" />
                Tambah Jenis Baru
              </button>
            </div>

            {/* Search */}
            <div className="relative mb-6 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Cari nama atau kategori..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Form Tambah/Edit */}
            {showForm && (
              <div className="bg-white rounded-2xl shadow-sm border p-6 mb-6">
                <h3 className="font-semibold text-lg mb-4">
                  {editingId ? 'Edit Jenis Pelanggaran' : 'Tambah Jenis Pelanggaran Baru'}
                </h3>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nama Pelanggaran</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Minor">Minor</option>
                      <option value="Moderate">Moderate</option>
                      <option value="Major">Major</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Poin</label>
                    <input
                      type="number"
                      value={formData.points}
                      onChange={(e) => setFormData({ ...formData, points: parseInt(e.target.value) || 0 })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      min="0"
                    />
                  </div>

                  <div className="md:col-span-3 flex justify-end gap-3 mt-4">
                    <button type="button" onClick={resetForm} className="px-6 py-2.5 border rounded-lg hover:bg-gray-50">
                      Batal
                    </button>
                    <button type="submit" className="px-6 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800">
                      {editingId ? 'Update' : 'Simpan'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Tabel Data */}
            <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">No</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Nama Pelanggaran</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-600">Kategori</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-600">Poin</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-600">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredTypes.length > 0 ? (
                    filteredTypes.map((type, index) => (
                      <tr key={type.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-gray-500">{index + 1}</td>
                        <td className="px-6 py-4 font-medium text-gray-900">{type.name}</td>
                        <td className="px-6 py-4 text-center">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(type.category)}`}>
                            {type.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center font-semibold text-red-600">+{type.points}</td>
                        <td className="px-6 py-4">
                          <div className="flex justify-center gap-2">
                            <button
                              onClick={() => handleEdit(type)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(type.id, type.name)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                        Tidak ada data jenis pelanggaran.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default JenisPelanggaran;