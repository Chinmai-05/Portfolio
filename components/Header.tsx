'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useMode } from './ModeContext';
import ModeSwitcher from './ModeSwitcher';
import site from '@/content/site.json';

export default function Header() {
  const { mode } = useMode();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const devNav = [
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Leadership', href: '#leadership' },
    { name: 'Experience', href: '#experience' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const editorNav = [
    { name: 'Showreel', href: '#showreel' },
    { name: 'Video Work', href: '#videos' },
    { name: 'Skills', href: '#skills' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const currentNav = mode === 'developer' ? devNav : editorNav;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-[#0a0d14]/85 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg p-1"
        >
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg transition-all duration-300 ${
              mode === 'developer'
                ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                : 'bg-gradient-to-br from-amber-500 to-pink-600 text-white shadow-[0_0_15px_rgba(245,158,11,0.4)]'
            }`}
          >
            {mode === 'developer' ? 'CG' : 'SF'}
          </div>
          <div className="flex flex-col">
            <span className="font-bold tracking-tight text-white group-hover:text-cyan-400 transition-colors text-sm sm:text-base">
              {site.name}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              {mode === 'developer' ? 'Software Developer' : 'Shny Fx • Video Editor'}
            </span>
          </div>
        </Link>

        {/* Desktop Mode Switcher */}
        <div className="hidden lg:block">
          <ModeSwitcher />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {currentNav.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                mode === 'developer'
                  ? 'text-slate-300 hover:text-cyan-400'
                  : 'text-slate-300 hover:text-amber-400'
              }`}
            >
              {item.name}
            </a>
          ))}

          {mode === 'developer' ? (
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary bg-cyan-600 hover:bg-cyan-500 text-white shadow-cyan-950/40 text-xs py-2 px-3.5"
            >
              Resume
            </a>
          ) : (
            <a
              href={site.social.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary bg-gradient-to-r from-amber-500 to-pink-500 hover:from-amber-400 hover:to-pink-400 text-white text-xs py-2 px-3.5"
            >
              Hire on Fiverr
            </a>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-400 hover:text-white bg-slate-800/80 border border-slate-700"
            aria-label="Toggle mobile menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-[#0c101a] px-4 pt-4 pb-6 space-y-4">
          <div className="flex justify-center pb-2">
            <ModeSwitcher />
          </div>
          <div className="flex flex-col space-y-2">
            {currentNav.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800/60 hover:text-white"
              >
                {item.name}
              </a>
            ))}
            {mode === 'developer' ? (
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary bg-cyan-600 text-white text-center text-sm mt-2"
              >
                Download Resume
              </a>
            ) : (
              <a
                href={site.social.fiverr}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary bg-gradient-to-r from-amber-500 to-pink-500 text-white text-center text-sm mt-2"
              >
                Hire on Fiverr
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
