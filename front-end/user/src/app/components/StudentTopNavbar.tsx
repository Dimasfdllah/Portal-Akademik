import { Bell, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Badge } from './ui/badge';

interface StudentTopNavbarProps {
  title: string;
  studentName?: string;
}


export function StudentTopNavbar({ title, studentName = 'Ahmad Santoso' }: StudentTopNavbarProps) {
  const navigate = useNavigate();

  
  const handleLogout = () => {
    if (window.confirm('Apakah Anda yakin ingin keluar?')) {
      // Hapus data login
      localStorage.removeItem('userRole');
      localStorage.removeItem('username');
      
      // Redirect ke halaman login
      window.location.href = 'http://localhost:5173';
    }
  };
  
  return (
    <header className="h-16 bg-white border-b border-gray-200 fixed top-0 right-0 left-64 z-10">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Title Section */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
          <p className="text-sm text-gray-500">Selamat datang kembali, {studentName}</p>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">

          {/* Logout Button */}
          <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors text-sm font-medium"
              title="Keluar"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
        </div>
      </div>
    </header>
  );
}
