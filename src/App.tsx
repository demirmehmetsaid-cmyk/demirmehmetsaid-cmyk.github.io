import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AboutView } from './components/AboutView';
import { AdhdQuickBrief } from './components/AdhdQuickBrief';
import { HomeView } from './components/HomeView';
import { MobileBottomNav, TopHeader } from './components/Navigation';
import { ProgramView } from './components/ProgramView';
import { TransportView } from './components/TransportView';
import { EVENT_INFO } from './data/eventData';
import { type AppTab, parseTabFromHash, tabToHash } from './utils/navigation';

const FAVORITES_STORAGE_KEY = 'sit-istanbul-2026-favorites';

function loadSavedFavorites(): Set<string> {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((item): item is string => typeof item === 'string'));
    }
  } catch {
    // Ignore storage read errors in restricted environments
  }
  return new Set();
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>(() =>
    parseTabFromHash(window.location.hash)
  );
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(() => loadSavedFavorites());
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveTab(parseTabFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        FAVORITES_STORAGE_KEY,
        JSON.stringify(Array.from(favoriteIds))
      );
    } catch {
      // Ignore storage write errors in restricted environments
    }
  }, [favoriteIds]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timeoutId = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
    return () => window.clearTimeout(timeoutId);
  }, [toastMessage]);

  const handleSelectTab = useCallback((tab: AppTab) => {
    setActiveTab(tab);
    const nextHash = tabToHash(tab);
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleFavorite = useCallback(
    (sessionId: string) => {
      setFavoriteIds((prev) => {
        const next = new Set(prev);
        if (next.has(sessionId)) {
          next.delete(sessionId);
          showToast('Oturum favorilerden çıkarıldı.');
        } else {
          next.add(sessionId);
          showToast('Oturum favorilerinize eklendi.');
        }
        return next;
      });
    },
    [showToast]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F4] text-[#0A0A0A]">
      <TopHeader
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        favoriteCount={favoriteIds.size}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-36 md:pb-20">
        {activeTab === 'ana-sayfa' ? (
          <HomeView onNavigate={handleSelectTab} favoriteCount={favoriteIds.size} />
        ) : null}

        {activeTab === 'program' ? (
          <ProgramView
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
            onShowToast={showToast}
          />
        ) : null}

        {activeTab === 'ulasim' ? <TransportView onShowToast={showToast} /> : null}

        {activeTab === 'hakkinda' ? <AboutView /> : null}
      </main>

      <footer className="border-t border-zinc-200 bg-white pb-20 md:pb-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-600 text-center sm:text-left">
          <p>
            {EVENT_INFO.title} · {EVENT_INFO.communityName}
          </p>
          <p>
            {EVENT_INFO.hallName} · {EVENT_INFO.venueShort}
          </p>
        </div>
      </footer>

      <MobileBottomNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        favoriteCount={favoriteIds.size}
      />

      {/* Floating Bottom-Right "I have ADHD" Quick-Brief CTA & Modal */}
      <AdhdQuickBrief onNavigate={handleSelectTab} />

      {/* Accessible Toast Notification (positioned cleanly above floating CTA) */}
      {toastMessage ? (
        <div
          role="status"
          aria-live="polite"
          data-testid="toast-notification"
          className="fixed left-4 right-4 sm:left-auto sm:right-6 bottom-[140px] md:bottom-20 z-50 flex justify-center sm:justify-end pointer-events-none"
        >
          <div className="pointer-events-auto inline-flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#0A0A0A] text-white text-sm font-medium shadow-lg border border-[#F5B700]/30 max-w-md">
            <CheckCircle2 className="w-4 h-4 text-[#F5B700] shrink-0" aria-hidden="true" />
            <span>{toastMessage}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
