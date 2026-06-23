import { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { TopNavbar } from '../components/TopNavbar';
import AddViolationModal from '../components/AddViolationModal';
import { ViewViolationModal } from '../components/ViewViolationModal';
import { useViolation } from '../../context/ViolationContext';
import { useViolationRecord } from '../../context/ViolationRecordContext';
import { Search, Filter, FileDown, Eye, Edit, Trash2, Plus, Calendar, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';


function CreditPointManagement() {
  const { violationTypes } = useViolation();
  const { violationRecords, addViolationRecord } = useViolationRecord();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedViolation, setSelectedViolation] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const violations = violationRecords;

const handleAddViolation = (violationData) => {
  const vType = violationData.violationType || violationData.violationName || 'Tidak Diketahui';
  const vCategory = violationData.violationCategory || violationData.category || 'Minor';
  const pts = Number(violationData.points) || 0;
 
// Kirim ke Context supaya muncul di Dashboard
    addViolationRecord({
      namaSiswa: violationData.studentName || '',
      kelas: violationData.class || '',
      jenisPelanggaran: vType,
      poin: pts,
      dilaporkanOleh: violationData.reportedBy || 'Admin',
      catatan: violationData.notes || '',
      tanggal: new Date().toISOString().split('T')[0]
    });
    alert(`✅ Pelanggaran "${violationData.violationType || violationData.violationName}" berhasil ditambahkan!`);

// Backup close
    setIsAddModalOpen(false);


  // Hitung total poin kumulatif siswa ini (existing + pelanggaran baru)
  const studentNameLower = (violationData.studentName || '').toLowerCase().trim();
  const existingPoints = violations
    .filter(v => (v.studentName || '').toLowerCase().trim() === studentNameLower)
    .reduce((sum, v) => sum + (Number(v.points) || 0), 0);
  const newTotal = existingPoints + pts;
 
  const newViolation = {
    id: Date.now(),
    studentName: violationData.studentName || '',
    class: violationData.class || '',
    violationType: vType,
    violationCategory: vCategory,
    points: pts,
    reportedBy: violationData.reportedBy || '',
    date: violationData.date || new Date().toISOString().split('T')[0],
    status: 'Pending',
    notes: violationData.notes || '',
    currentTotalPoints: newTotal,
  };
 
  setViolations([newViolation, ...violations]);
};

  const handleViewDetail = (violation) => {
    setSelectedViolation(violation);
    setIsViewModalOpen(true);
  };

  const handleDeleteViolation = (id) => {
    if (confirm('Apakah Anda yakin ingin menghapus pelanggaran ini?')) {
      // Hapus dari Context
      deleteViolationRecord(id);   // ini dari useViolationRecord
    }
  };

  const clearFilters = () => {
    setSelectedClass('');
    setSelectedCategory('');
    setDateFrom('');
    setDateTo('');
    setSearchTerm('');
  };

  // Filter violations
  // Filter violations - SAFE VERSION
  const filteredViolations = violations.filter(violation => {
    const studentName = (violation.studentName || violation.namaSiswa || '').toLowerCase();
    const violationType = (violation.violationType || violation.jenisPelanggaran || '').toLowerCase();
    
    const matchesSearch = studentName.includes(searchTerm.toLowerCase()) ||
                         violationType.includes(searchTerm.toLowerCase());
    
    const matchesClass = !selectedClass || 
      (violation.class || violation.kelas) === selectedClass;
    
    const matchesCategory = !selectedCategory || 
      violation.violationCategory === selectedCategory;
    
    const matchesDateFrom = !dateFrom || 
      (violation.date || violation.tanggal) >= dateFrom;
    
    const matchesDateTo = !dateTo || 
      (violation.date || violation.tanggal) <= dateTo;
    
    return matchesSearch && matchesClass && matchesCategory && matchesDateFrom && matchesDateTo;
  });

  const classes = ['X-A', 'X-B', 'XI-A', 'XI-B', 'XII-A', 'XII-B'];
  const categories = ['Minor', 'Moderate', 'Major'];
  const hasActiveFilters = selectedClass || selectedCategory || dateFrom || dateTo;

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar activeMenu="Kredit Poin" />
      
      <div className="ml-64">
        <TopNavbar title="Manajemen Kredit Poin" />
        
        <main className="pt-16 p-6">
          {/* Header */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Manajemen Kredit Poin</h1>
                <p className="text-gray-600">Kelola data pelanggaran dan kredit poin siswa</p>
              </div>
              <Button 
                onClick={() => setIsAddModalOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white gap-2"
              >
                <Plus className="w-5 h-5" />
                Tambah Pelanggaran
              </Button>
            </div>

            {/* Filters */}
            <div className="space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cari nama siswa atau jenis pelanggaran..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Filter Row */}
              <div className="flex items-center gap-3 flex-wrap">
                {/* Class Filter */}
                <div className="flex-1 min-w-[200px]">
                  <select
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Semua Kelas</option>
                    {classes.map(cls => (
                      <option key={cls} value={cls}>{cls}</option>
                    ))}
                  </select>
                </div>

                {/* Category Filter */}
                <div className="flex-1 min-w-[200px]">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Semua Kategori</option>
                    <option value="Minor">Ringan</option>
                    <option value="Moderate">Sedang</option>
                    <option value="Major">Berat</option>
                  </select>
                </div>

                {/* Date From */}
                <div className="flex-1 min-w-[200px]">
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="date"
                      value={dateFrom}
                      onChange={(e) => setDateFrom(e.target.value)}
                      placeholder="Dari Tanggal"
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Date To */}
                <div className="flex-1 min-w-[200px]">
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="date"
                      value={dateTo}
                      onChange={(e) => setDateTo(e.target.value)}
                      placeholder="Sampai Tanggal"
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Clear Filters */}
                {hasActiveFilters && (
                  <Button 
                    variant="outline" 
                    onClick={clearFilters}
                    className="gap-2"
                  >
                    <X className="w-4 h-4" />
                    Hapus Filter
                  </Button>
                )}


              </div>

              {/* Active Filters Display */}
              {hasActiveFilters && (
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm text-gray-600">Filter aktif:</span>
                  {selectedClass && (
                    <Badge variant="secondary" className="gap-1">
                      Kelas: {selectedClass}
                      <button onClick={() => setSelectedClass('')} className="ml-1 hover:bg-gray-300 rounded-full">
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  )}
                  {selectedCategory && (
                    <Badge variant="secondary" className="gap-1">
                      Kategori: {selectedCategory === 'Minor' ? 'Ringan' : selectedCategory === 'Moderate' ? 'Sedang' : 'Berat'}
                      <button onClick={() => setSelectedCategory('')} className="ml-1 hover:bg-gray-300 rounded-full">
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  )}
                  {(dateFrom || dateTo) && (
                    <Badge variant="secondary" className="gap-1">
                      Tanggal: {dateFrom || '...'} s/d {dateTo || '...'}
                      <button onClick={() => { setDateFrom(''); setDateTo(''); }} className="ml-1 hover:bg-gray-300 rounded-full">
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <p className="text-sm text-gray-600 mb-1">Total Pelanggaran</p>
              <p className="text-3xl font-bold text-gray-900">{violations.length}</p>
              <p className="text-xs text-gray-500 mt-1">Data keseluruhan</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <p className="text-sm text-gray-600 mb-1">Pelanggaran Ringan</p>
              <p className="text-3xl font-bold text-blue-600">
                {violations.filter(v => v.violationCategory === 'Minor').length}
              </p>
              <p className="text-xs text-gray-500 mt-1">Kategori minor</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <p className="text-sm text-gray-600 mb-1">Pelanggaran Sedang</p>
              <p className="text-3xl font-bold text-orange-600">
                {violations.filter(v => v.violationCategory === 'Moderate').length}
              </p>
              <p className="text-xs text-gray-500 mt-1">Kategori moderate</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <p className="text-sm text-gray-600 mb-1">Pelanggaran Berat</p>
              <p className="text-3xl font-bold text-red-600">
                {violations.filter(v => v.violationCategory === 'Major').length}
              </p>
              <p className="text-xs text-gray-500 mt-1">Kategori major</p>
            </div>
          </div>

          {/* Data Table */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Nama Siswa</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Kelas</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Jenis Pelanggaran</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Kategori</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Poin</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Dilaporkan Oleh</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Tanggal</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Status</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredViolations.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="text-center py-12 text-gray-500">
                        <div className="flex flex-col items-center gap-2">
                          <Filter className="w-12 h-12 text-gray-300" />
                          <p>Tidak ada data yang sesuai dengan filter</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                                        filteredViolations.map((violation) => (
                      <tr key={violation.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-6">
                          <div>
                            <p className="font-medium text-gray-900">
                              {violation.namaSiswa || violation.studentName || '-'}
                            </p>
                            {violation.currentTotalPoints !== undefined && (
                              <p className={`text-xs mt-0.5 ${
                                (violation.currentTotalPoints || 0) >= 100 ? 'text-red-600 font-semibold' :
                                (violation.currentTotalPoints || 0) >= 80 ? 'text-orange-600' : 'text-gray-500'
                              }`}>
                                Total: {(violation.currentTotalPoints || 45)}/100 poin
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="py-4 px-6 text-sm text-gray-600">
                          {violation.kelas || violation.class || '-'}
                        </td>
                        <td className="py-4 px-6 text-sm text-gray-900">
                          {violation.jenisPelanggaran || violation.violationType || '-'}
                        </td>
                        <td className="py-4 px-6">
                          <Badge 
                            className={
                              (violation.violationCategory === 'Minor' || (violation.poin || 0) <= 10) ? 'bg-blue-100 text-blue-700' :
                              (violation.violationCategory === 'Moderate' || (violation.poin || 0) <= 30) ? 'bg-orange-100 text-orange-700' :
                              'bg-red-100 text-red-700'
                            }
                          >
                            {violation.violationCategory || 
                             ((violation.poin || 0) >= 50 ? 'Berat' : 
                              (violation.poin || 0) >= 15 ? 'Sedang' : 'Ringan')}
                          </Badge>
                        </td>
                        <td className="py-4 px-6">
                          <span className={`inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-sm font-bold
                            ${(violation.poin || violation.points || 0) <= 10 ? 'bg-blue-600 text-white' : 
                              (violation.poin || violation.points || 0) <= 30 ? 'bg-orange-600 text-white' : 
                              'bg-red-600 text-white'}`}
                          >
                            {violation.poin || violation.points || 0}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-sm text-gray-600">
                          {violation.dilaporkanOleh || violation.reportedBy || '-'}
                        </td>
                        <td className="py-4 px-6 text-sm text-gray-600">
                          {(violation.tanggal || violation.date) ? 
                            new Date(violation.tanggal || violation.date).toLocaleDateString('id-ID', {
                              day: '2-digit', month: 'short', year: 'numeric'
                            }) : '-'}
                        </td>
                        <td className="py-4 px-6">
                          <Badge 
                            className="bg-yellow-100 text-yellow-700"
                          >
                            Pending
                          </Badge>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <button onClick={() => {
                              setSelectedViolation(violation);
                              setIsAddModalOpen(true);   // pakai modal yang sama
                                                        // isViewMode akan diatur di state
                            }}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                            <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteViolation(violation.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" 
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {filteredViolations.length > 0 && (
              <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50">
                <p className="text-sm text-gray-600">
                  Menampilkan {filteredViolations.length} dari {violations.length} data
                </p>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" disabled>
                    Sebelumnya
                  </Button>
                  <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                    1
                  </Button>
                  <Button variant="outline" size="sm">
                    2
                  </Button>
                  <Button variant="outline" size="sm">
                    Selanjutnya
                  </Button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Modals */}
      <AddViolationModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleAddViolation}
      />

      <ViewViolationModal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        violation={selectedViolation}
      />
    </div>
  );
}

export default CreditPointManagement;
