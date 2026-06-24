import { createBrowserRouter } from 'react-router';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import CreditPointManagement from './pages/CreditPointManagement';
import { StudentMasterData } from './pages/StudentMasterData';
import { ReportingDashboard } from './pages/ReportingDashboard';
import Dashboard from './pages/Dashboard';
import { DataGuru } from './pages/DataGuru';
import { DataKelas } from './pages/DataKelas';
import { DataMapel } from './pages/DataMapel';
import JenisPelanggaran from './pages/JenisPelanggaran';
import { Absensi } from './pages/Absensi';
import { NilaiAkademik } from './pages/NilaiAkademik';
import { ManajemenUser } from './pages/ManajemenUser';
import { ComingSoon } from './pages/ComingSoon';

// Wrapper components for ComingSoon pages
const JenisPelanggaranPage = () => <JenisPelanggaran/>;
const AbsensiPage = () => <Absensi/>;
const NilaiAkademikPage = () => <NilaiAkademik/>;

export const router = createBrowserRouter([
    {
  path: '/',
  Component: Login,
  },
  {
    path: '/admin',
    Component: Dashboard,
  },
  {
    path: '/data-siswa',
    Component: StudentMasterData,
  },
  {
    path: '/data-guru',
    Component: DataGuru,
  },
  {
    path: '/data-kelas',
    Component: DataKelas,
  },
  {
    path: '/data-mapel',
    Component: DataMapel,
  },

  {
    path: '/jenis-pelanggaran',
    Component: JenisPelanggaran,
  },
  {
    path: '/kredit-poin',
    Component: CreditPointManagement,
  },
  {
    path: '/absensi',
    Component: Absensi,
  },
  {
    path: '/nilai-akademik',
    Component: NilaiAkademik,
  },
  {
    path: '/laporan',
    Component: ReportingDashboard,
  },
  {
    path: '/manajemen-user',
    Component: ManajemenUser,
  },
  {
  path: '/lupa-password',
  Component: ForgotPassword,
},
]);
