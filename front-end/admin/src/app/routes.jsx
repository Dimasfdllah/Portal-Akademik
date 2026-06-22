import { createBrowserRouter } from 'react-router';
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
const PengaturanPage = () => <ComingSoon title="Pengaturan" activeMenu="Pengaturan" />;

export const router = createBrowserRouter([
  {
    path: '/',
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
    path: '/pengaturan',
    Component: PengaturanPage,
  },
]);
