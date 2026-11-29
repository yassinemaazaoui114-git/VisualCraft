import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import './index.css';
import { techniqueById } from './data';
import { SearchProvider } from './components/SearchPalette';
import { Sidebar } from './components/Sidebar';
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

function App() {
  return (
    <SearchProvider>
      <RouteEffects />
      <Sidebar />
      <main className="min-h-screen lg:pl-[272px]">
        <div className="mx-auto max-w-[1320px] px-5 pb-28 pt-10 sm:px-8 lg:px-14 lg:pt-14">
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
        </div>
      </main>
    </SearchProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
