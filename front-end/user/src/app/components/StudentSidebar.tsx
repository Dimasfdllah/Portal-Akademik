import { 
  LayoutDashboard, 
  Award,
  ClipboardList,
  FileText,
  Bell,
  User,
  BookOpen,
  School,
  LogOut
} from 'lucide-react';
import { Link } from 'react-router';

interface StudentSidebarProps {
  activeMenu?: string;
}

const studentMenuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Award, label: 'Kredit Poin Saya', path: '/kredit-poin' },
  { icon: ClipboardList, label: 'Absensi Saya', path: '/absensi' },
  { icon: FileText, label: 'Nilai Akademik', path: '/nilai' },
  { icon: BookOpen, label: 'Jadwal Pelajaran', path: '/jadwal' },
  { icon: Bell, label: 'Pengumuman', path: '/pengumuman' },
  { icon: User, label: 'Profil Saya', path: '/profil' },
];

export function StudentSidebar({ activeMenu = 'Dashboard' }: StudentSidebarProps) {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-screen fixed left-0 top-0 overflow-y-auto">
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <School className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-gray-900 text-sm">Portal Akademik</h1>
            <p className="text-xs text-gray-500">SMA Budi Murni 1</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="p-4">
        <ul className="space-y-1">
          {studentMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.label === activeMenu;
            return (
              <li key={item.label}>
                <Link
                  to={item.path}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                    ${isActive 
                      ? 'bg-blue-50 text-blue-600 font-medium' 
                      : 'text-gray-700 hover:bg-gray-50'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        
        {/* Logout Button */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <button
            onClick={() => window.location.reload()}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors w-full"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm">Keluar</span>
          </button>
        </div>
      </nav>

      {/* Student Info Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-gray-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-blue-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">Ahmad Santoso</p>
            <p className="text-xs text-gray-500">NIS: 2024001</p>
          </div>
        </div>
      </div>
    </aside>
  );
}