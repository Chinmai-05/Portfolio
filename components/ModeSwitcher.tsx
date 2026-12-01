'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useMode } from './ModeContext';

export default function ModeSwitcher() {
  const { mode, setMode } = useMode();

  return (
    <div className="relative inline-flex items-center p-1.5 rounded-full bg-slate-900/90 border border-slate-800 shadow-2xl backdrop-blur-xl">
      {/* Developer Tab */}
      <button
        onClick={() => setMode('developer')}
        className={`relative z-10 flex items-center gap-2 px-5 py-2 text-xs md:text-sm font-semibold rounded-full transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
          mode === 'developer' ? 'text-cyan-100' : 'text-slate-400 hover:text-slate-200'
        }`}
        aria-pressed={mode === 'developer'}
        aria-label="Switch to Developer Mode"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          />
        </svg>
        <span>Developer</span>
      </button>

      {/* Editor Tab */}
      <button
        onClick={() => setMode('editor')}
        className={`relative z-10 flex items-center gap-2 px-5 py-2 text-xs md:text-sm font-semibold rounded-full transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
          mode === 'editor' ? 'text-amber-100' : 'text-slate-400 hover:text-slate-200'
        }`}
        aria-pressed={mode === 'editor'}
        aria-label="Switch to Editor Mode"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
        <span>Editor (Shny Fx)</span>
      </button>

      {/* Animated Active Pill Indicator */}
      {mode === 'developer' ? (
        <motion.div
          layoutId="active-mode-pill"
          className="absolute inset-y-1.5 left-1.5 w-[calc(50%-6px)] rounded-full bg-gradient-to-r from-cyan-600/80 to-blue-600/80 shadow-[0_0_20px_rgba(6,182,212,0.4)] border border-cyan-400/30"
          transition={{ type: 'spring', stiffness: 450, damping: 35 }}
        />
      ) : (
        <motion.div
          layoutId="active-mode-pill"
          className="absolute inset-y-1.5 right-1.5 w-[calc(50%-6px)] rounded-full bg-gradient-to-r from-amber-600/80 to-pink-600/80 shadow-[0_0_20px_rgba(245,158,11,0.4)] border border-amber-400/30"
          transition={{ type: 'spring', stiffness: 450, damping: 35 }}
        />
      )}
    </div>
  );
}
