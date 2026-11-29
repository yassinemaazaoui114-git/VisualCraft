import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import './index.css';
import { techniqueById } from './data';
import { SearchProvider } from './components/SearchPalette';
import { RAIL_W, SIDEBAR_W, Sidebar } from './components/Sidebar';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Button, ButtonLink, PageHeader } from './components/ui';
import { useUserData } from './lib/store';
import { Home } from './pages/Home';
import { Library } from './pages/Library';
import { TechniquePage } from './pages/Technique';
import { Favorites } from './pages/Favorites';
import { CollectionDetail, Collections } from './pages/Collections';
import { SearchPage } from './pages/SearchPage';
import { NotFound } from './pages/NotFound';

/** Sets the section accent and scroll position for each route. */
function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    const [, first, id] = pathname.split('/');
    const section = first === 'video' || (first === 't' && techniqueById[id]?.section === 'video') ? 'video' : 'frontend';
    document.documentElement.dataset.section = section;
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
}

/** Shown when a page throws while rendering. The sidebar stays usable. */
function PageError() {
  return (
    <div className="py-20">
      <PageHeader title="This page broke">Something went wrong while showing this page. Your saved data is safe. Reload to try again, or head back home.</PageHeader>
      <div className="flex flex-wrap gap-3">
        <Button variant="primary" onClick={() => window.location.reload()}>Reload</Button>
        <ButtonLink to="/">Go home</ButtonLink>
      </div>
    </div>
  );
}

function App() {
  const { pathname } = useLocation();
  const collapsed = useUserData((d) => d.sidebarCollapsed);
  return (
    <SearchProvider>
      <RouteEffects />
      <Sidebar />
      <main
        className="min-h-screen transition-[padding] duration-300 ease-out-soft motion-reduce:transition-none lg:pl-[var(--sidebar-w)]"
        style={{ ['--sidebar-w' as string]: `${collapsed ? RAIL_W : SIDEBAR_W}px` }}
      >
        <div className="mx-auto max-w-[1320px] px-5 pb-28 pt-10 sm:px-8 lg:px-14 lg:pt-14">
          {/* Keyed by path, so moving to another page gives it a fresh try. */}
          <ErrorBoundary key={pathname} fallback={<PageError />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/frontend" element={<Library section="frontend" />} />
              <Route path="/video" element={<Library section="video" />} />
              <Route path="/t/:id" element={<TechniquePage />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/collections/:id" element={<CollectionDetail />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </ErrorBoundary>
        </div>
      </main>
    </SearchProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
