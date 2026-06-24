import {
  LayoutDashboard,
  Users,
  GraduationCap,
  School,
  BookOpen,
  AlertTriangle,
  Award,
  ClipboardList,
  FileText,
  UserCog,
} from "lucide-react";
import { Link } from "react-router";
import { AuthContext } from "../../context/authContext";
import { useContext } from "react";

export function Sidebar({ activeMenu = "Dashboard" }) {
  const user = JSON.parse(localStorage.getItem("user"));

  // console.log(user);

  const adminMenu = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: Users, label: "Data Siswa", path: "/data-siswa" },
    { icon: GraduationCap, label: "Data Guru", path: "/data-guru" },
    { icon: School, label: "Data Kelas", path: "/data-kelas" },
    { icon: BookOpen, label: "Data Mata Pelajaran", path: "/data-mapel" },
    {
      icon: AlertTriangle,
      label: "Data Jenis Pelanggaran",
      path: "/jenis-pelanggaran",
    },
    { icon: Award, label: "Kredit Poin", path: "/kredit-poin" },
    { icon: ClipboardList, label: "Absensi", path: "/absensi" },
    { icon: FileText, label: "Nilai Akademik", path: "/nilai-akademik" },
    { icon: UserCog, label: "Manajemen User", path: "/manajemen-user" },
  ];
  const guruMenu = [
    {
      icon: AlertTriangle,
      label: "Data Jenis Pelanggaran",
      path: "/jenis-pelanggaran",
    },
    { icon: Award, label: "Kredit Poin", path: "/kredit-poin" },
    { icon: ClipboardList, label: "Absensi", path: "/absensi" },
    { icon: FileText, label: "Nilai Akademik", path: "/nilai-akademik" },
  ];
  const menus = user?.role === "admin" ? adminMenu : guruMenu;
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
          {menus.map((item) => {
            const Icon = item.icon;
            const isActive = item.label === activeMenu;

            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`
            flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
            ${
              isActive
                ? "bg-blue-50 text-blue-600 font-medium"
                : "text-gray-700 hover:bg-gray-50"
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
      </nav>
    </aside>
  );
}
