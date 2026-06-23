import { StudentSidebar } from '../../components/StudentSidebar';
import { StudentTopNavbar } from '../../components/StudentTopNavbar';
import { Card } from '../../components/ui/card';
import { Construction } from 'lucide-react';

interface ComingSoonStudentProps {
  title: string;
  activeMenu: string;
}

export function ComingSoonStudent({ title, activeMenu }: ComingSoonStudentProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <StudentSidebar activeMenu={activeMenu} />
      <div className="ml-64">
        <StudentTopNavbar title={title} />
        <main className="pt-16 p-6">
          <Card className="p-12 shadow-sm text-center">
            <div className="max-w-md mx-auto">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Construction className="w-10 h-10 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Segera Hadir</h2>
              <p className="text-gray-600 mb-2">
                Halaman <span className="font-semibold">{title}</span> sedang dalam pengembangan.
              </p>
              <p className="text-sm text-gray-500">
                Fitur ini akan segera tersedia untuk membantu aktivitas akademik Anda.
              </p>
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
}
