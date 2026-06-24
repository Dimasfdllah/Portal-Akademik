import React from 'react';
import { useNavigate } from 'react-router';
import { Bell, LogOut, User } from 'lucide-react';

export function TopNavbar({ title }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm('Apakah Anda yakin ingin keluar?')) {
      // Hapus data login
      localStorage.removeItem('userRole');
      localStorage.removeItem('username');
      
      // Redirect ke halaman login
      navigate('/');
    }
  };
  
  return (
    <header className="bg-white border-b border-gray-200 h-16 fixed top-0 right-0 left-64 z-10">
      <div className="h-full px-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">{title}</h2>

        <div className="flex items-center gap-4">
        
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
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
      </div>
    </header>
  );
}