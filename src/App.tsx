import { lazy, Suspense, useEffect, useState } from 'react';
import { StoreProvider } from './context/StoreContext';
import { AdminEditBar } from './components/AdminEditBar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { GnPansPage } from './pages/GnPansPage';
import { KitchenwarePage } from './pages/KitchenwarePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AboutPage } from './pages/AboutPage';
import { QuotePage } from './pages/QuotePage';
import { GuidesPage } from './pages/GuidesPage';
import type { ProductCategoryId } from './types/catalog';

const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);
const VirtualKitchenPage = lazy(() =>
  import('./pages/VirtualKitchenPage').then((m) => ({
    default: m.VirtualKitchenPage,
  }))
);

function normalizePath(pathname: string): string {
  const pathOnly = (pathname || '/').split('?')[0].split('#')[0];
  if (!pathOnly || pathOnly === '/') return '/';
  return pathOnly.replace(/\/+$/, '') || '/';
}

function RouterContent() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (targetPath: string) => {
    const normalized = normalizePath(targetPath);
    const fullCurrent = `${window.location.pathname}${window.location.search}`;
    if (targetPath !== fullCurrent) {
      window.history.pushState({}, '', targetPath);
      setCurrentPath(normalized);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const renderPage = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={navigate} />;
    }
    if (currentPath === '/products') {
      return <CategoryPage onNavigate={navigate} />;
    }
    if (currentPath === '/products/kitchenware-home-utility') {
      return <KitchenwarePage onNavigate={navigate} />;
    }
    if (currentPath === '/products/gn-pans') {
      return <GnPansPage onNavigate={navigate} />;
    }
    if (currentPath === '/products/commercial-kitchen-equipment') {
      const catId = currentPath.replace('/products/', '') as ProductCategoryId;
      return <CategoryPage categoryId={catId} onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/product/')) {
      const prodId = currentPath.replace('/product/', '');
      return <ProductDetailPage productId={prodId} onNavigate={navigate} />;
    }
    if (currentPath === '/guides') {
      return <GuidesPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/guides/')) {
      const slug = currentPath.replace('/guides/', '');
      return <GuidesPage slug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/virtual-kitchen') {
      return (
        <Suspense
          fallback={
            <div className="min-h-[70vh] bg-[#0B0B0C] text-white flex items-center justify-center px-4 py-20 text-center text-xs uppercase tracking-[0.12em]">
              Loading Virtual Commercial Kitchen...
            </div>
          }
        >
          <VirtualKitchenPage onNavigate={navigate} />
        </Suspense>
      );
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/quote' || currentPath === '/contact') {
      return <QuotePage onNavigate={navigate} />;
    }
    if (currentPath === '/admin') {
      return (
        <Suspense
          fallback={
            <div className="max-w-[1320px] mx-auto px-4 py-20 text-center text-xs uppercase tracking-[0.08em] text-[#292321]/70">
              Loading Management Console...
            </div>
          }
        >
          <AdminPage />
        </Suspense>
      );
    }
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#292321]">
      <AdminEditBar currentPath={currentPath} onNavigate={navigate} />
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <RouterContent />
    </StoreProvider>
  );
}
