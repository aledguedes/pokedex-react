import { Footer } from '../../components/Footer/Footer';
import { Header } from '../../components/Header/Header';
import { Outlet } from 'react-router';

export function MainLayout() {
  return (
    <div className="min-h-dvh flex flex-col">
      <Header />

      <main className="flex-1 w-full py-12 bg-surface">
        <div className="max-w-7xl mx-auto px-margin">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}
