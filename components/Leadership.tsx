'use client';

import React from 'react';
import experienceData from '@/content/experience.json';

export default function Leadership() {
  const leadershipData = experienceData.leadership;

  return (
    <section id="leadership" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Organizational Impact &amp; Community
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Leadership &amp; Extracurricular Activities
        </h2>
        <p className="mt-2 text-slate-400 text-sm sm:text-base max-w-2xl">
          Track record of executive management, institutional partnerships, technical workshop orchestration, and creative media leadership.
        </p>
      </div>

      <div className="space-y-8">
        {leadershipData.map((item, index) => {
          const hasProgression = item.roles && item.roles.length > 0;

          if (hasProgression) {
            // High-prominence card for Tridha Cultural Club with executive progression timeline
            return (
              <div
                key={index}
                className="relative rounded-3xl p-6 sm:p-10 overflow-hidden border border-cyan-800/50 bg-gradient-to-br from-slate-900/90 via-slate-900/50 to-slate-950/80 shadow-[0_0_35px_rgba(6,182,212,0.08)] backdrop-blur-md"
              >
                {/* Glow accent in top right */}
                <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-cyan-500/10 blur-[90px] pointer-events-none -z-10" />

                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-800/80">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="text-xl">🏛️</span>
                      <span className="text-xs font-mono font-semibold uppercase px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800/60">
                        Executive Board Experience
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                      {item.organization}
                    </h3>
                    {item.tagline && (
                      <p className="text-sm text-slate-400 mt-1 font-medium">
                        {item.tagline}
                      </p>
                    )}
                  </div>
                  <span className="text-xs font-mono px-3.5 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-cyan-300 font-semibold w-fit h-fit">
                    {item.period}
                  </span>
                </div>

                {/* Vertical Progression Timeline */}
                <div className="mt-8 pt-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-6 font-semibold flex items-center gap-2">
                    <span className="text-cyan-400">⚡</span> Leadership Promotion &amp; Role Progression
                  </div>

                  <div className="relative border-l-2 border-cyan-500/30 ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-8">
                    {item.roles?.map((role, rIdx) => {
                      const isCurrent = rIdx === 0;
                      return (
                        <div key={rIdx} className="relative group">
                          {/* Timeline Node Point */}
                          <div
                            className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 transition-transform duration-200 group-hover:scale-125 ${
                              isCurrent
                                ? 'bg-cyan-400 border-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.8)]'
                                : 'bg-slate-900 border-slate-600'
                            }`}
                          />

                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
                            <h4
                              className={`text-lg font-bold transition-colors ${
                                isCurrent
                                  ? 'text-cyan-300 group-hover:text-cyan-200'
                                  : 'text-white group-hover:text-slate-200'
                              }`}
                            >
                              {role.title}
                            </h4>
                            <span
                              className={`text-xs font-mono font-medium px-2.5 py-0.5 rounded w-fit ${
                                isCurrent
                                  ? 'bg-cyan-950/80 text-cyan-400 border border-cyan-800/60'
                                  : 'bg-slate-800 text-slate-400'
                              }`}
                            >
                              {role.period}
                            </span>
                          </div>

                          {role.description && (
                            <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
                              {role.description}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          }

          // AWS Student Builder Group Card
          return (
            <div
              key={index}
              className="glass-card p-6 sm:p-8 border-slate-800 hover:border-cyan-500/40 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">☁️</span>
                    <span className="text-xs font-mono font-semibold uppercase px-2 py-0.5 rounded-full bg-slate-800 text-amber-400 border border-slate-700">
                      Cloud &amp; Tech Community
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {item.organization}
                  </h3>
                  <div className="text-base font-semibold text-cyan-400 font-mono">
                    {item.role}
                  </div>
                </div>
                <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-300 font-semibold w-fit">
                  {item.period}
                </span>
              </div>

              {item.description && (
                <p className="text-sm text-slate-300 leading-relaxed mt-2 max-w-3xl">
                  {item.description}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
