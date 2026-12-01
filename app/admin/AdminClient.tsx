'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ProjectItem, VideoItem } from '@/src/lib/schemas';

interface AdminClientProps {
  initialProjects: ProjectItem[];
  initialVideos: VideoItem[];
}

export default function AdminClient({ initialProjects, initialVideos }: AdminClientProps) {
  const [activeTab, setActiveTab] = useState<'projects' | 'videos'>('projects');
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [videos, setVideos] = useState<VideoItem[]>(initialVideos);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [projectForm, setProjectForm] = useState({
    title: '',
    year: new Date().getFullYear(),
    summary: '',
    highlights: '',
    tech: '',
    repoUrl: 'https://github.com/Chinmai-05',
    demoUrl: '',
    featured: false,
  });

  const [videoForm, setVideoForm] = useState({
    title: '',
    client: '',
    category: 'Reels/Shorts',
    url: '',
    thumbnail: '',
    orientation: 'vertical' as 'vertical' | 'horizontal',
    description: '',
    tools: 'Premiere Pro, After Effects',
    featured: false,
  });

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage('');

    const slug = projectForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'project';
    const newProject: ProjectItem = {
      id: `${slug}-${Date.now().toString(36)}`,
      title: projectForm.title,
      year: Number(projectForm.year),
      summary: projectForm.summary,
      highlights: projectForm.highlights.split(';').map((h) => h.trim()).filter(Boolean),
      tech: projectForm.tech.split(',').map((t) => t.trim()).filter(Boolean),
      repoUrl: projectForm.repoUrl,
      demoUrl: projectForm.demoUrl,
      images: [],
      featured: projectForm.featured,
    };

    try {
      const res = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'create', type: 'project', payload: newProject }),
      });
      const data = await res.json();
      if (res.ok) {
        setProjects([data.item, ...projects]);
        setStatusMessage('✅ Project successfully added and saved to content/projects.json!');
        setProjectForm({
          title: '',
          year: new Date().getFullYear(),
          summary: '',
          highlights: '',
          tech: '',
          repoUrl: 'https://github.com/Chinmai-05',
          demoUrl: '',
          featured: false,
        });
      } else {
        setStatusMessage(`❌ Error: ${data.error || 'Failed to save project'}`);
      }
    } catch {
      setStatusMessage('❌ Network error submitting project.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
      const res = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete', type: 'project', id }),
      });
      if (res.ok) {
        setProjects(projects.filter((p) => p.id !== id));
        setStatusMessage(`🗑️ Deleted project "${id}"`);
      }
    } catch {
      setStatusMessage('❌ Failed to delete project.');
    }
  };

  const handleCreateVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage('');

    const slug = videoForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'video';
    const newVideo: VideoItem = {
      id: `${slug}-${Date.now().toString(36)}`,
      title: videoForm.title,
      client: videoForm.client,
      category: videoForm.category,
      url: videoForm.url,
      thumbnail: videoForm.thumbnail,
      orientation: videoForm.orientation,
      description: videoForm.description,
      tools: videoForm.tools.split(',').map((t) => t.trim()).filter(Boolean),
      date: new Date().toISOString().split('T')[0],
      featured: videoForm.featured,
    };

    try {
      const res = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'create', type: 'video', payload: newVideo }),
      });
      const data = await res.json();
      if (res.ok) {
        setVideos([data.item, ...videos]);
        setStatusMessage('✅ Video successfully added and saved to content/videos.json!');
        setVideoForm({
          title: '',
          client: '',
          category: 'Reels/Shorts',
          url: '',
          thumbnail: '',
          orientation: 'vertical',
          description: '',
          tools: 'Premiere Pro, After Effects',
          featured: false,
        });
      } else {
        setStatusMessage(`❌ Error: ${data.error || 'Failed to save video'}`);
      }
    } catch {
      setStatusMessage('❌ Network error submitting video.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteVideo = async (id: string) => {
    if (!confirm('Are you sure you want to delete this video?')) return;
    try {
      const res = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete', type: 'video', id }),
      });
      if (res.ok) {
        setVideos(videos.filter((v) => v.id !== id));
        setStatusMessage(`🗑️ Deleted video "${id}"`);
      }
    } catch {
      setStatusMessage('❌ Failed to delete video.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0d14] text-slate-100 p-6 sm:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Development Environment Control
            </div>
            <h1 className="text-3xl font-extrabold text-white">Portfolio Content Manager</h1>
          </div>
          <Link
            href="/"
            className="btn-secondary text-xs font-mono px-4 py-2 w-fit"
          >
            ← Return to Portfolio
          </Link>
        </div>

        {/* Status Message */}
        {statusMessage && (
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-700 text-sm font-mono">
            {statusMessage}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-4 border-b border-slate-800 pb-2">
          <button
            onClick={() => setActiveTab('projects')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              activeTab === 'projects'
                ? 'bg-cyan-950 text-cyan-300 border border-cyan-800/80'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            💻 Projects ({projects.length})
          </button>
          <button
            onClick={() => setActiveTab('videos')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              activeTab === 'videos'
                ? 'bg-amber-950 text-amber-300 border border-amber-800/80'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🎬 Video Items ({videos.length})
          </button>
        </div>

        {/* Tab 1: Projects Management */}
        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Create Project Form */}
            <div className="lg:col-span-6 glass-card p-6 border-slate-800">
              <h2 className="text-lg font-bold text-white mb-4">Add New Software Project</h2>
              <form onSubmit={handleCreateProject} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Title *</label>
                  <input
                    type="text"
                    required
                    value={projectForm.title}
                    onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white focus:border-cyan-500 outline-none"
                    placeholder="e.g. Distributed Task Scheduler"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">Year</label>
                    <input
                      type="number"
                      required
                      value={projectForm.year}
                      onChange={(e) => setProjectForm({ ...projectForm, year: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white focus:border-cyan-500 outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-2 pt-6">
                    <input
                      type="checkbox"
                      id="pFeatured"
                      checked={projectForm.featured}
                      onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
                      className="rounded bg-slate-950 border-slate-800 text-cyan-500 focus:ring-0"
                    />
                    <label htmlFor="pFeatured" className="text-xs font-mono text-slate-300">
                      Featured Item
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Summary *</label>
                  <textarea
                    required
                    rows={2}
                    value={projectForm.summary}
                    onChange={(e) => setProjectForm({ ...projectForm, summary: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white focus:border-cyan-500 outline-none"
                    placeholder="Concise overview of architecture and impact"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Tech Stack (comma separated) *</label>
                  <input
                    type="text"
                    required
                    value={projectForm.tech}
                    onChange={(e) => setProjectForm({ ...projectForm, tech: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white focus:border-cyan-500 outline-none"
                    placeholder="Python, FastAPI, Docker, PyTorch"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Highlights (semicolon separated)</label>
                  <textarea
                    rows={2}
                    value={projectForm.highlights}
                    onChange={(e) => setProjectForm({ ...projectForm, highlights: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white focus:border-cyan-500 outline-none"
                    placeholder="99.9% uptime; 10x throughput with batching; Zero downtime deployment"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Repository URL</label>
                  <input
                    type="text"
                    value={projectForm.repoUrl}
                    onChange={(e) => setProjectForm({ ...projectForm, repoUrl: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white focus:border-cyan-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Live Demo URL</label>
                  <input
                    type="text"
                    value={projectForm.demoUrl}
                    onChange={(e) => setProjectForm({ ...projectForm, demoUrl: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white focus:border-cyan-500 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-sm transition-colors"
                >
                  {isSubmitting ? 'Saving Project...' : 'Add Project to content/projects.json'}
                </button>
              </form>
            </div>

            {/* Existing Projects List */}
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-lg font-bold text-white mb-4">Existing Projects</h2>
              <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-2">
                {projects.map((p) => (
                  <div key={p.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono text-cyan-400">{p.year}</span>
                        {p.featured && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300">
                            Featured
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-white">{p.title}</h4>
                      <p className="text-xs text-slate-400 line-clamp-2 mt-1">{p.summary}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteProject(p.id)}
                      className="p-1.5 rounded-md text-rose-400 hover:bg-rose-950/60 transition-colors"
                      title="Delete Project"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Videos Management */}
        {activeTab === 'videos' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Create Video Form */}
            <div className="lg:col-span-6 glass-card p-6 border-slate-800">
              <h2 className="text-lg font-bold text-white mb-4">Add Video Item</h2>
              <form onSubmit={handleCreateVideo} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Video URL *</label>
                  <input
                    type="text"
                    required
                    value={videoForm.url}
                    onChange={(e) => {
                      const url = e.target.value;
                      const isVert = url.includes('/shorts/') || url.includes('/reel/');
                      setVideoForm({
                        ...videoForm,
                        url,
                        orientation: isVert ? 'vertical' : videoForm.orientation,
                        category: isVert ? 'Reels/Shorts' : videoForm.category,
                      });
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white focus:border-amber-500 outline-none"
                    placeholder="https://www.youtube.com/watch?v=... or /shorts/..."
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Title *</label>
                  <input
                    type="text"
                    required
                    value={videoForm.title}
                    onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white focus:border-amber-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">Category</label>
                    <select
                      value={videoForm.category}
                      onChange={(e) => setVideoForm({ ...videoForm, category: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white focus:border-amber-500 outline-none"
                    >
                      <option value="Reels/Shorts">Reels/Shorts</option>
                      <option value="Client Work">Client Work</option>
                      <option value="Motion/VFX">Motion/VFX</option>
                      <option value="Long-form">Long-form</option>
                      <option value="Personal Edits">Personal Edits</option>
                      <option value="Showreel">Showreel</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">Orientation</label>
                    <select
                      value={videoForm.orientation}
                      onChange={(e) => setVideoForm({ ...videoForm, orientation: e.target.value as 'vertical' | 'horizontal' })}
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white focus:border-amber-500 outline-none"
                    >
                      <option value="vertical">Vertical (9:16)</option>
                      <option value="horizontal">Horizontal (16:9)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Client / Brand</label>
                  <input
                    type="text"
                    value={videoForm.client}
                    onChange={(e) => setVideoForm({ ...videoForm, client: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white focus:border-amber-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Tools Used (comma separated)</label>
                  <input
                    type="text"
                    value={videoForm.tools}
                    onChange={(e) => setVideoForm({ ...videoForm, tools: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white focus:border-amber-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={videoForm.description}
                    onChange={(e) => setVideoForm({ ...videoForm, description: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white focus:border-amber-500 outline-none"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="vFeatured"
                    checked={videoForm.featured}
                    onChange={(e) => setVideoForm({ ...videoForm, featured: e.target.checked })}
                    className="rounded bg-slate-950 border-slate-800 text-amber-500 focus:ring-0"
                  />
                  <label htmlFor="vFeatured" className="text-xs font-mono text-slate-300">
                    Feature in Showreel section
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 rounded-lg bg-gradient-to-r from-amber-500 to-pink-500 text-white font-semibold text-sm transition-opacity"
                >
                  {isSubmitting ? 'Saving Video...' : 'Add Video to content/videos.json'}
                </button>
              </form>
            </div>

            {/* Existing Videos List */}
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-lg font-bold text-white mb-4">Existing Videos</h2>
              <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-2">
                {videos.map((v) => (
                  <div key={v.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300">
                          {v.category}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          {v.orientation === 'vertical' ? '9:16' : '16:9'}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white">{v.title}</h4>
                      <p className="text-xs text-slate-500 font-mono truncate max-w-sm mt-1">{v.url}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteVideo(v.id)}
                      className="p-1.5 rounded-md text-rose-400 hover:bg-rose-950/60 transition-colors"
                      title="Delete Video"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
