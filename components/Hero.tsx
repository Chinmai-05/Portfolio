'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMode } from './ModeContext';
import ModeSwitcher from './ModeSwitcher';
import site from '@/content/site.json';

export default function Hero() {
  const { mode } = useMode();

  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 py-16 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none -z-10 flex items-center justify-center">
        {mode === 'developer' ? (
          <div className="w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-cyan-600/20 via-blue-700/10 to-transparent blur-[120px] transition-all duration-700" />
        ) : (
          <div className="w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-amber-600/20 via-pink-700/15 to-transparent blur-[120px] transition-all duration-700" />
        )}
      </div>

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b0f_1px,transparent_1px),linear-gradient(to_bottom,#1e293b0f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      {/* Inline Mobile Mode Switcher */}
      <div className="lg:hidden mb-8">
        <ModeSwitcher />
      </div>

      {/* Identity Badge */}
      <motion.div
        key={mode}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-6"
      >
        {mode === 'developer' ? (
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-cyan-950/60 border border-cyan-800/60 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Software Developer & SDE Candidate
          </span>
        ) : (
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-amber-950/60 border border-amber-800/60 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.15)]">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            Brand: Shny Fx • Video Editor & VFX
          </span>
        )}
      </motion.div>

      {/* Hero Headline */}
      <motion.h1
        key={`headline-${mode}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white max-w-4xl"
      >
        Hi, I&apos;m{' '}
        <span
          className={
            mode === 'developer'
              ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500'
              : 'text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-300 to-pink-500'
          }
        >
          {site.name}
        </span>
      </motion.h1>

      {/* Rotating Subtitle / Tagline per mode */}
      <AnimatePresence mode="wait">
        <motion.p
          key={`tagline-${mode}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed"
        >
          {mode === 'developer' ? site.taglines.developer : site.taglines.editor}
        </motion.p>
      </AnimatePresence>

      {/* Call To Actions */}
      <motion.div
        key={`cta-${mode}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        {mode === 'developer' ? (
          <>
            <a
              href="#projects"
              className="btn-primary bg-cyan-600 hover:bg-cyan-500 text-white shadow-cyan-950/50 px-6 py-3 text-base"
            >
              View Projects
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-6 py-3 text-base"
            >
              <svg className="w-4 h-4 mr-1 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Resume
            </a>
            <a
              href={site.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-6 py-3 text-base"
            >
              <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub
            </a>
          </>
        ) : (
          <>
            <a
              href="#showreel"
              className="btn-primary bg-gradient-to-r from-amber-500 to-pink-500 hover:from-amber-400 hover:to-pink-400 text-white shadow-amber-950/50 px-6 py-3 text-base"
            >
              <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              Watch Showreel
            </a>
            <a
              href={site.social.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-6 py-3 text-base"
            >
              Hire me on Fiverr
            </a>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-6 py-3 text-base"
            >
              Instagram (@shny.fx)
            </a>
          </>
        )}
      </motion.div>

      {/* Developer Hero Highlights / Stats Section */}
      {mode === 'developer' && (
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-14 w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
        >
          <div className="glass-card p-4 sm:p-5 border-slate-800/90 text-center hover:border-cyan-500/40 transition-colors">
            <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400 font-mono">
              8.88
            </div>
            <div className="text-[11px] sm:text-xs text-slate-400 uppercase tracking-wider font-semibold mt-1">
              VTU CGPA
            </div>
          </div>

          <div className="glass-card p-4 sm:p-5 border-slate-800/90 text-center hover:border-cyan-500/40 transition-colors">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
              4
            </div>
            <div className="text-[11px] sm:text-xs text-slate-400 uppercase tracking-wider font-semibold mt-1">
              Projects
            </div>
          </div>

          <div className="glass-card p-4 sm:p-5 border-slate-800/90 text-center hover:border-cyan-500/40 transition-colors">
            <div className="text-xl sm:text-2xl font-extrabold text-cyan-300 font-mono">
              2023–2027
            </div>
            <div className="text-[11px] sm:text-xs text-slate-400 uppercase tracking-wider font-semibold mt-1">
              B.E. Computer Science
            </div>
          </div>

          <div className="glass-card p-4 sm:p-5 border-slate-800/90 text-center hover:border-cyan-500/40 transition-colors">
            <div className="text-xl sm:text-2xl font-extrabold text-amber-400 font-mono">
              Active
            </div>
            <div className="text-[11px] sm:text-xs text-slate-400 uppercase tracking-wider font-semibold mt-1">
              Leadership Experience
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
}
