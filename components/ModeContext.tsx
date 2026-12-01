'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import site from '@/content/site.json';

export type PortfolioMode = 'developer' | 'editor';

interface ModeContextType {
  mode: PortfolioMode;
  setMode: (mode: PortfolioMode) => void;
  toggleMode: () => void;
  isMounted: boolean;
}

const ModeContext = createContext<ModeContextType>({
  mode: 'developer',
  setMode: () => {},
  toggleMode: () => {},
  isMounted: false,
});

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<PortfolioMode>('developer');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    // 1. Check URL parameters and hash first
    let initialMode: PortfolioMode = 'developer';
    if (typeof window !== 'undefined') {
      const search = window.location.search;
      const hash = window.location.hash.toLowerCase();
      const params = new URLSearchParams(search);
      const modeParam = params.get('mode')?.toLowerCase();

      if (modeParam === 'editor' || hash === '#editor') {
        initialMode = 'editor';
      } else if (modeParam === 'developer' || hash === '#developer') {
        initialMode = 'developer';
      } else {
        // 2. Check localStorage
        const stored = localStorage.getItem('portfolio_mode');
        if (stored === 'editor' || stored === 'developer') {
          initialMode = stored;
        }
      }

      setModeState(initialMode);
      updateDocument(initialMode);
    }
  }, []);

  const updateDocument = (newMode: PortfolioMode) => {
    if (typeof window === 'undefined') return;

    // Update document title dynamically
    if (newMode === 'developer') {
      document.title = `${site.name} | Software Developer`;
      document.documentElement.classList.remove('mode-editor');
      document.documentElement.classList.add('mode-developer');
    } else {
      document.title = `${site.name} | ${site.brand} - Video Editor`;
      document.documentElement.classList.remove('mode-developer');
      document.documentElement.classList.add('mode-editor');
    }

    // Update URL query string with history.replaceState (clean, no reloads, no loops)
    const url = new URL(window.location.href);
    url.searchParams.set('mode', newMode);
    window.history.replaceState({}, '', url.toString());

    // Save choice to localStorage
    try {
      localStorage.setItem('portfolio_mode', newMode);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  const setMode = (newMode: PortfolioMode) => {
    if (newMode === mode) return;
    setModeState(newMode);
    updateDocument(newMode);
  };

  const toggleMode = () => {
    const nextMode = mode === 'developer' ? 'editor' : 'developer';
    setMode(nextMode);
  };

  return (
    <ModeContext.Provider value={{ mode, setMode, toggleMode, isMounted }}>
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  const context = useContext(ModeContext);
  if (!context) {
    throw new Error('useMode must be used within a ModeProvider');
  }
  return context;
}

export default ModeProvider;
