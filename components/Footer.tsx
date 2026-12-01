'use client';

import React from 'react';
import Link from 'next/link';
import { useMode } from './ModeContext';
import site from '@/content/site.json';

export default function Footer() {
  const { mode } = useMode();

  return (
    <footer
      className={`border-t bg-[#07090e] py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
        mode === 'developer' ? 'border-cyan-950/60' : 'border-amber-950/60'
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <Link href="/" className="text-lg font-bold text-white tracking-tight">
            {site.name}
          </Link>
          <p className="text-xs text-slate-500 font-mono mt-1">
            Dual-Identity Portfolio: SDE Candidate &amp; {site.brand} Video Post-Production
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
          <a
            href={site.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href={site.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={site.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            YouTube
          </a>
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Instagram
          </a>
          <a
            href={site.social.fiverr}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Fiverr
          </a>
          <Link href="/admin" className="hover:text-white transition-colors font-mono">
            /admin
          </Link>
        </div>

        <div className="text-xs text-slate-500 font-mono text-center md:text-right">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
