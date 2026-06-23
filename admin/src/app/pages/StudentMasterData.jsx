import { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { TopNavbar } from '../components/TopNavbar';
import { AddStudentModal } from '../components/AddStudentModal';
import { Search, Filter, FileDown, Eye, Edit, Trash2, Plus, X, UserCheck, UserX } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useStudent } from '../../context/StudentContext';
 
export function StudentMasterData() {
  const { students, addStudent, updateStudent, deleteStudent } = useStudent();
 
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedGender, setSelectedGender] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');


 const handleAddStudent = (studentData) => {
  addStudent({
    nis: studentData.nis,
    name: studentData.name,
    gender: studentData.gender,
    class: studentData.class,
    status: 'Aktif',
    dateOfBirth: studentData.dateOfBirth,
    address: studentData.address,
    parentName: studentData.parentName,
    parentPhone: studentData.parentPhone,
    email: studentData.email,
    religion: studentData.religion,
    placeOfBirth: studentData.placeOfBirth,
  });

};

const handleDeleteStudent = (id) => {
  if (confirm('Apakah Anda yakin ingin menghapus data siswa ini?')) {
    deleteStudent(id);
  }
};
 

  const clearFilters = () => {
    setSelectedClass('');
    setSelectedGender('');
    setSelectedStatus('');
    setSearchTerm('');
  };

  // Filter students
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.nis.includes(searchTerm);
    const matchesClass = !selectedClass || student.class === selectedClass;
    const matchesGender = !selectedGender || student.gender === selectedGender;
    const matchesStatus = !selectedStatus || student.status === selectedStatus;
    
    return matchesSearch && matchesClass && matchesGender && matchesStatus;
  });

  const classes = Array.from(new Set(students.map(s => s.class))).sort();
  const hasActiveFilters = selectedClass || selectedGender || selectedStatus;

  // Statistics
  const activeStudents = students.filter(s => s.status === 'Aktif').length;
  const inactiveStudents = students.filter(s => s.status === 'Tidak Aktif').length;
  const studentsWithViolations = students.filter(s => s.totalPoints > 0).length;
  const criticalStudents = students.filter(s => s.totalPoints >= 100).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar activeMenu="Data Siswa" />
      
      <div className="ml-64">
        <TopNavbar title="Data Siswa" />
        
        <main className="pt-16 p-6">
          {/* Header */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Data Master Siswa</h1>
                <p className="text-gray-600">Kelola data induk siswa SMA Budi Murni 1 Medan</p>
              </div>
              <Button 
                onClick={() => setIsAddModalOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white gap-2"
              >
                <Plus className="w-5 h-5" />
                Tambah Siswa
              </Button>
            </div>

            {/* Filters */}
            <div className="space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cari nama siswa atau NIS..."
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

                {/* Gender Filter */}
                <div className="flex-1 min-w-[200px]">
                  <select
                    value={selectedGender}
                    onChange={(e) => setSelectedGender(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Semua Jenis Kelamin</option>
                    <option value="L">Laki-laki</option>
                    <option value="P">Perempuan</option>
                  </select>
                </div>

                {/* Status Filter */}
                <div className="flex-1 min-w-[200px]">
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Semua Status</option>
                    <option value="Aktif">Aktif</option>
                    <option value="Tidak Aktif">Tidak Aktif</option>
                  </select>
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

                {/* Export Button */}
                {/* <Button variant="outline" className="gap-2">
                  <FileDown className="w-4 h-4" />
                  Export
                </Button> */}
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
                  {selectedGender && (
                    <Badge variant="secondary" className="gap-1">
                      Jenis Kelamin: {selectedGender === 'L' ? 'Laki-laki' : 'Perempuan'}
                      <button onClick={() => setSelectedGender('')} className="ml-1 hover:bg-gray-300 rounded-full">
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  )}
                  {selectedStatus && (
                    <Badge variant="secondary" className="gap-1">
                      Status: {selectedStatus}
                      <button onClick={() => setSelectedStatus('')} className="ml-1 hover:bg-gray-300 rounded-full">
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Total Siswa</p>
                <UserCheck className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900">{students.length}</p>
              <p className="text-xs text-gray-500 mt-1">Seluruh data siswa</p>
            </div>
            
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Siswa Aktif</p>
                <UserCheck className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-3xl font-bold text-green-600">{activeStudents}</p>
              <p className="text-xs text-gray-500 mt-1">{((activeStudents/students.length)*100).toFixed(0)}% dari total</p>
            </div>
            
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Memiliki Pelanggaran</p>
                <UserX className="w-5 h-5 text-orange-600" />
              </div>
              <p className="text-3xl font-bold text-orange-600">{studentsWithViolations}</p>
              <p className="text-xs text-gray-500 mt-1">Poin &gt; 0</p>
            </div>
            
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Status Kritis</p>
                <UserX className="w-5 h-5 text-red-600" />
              </div>
              <p className="text-3xl font-bold text-red-600">{criticalStudents}</p>
              <p className="text-xs text-gray-500 mt-1">Poin ≥ 100</p>
            </div>
          </div>

          {/* Data Table */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">NIS</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Nama Lengkap</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Jenis Kelamin</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Kelas</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Status</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Total Poin</th>
                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-12 text-gray-500">
                        <div className="flex flex-col items-center gap-2">
                          <Filter className="w-12 h-12 text-gray-300" />
                          <p>Tidak ada data yang sesuai dengan filter</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredStudents.map((student) => (
                      <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-6">
                          <span className="font-mono font-medium text-gray-900">{student.nis}</span>
                        </td>
                        <td className="py-4 px-6">
                          <div>
                            <p className="font-medium text-gray-900">{student.name}</p>
                            <p className="text-xs text-gray-500">{student.email}</p>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <Badge variant="outline" className={student.gender === 'L' ? 'border-blue-300 text-blue-700' : 'border-pink-300 text-pink-700'}>
                            {student.gender === 'L' ? 'Laki-laki' : 'Perempuan'}
                          </Badge>
                        </td>
                        <td className="py-4 px-6 text-sm font-medium text-gray-900">{student.class}</td>
                        <td className="py-4 px-6">
                          <Badge 
                            className={student.status === 'Aktif' 
                              ? 'bg-green-100 text-green-700 hover:bg-green-100' 
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-100'
                            }
                          >
                            {student.status}
                          </Badge>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <span className={`font-bold text-lg ${
                              student.totalPoints >= 100 ? 'text-red-600' :
                              student.totalPoints >= 80 ? 'text-orange-600' :
                              student.totalPoints > 0 ? 'text-yellow-600' :
                              'text-green-600'
                            }`}>
                              {student.totalPoints}
                            </span>
                            <span className="text-xs text-gray-500">/ 100</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <button 
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" 
                              title="Lihat Detail"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button 
                              className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors" 
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteStudent(student.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" 
                              title="Hapus"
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
            {filteredStudents.length > 0 && (
              <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50">
                <p className="text-sm text-gray-600">
                  Menampilkan {filteredStudents.length} dari {students.length} data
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

      {/* Add Student Modal */}
      <AddStudentModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleAddStudent}
      />
    </div>
  );
}