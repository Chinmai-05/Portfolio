'use client';

import React, { useState } from 'react';
import { useMode } from './ModeContext';
import skillsData from '@/content/skills.json';

export default function Skills() {
  const { mode } = useMode();
  const [showAll, setShowAll] = useState(false);

  const devCategories = [
    { title: 'Languages', items: skillsData.developer.languages, badgeColor: 'bg-cyan-950/60 text-cyan-300 border-cyan-800/60' },
    { title: 'Frameworks & ML', items: skillsData.developer.frameworks, badgeColor: 'bg-blue-950/60 text-blue-300 border-blue-800/60' },
    { title: 'Developer Tools & APIs', items: skillsData.developer.tools, badgeColor: 'bg-sky-950/60 text-sky-300 border-sky-800/60' },
    { title: 'Core Computer Science', items: skillsData.developer.core, badgeColor: 'bg-indigo-950/60 text-indigo-300 border-indigo-800/60' },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header with Title and Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
            <span
              className={`w-2 h-2 rounded-full ${
                mode === 'developer' ? 'bg-cyan-400' : 'bg-amber-400'
              }`}
            />
            Technical & Creative Toolkit
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills &amp; Capabilities
          </h2>
        </div>

        {/* View Toggle */}
        <button
          onClick={() => setShowAll(!showAll)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono font-medium bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 border border-slate-700 transition-colors w-fit"
        >
          <span>{showAll ? 'Show Mode Skills Only' : 'View All Skills (Both Profiles)'}</span>
          <svg
            className={`w-4 h-4 transition-transform duration-200 ${showAll ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Developer Skills Section */}
      {(mode === 'developer' || showAll) && (
        <div className="mb-12">
          {showAll && (
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-mono font-semibold uppercase text-cyan-400">
                {'// Developer Skills (CS & Engineering)'}
              </span>
              <div className="flex-1 h-[1px] bg-cyan-900/40" />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {devCategories.map((cat) => (
              <div
                key={cat.title}
                className="glass-card p-6 border-slate-800/90 hover:border-cyan-500/40 transition-colors duration-300"
              >
                <h3 className="text-sm font-mono font-semibold text-slate-300 uppercase tracking-wider mb-4">
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className={`text-xs px-2.5 py-1 rounded-md border font-medium ${cat.badgeColor}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Editor Skills Section */}
      {(mode === 'editor' || showAll) && (
        <div>
          {showAll && (
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-mono font-semibold uppercase text-amber-400">
                {'// Video Editing & Motion Graphics Toolkit'}
              </span>
              <div className="flex-1 h-[1px] bg-amber-900/40" />
            </div>
          )}

          <div className="glass-card p-8 border-slate-800 hover:border-amber-500/40 transition-colors duration-300">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <h3 className="text-base font-mono font-semibold text-slate-200 uppercase tracking-wider">
                Post-Production &amp; Creative Disciplines
              </h3>
              {skillsData.editorNote && (
                <span className="text-xs text-slate-400 italic font-sans">
                  {skillsData.editorNote}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              {skillsData.editor.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 rounded-lg text-sm font-medium bg-amber-950/50 border border-amber-800/60 text-amber-300 hover:border-amber-400/80 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
