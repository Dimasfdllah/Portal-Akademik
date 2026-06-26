import { createBrowserRouter, Navigate } from "react-router";
import { StudentDashboard } from "./pages/student/StudentDashboard";
import { StudentCreditPoints } from "./pages/student/StudentCreditPoints";
import { StudentProfile } from "./pages/student/StudentProfile";
import Absensi from "./pages/Absensi";
import NilaiAkademik from "./pages/NilaiAkademik";
import { ComingSoonStudent } from "./pages/student/ComingSoonStudent";
import ProtectedRoute from "./routes/protectedRoutes";
import Login from "./pages/Login";

const StudentJadwalPage = () => (
  <ComingSoonStudent title="Jadwal Pelajaran" activeMenu="Jadwal Pelajaran" />
);
const StudentPengumumanPage = () => (
  <ComingSoonStudent title="Pengumuman" activeMenu="Pengumuman" />
);

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/dashboard-siswa",
    element: (
      <ProtectedRoute allowedRoles={["siswa"]}>
        <StudentDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: "/kredit-poin",
    element: (
      <ProtectedRoute allowedRoles={["siswa"]}>
        <StudentCreditPoints />
      </ProtectedRoute>
    ),
  },
  {
    path: "/absensi",
    element: (
      <ProtectedRoute allowedRoles={["siswa"]}>
        <Absensi />
      </ProtectedRoute>
    ),
  },
  {
    path: "/nilai",
    element: (
      <ProtectedRoute allowedRoles={["siswa"]}>
        <NilaiAkademik />
      </ProtectedRoute>
    ),
  },
  {
    path: "/jadwal",
    element: <StudentJadwalPage />,
  },
  {
    path: "/pengumuman",
    element: <StudentPengumumanPage />,
  },
  {
    path: "/profil",
    element: (
      <ProtectedRoute allowedRoles={["siswa"]}>
        <StudentProfile />
      </ProtectedRoute>
    ),
  },
  // Redirects for old /student/* paths
  // {
  //   path: "/student",
  //   element: <Navigate to="/" replace />,
  // },
  // {
  //   path: "/student/kredit-poin",
  //   element: <Navigate to="/kredit-poin" replace />,
  // },
  // {
  //   path: "/student/absensi",
  //   element: <Navigate to="/absensi" replace />,
  // },
  // {
  //   path: "/student/nilai",
  //   element: <Navigate to="/nilai" replace />,
  // },
  // {
  //   path: "/student/jadwal",
  //   element: <Navigate to="/jadwal" replace />,
  // },
  // {
  //   path: "/student/pengumuman",
  //   element: <Navigate to="/pengumuman" replace />,
  // },
  // {
  //   path: "/student/profil",
  //   element: <Navigate to="/profil" replace />,
  // },
]);
