'use client';

import React from 'react';
import { useMode } from './ModeContext';
import site from '@/content/site.json';

export default function About() {
  const { mode } = useMode();

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="relative rounded-3xl p-8 sm:p-12 overflow-hidden border border-slate-800 bg-slate-900/40 backdrop-blur-md">
        {/* Subtle accent highlight */}
        <div
          className={`absolute top-0 right-0 w-80 h-80 rounded-full blur-[100px] pointer-events-none -z-10 ${
            mode === 'developer' ? 'bg-cyan-600/10' : 'bg-amber-600/15'
          }`}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Main Story */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
              <span
                className={`w-2 h-2 rounded-full ${
                  mode === 'developer' ? 'bg-cyan-400' : 'bg-amber-400'
                }`}
              />
              About Me & Philosophy
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Engineering with code.{' '}
              <span
                className={
                  mode === 'developer'
                    ? 'text-cyan-400'
                    : 'text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-pink-500'
                }
              >
                Storytelling through visuals.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              I&apos;m a Computer Science undergraduate at{' '}
              <strong className="text-white font-semibold">Don Bosco Institute of Technology (VTU)</strong>{' '}
              with an <span className="text-cyan-400 font-semibold font-mono">8.88 CGPA</span>. My engineering
              curiosity drives me to build graph neural network architectures, robust ML pipelines, and
              responsive distributed web applications.
            </p>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              At the same time, under the creative banner of{' '}
              <strong className="text-amber-400 font-semibold">Shny Fx</strong>, I create freelance video edits,
              motion graphics, and high-energy short-form reels. As my YouTube bio puts it:{' '}
              <em className="text-slate-100 font-medium italic">&quot;Just a guy who makes edits for fun.&quot;</em>{' '}
              That fun has evolved into delivering polished, commercially viable post-production for creators and clients.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2 bg-slate-800/60 px-3 py-1.5 rounded-lg border border-slate-700/60">
                <span className="text-cyan-400">📍</span> {site.location}
              </div>
              <div className="flex items-center gap-2 bg-slate-800/60 px-3 py-1.5 rounded-lg border border-slate-700/60">
                <span className="text-amber-400">🎓</span> B.E. CSE (2023–2027)
              </div>
              <div className="flex items-center gap-2 bg-slate-800/60 px-3 py-1.5 rounded-lg border border-slate-700/60">
                <span className="text-pink-400">🎬</span> Brand: Shny Fx
              </div>
            </div>
          </div>

          {/* Quick Metrics / Bento Highlights */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="glass-card p-6 border-slate-800 bg-slate-900/60 text-center sm:text-left">
              <div className="text-3xl font-extrabold text-cyan-400 font-mono">8.88</div>
              <div className="text-xs text-slate-400 mt-1 uppercase font-semibold tracking-wider">
                VTU CGPA (Through 6th Sem)
              </div>
            </div>

            <div className="glass-card p-6 border-slate-800 bg-slate-900/60 text-center sm:text-left">
              <div className="text-3xl font-extrabold text-white font-mono">4</div>
              <div className="text-xs text-slate-400 mt-1 uppercase font-semibold tracking-wider">
                Software Projects
              </div>
            </div>

            <div className="glass-card p-6 border-slate-800 bg-slate-900/60 text-center sm:text-left">
              <div className="text-2xl font-extrabold text-cyan-300 font-mono">2023–2027</div>
              <div className="text-xs text-slate-400 mt-1 uppercase font-semibold tracking-wider">
                B.E. Computer Science
              </div>
            </div>

            <div className="glass-card p-6 border-slate-800 bg-slate-900/60 text-center sm:text-left">
              <div className="text-2xl font-extrabold text-amber-400 font-mono">Leadership</div>
              <div className="text-xs text-slate-400 mt-1 uppercase font-semibold tracking-wider">
                External Affairs &amp; Media
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
