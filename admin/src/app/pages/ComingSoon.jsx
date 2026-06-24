import { Sidebar } from '../components/Sidebar';
import { TopNavbar } from '../components/TopNavbar';
import { Construction } from 'lucide-react';

// interface ComingSoonProps {
//   title: string;
//   activeMenu: string;
// }

export function ComingSoon({ title, activeMenu }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar activeMenu={activeMenu} />
      
      <div className="ml-64">
        <TopNavbar title={title} />
        
        <main className="pt-16 p-6">
          <div className="flex items-center justify-center min-h-[calc(100vh-120px)]">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-blue-100 rounded-full mb-6">
                <Construction className="w-12 h-12 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">{title}</h2>
              <p className="text-gray-600 mb-2">Halaman ini sedang dalam pengembangan</p>
              <p className="text-sm text-gray-500">Fitur ini akan segera tersedia</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
