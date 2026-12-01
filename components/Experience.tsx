'use client';

import React from 'react';
import { useMode } from './ModeContext';
import experienceData from '@/content/experience.json';

export default function Experience() {
  const { mode } = useMode();

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
          <span
            className={`w-2 h-2 rounded-full ${
              mode === 'developer' ? 'bg-cyan-400' : 'bg-amber-400'
            }`}
          />
          Background &amp; Milestones
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Education &amp; Leadership
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Education Timeline (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="text-sm font-mono font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <span>🎓</span> Academic Qualifications
          </h3>

          <div className="space-y-4">
            {experienceData.education.map((edu, idx) => (
              <div
                key={idx}
                className="glass-card p-6 border-slate-800 hover:border-slate-700 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <h4 className="text-lg font-bold text-white">{edu.institution}</h4>
                  <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800 text-cyan-400 font-semibold border border-slate-700 w-fit">
                    {edu.period}
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-300">{edu.degree}</p>
                <p className="text-sm font-mono text-cyan-400 font-semibold mt-1">
                  Grade / Score: {edu.score}
                </p>
                {edu.details && (
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">{edu.details}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Certifications & Academic Milestones (5 cols) */}
        <div className="lg:col-span-5 space-y-8">
          {/* Certifications */}
          <div className="space-y-4">
            <h3 className="text-sm font-mono font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <span>📜</span> Professional Certifications
            </h3>
            <div className="space-y-3">
              {experienceData.certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="glass-card p-5 border-slate-800 flex items-center justify-between gap-4"
                >
                  <div>
                    <h5 className="text-sm font-bold text-white">{cert.title}</h5>
                    <p className="text-xs text-slate-400 mt-0.5">{cert.issuer}</p>
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 font-semibold">
                    Verified
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Leadership Summary card */}
          <div className="glass-card p-5 border-slate-800">
            <h3 className="text-sm font-mono font-semibold uppercase tracking-wider text-cyan-400 mb-2 flex items-center gap-2">
              <span>🏛️</span> Active Leadership
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Serving in executive roles across student affairs, media production, and technical community building at Don Bosco Institute of Technology.
            </p>
            <a
              href="#leadership"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 mt-3 font-semibold"
            >
              <span>View Leadership Timeline</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
