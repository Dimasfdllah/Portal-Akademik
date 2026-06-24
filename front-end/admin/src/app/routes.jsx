import { createBrowserRouter } from "react-router";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import CreditPointManagement from "./pages/CreditPointManagement";
import { StudentMasterData } from "./pages/StudentMasterData";
import { ReportingDashboard } from "./pages/ReportingDashboard";
import Dashboard from "./pages/Dashboard";
import { DataGuru } from "./pages/DataGuru";
import { DataKelas } from "./pages/DataKelas";
import { DataMapel } from "./pages/DataMapel";
import JenisPelanggaran from "./pages/JenisPelanggaran";
import { Absensi } from "./pages/Absensi";
import { NilaiAkademik } from "./pages/NilaiAkademik";
import { ManajemenUser } from "./pages/ManajemenUser";
import { ComingSoon } from "./pages/ComingSoon";
import ProtectedRoute from "./routes/protectedRoutes";

// Wrapper components for ComingSoon pages
const JenisPelanggaranPage = () => <JenisPelanggaran />;
const AbsensiPage = () => <Absensi />;
const NilaiAkademikPage = () => <NilaiAkademik />;

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute allowedRoles={["admin"]}>
        <Dashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: "/data-siswa",
    element: (
      <ProtectedRoute allowedRoles={["admin"]}>
        <StudentMasterData />
      </ProtectedRoute>
    ),
  },
  {
    path: "/data-guru",
    element: (
      <ProtectedRoute allowedRoles={["admin"]}>
        <DataGuru />
      </ProtectedRoute>
    ),
  },
  {
    path: "/data-kelas",
    element: (
      <ProtectedRoute allowedRoles={["admin"]}>
        <DataKelas />
      </ProtectedRoute>
    ),
  },
  {
    path: "/data-mapel",
    element: (
      <ProtectedRoute allowedRoles={["admin"]}>
        <DataMapel />
      </ProtectedRoute>
    ),
  },

  {
    path: "/jenis-pelanggaran",
    element: (
      <ProtectedRoute allowedRoles={["admin", "guru"]}>
        <JenisPelanggaran />
      </ProtectedRoute>
    ),
  },
  {
    path: "/kredit-poin",
    element: (
      <ProtectedRoute allowedRoles={["admin", "guru"]}>
        <CreditPointManagement />
      </ProtectedRoute>
    ),
  },
  {
    path: "/absensi",
    element: (
      <ProtectedRoute allowedRoles={["admin", "guru"]}>
        <Absensi />
      </ProtectedRoute>
    ),
  },
  {
    path: "/nilai-akademik",
    element: (
      <ProtectedRoute allowedRoles={["admin", "guru"]}>
        <NilaiAkademik />
      </ProtectedRoute>
    ),
  },
  {
    path: "/laporan",
    element: (
      <ProtectedRoute allowedRoles={["admin"]}>
        <ReportingDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: "/manajemen-user",
    element: (
      <ProtectedRoute allowedRoles={["admin"]}>
        <ManajemenUser />
      </ProtectedRoute>
    ),
  },
  {
    path: "/lupa-password",
    element: (
      <ProtectedRoute allowedRoles={["admin", "guru"]}>
        <ForgotPassword />
      </ProtectedRoute>
    ),
  },
]);
