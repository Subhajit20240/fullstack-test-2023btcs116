import { useEffect, useState } from 'react';
import { AppProvider } from './context/AppContext.jsx';
import { Header, Footer } from './components/layout/Layout.jsx';
import RouterView from './router/RouterView.jsx';

export default function App() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'smooth';
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { root.style.scrollBehavior = prev; };
  }, []);

  return (
    <AppProvider>
      <div className="min-h-screen relative">
        <Header />
        <main>
          <RouterView />
        </main>
        <Footer />
      </div>
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-30 rounded-full bg-emerald-600 text-white shadow-lg hover:bg-emerald-700 transition-colors p-3"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>
        </button>
      )}
    </AppProvider>
  );
}
