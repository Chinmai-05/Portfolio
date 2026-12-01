'use client';

import React, { useState, useEffect } from 'react';
import { VideoItem } from '@/src/lib/schemas';

interface VideoPlayerProps {
  video: VideoItem;
  autoPlay?: boolean;
}

export function parseVideoUrl(url: string): {
  type: 'youtube' | 'vimeo' | 'drive' | 'instagram' | 'local' | 'unknown';
  embedUrl: string;
  thumbnailUrl: string;
} {
  if (!url || typeof url !== 'string') {
    return { type: 'unknown', embedUrl: '', thumbnailUrl: '' };
  }

  // 1. YouTube
  // Handles:
  // - https://www.youtube.com/watch?v=VIDEO_ID
  // - https://youtu.be/VIDEO_ID
  // - https://www.youtube.com/shorts/VIDEO_ID
  // - https://www.youtube.com/embed/VIDEO_ID
  const ytWatchMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  if (ytWatchMatch && ytWatchMatch[1]) {
    const videoId = ytWatchMatch[1];
    return {
      type: 'youtube',
      embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`,
      thumbnailUrl: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
    };
  }

  // 2. Vimeo
  // Handles: https://vimeo.com/VIDEO_ID
  const vimeoMatch = url.match(/vimeo\.com\/(?:channels\/(?:\w+\/)?|groups\/(?:[^\/]*)\/videos\/|album\/(?:\d+)\/video\/|video\/|)(\d+)/);
  if (vimeoMatch && vimeoMatch[1]) {
    const videoId = vimeoMatch[1];
    return {
      type: 'vimeo',
      embedUrl: `https://player.vimeo.com/video/${videoId}?autoplay=1`,
      thumbnailUrl: '',
    };
  }

  // 3. Google Drive
  // Handles: https://drive.google.com/file/d/FILE_ID/view?usp=sharing
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (driveMatch && driveMatch[1]) {
    const fileId = driveMatch[1];
    return {
      type: 'drive',
      embedUrl: `https://drive.google.com/file/d/${fileId}/preview`,
      thumbnailUrl: '',
    };
  }

  // 4. Instagram
  // Handles: https://www.instagram.com/reel/CODE/ or /p/CODE/
  if (url.includes('instagram.com/reel/') || url.includes('instagram.com/p/')) {
    return {
      type: 'instagram',
      embedUrl: url,
      thumbnailUrl: '',
    };
  }

  // 5. Local mp4 / webm
  if (url.endsWith('.mp4') || url.endsWith('.webm') || url.startsWith('/videos/')) {
    return {
      type: 'local',
      embedUrl: url,
      thumbnailUrl: '',
    };
  }

  return { type: 'unknown', embedUrl: '', thumbnailUrl: '' };
}

export default function VideoPlayer({ video, autoPlay = true }: VideoPlayerProps) {
  const [activeTab, setActiveTab] = useState<'current' | 'before' | 'after'>('current');
  const [instagramLoaded, setInstagramLoaded] = useState(false);

  const currentUrl =
    activeTab === 'before' && video.beforeUrl
      ? video.beforeUrl
      : activeTab === 'after' && video.afterUrl
      ? video.afterUrl
      : video.url;

  const parsed = parseVideoUrl(currentUrl);

  // Load Instagram embed script if needed
  useEffect(() => {
    if (parsed.type === 'instagram' && !instagramLoaded) {
      const script = document.createElement('script');
      script.src = 'https://www.instagram.com/embed.js';
      script.async = true;
      script.onload = () => {
        setInstagramLoaded(true);
        // @ts-expect-error Instagram global embed processor
        if (window.instgrm) {
          // @ts-expect-error Instagram global embed processor
          window.instgrm.Embeds.process();
        }
      };
      document.body.appendChild(script);
    }
  }, [parsed.type, instagramLoaded]);

  if (parsed.type === 'unknown') {
    console.warn(`[VideoPlayer] Unsupported or invalid video URL: "${currentUrl}"`);
    return (
      <div className="w-full aspect-video bg-slate-900 border border-slate-800 rounded-xl flex flex-col items-center justify-center p-6 text-center">
        <svg className="w-12 h-12 text-slate-500 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <p className="text-sm font-medium text-slate-300">Video preview unavailable</p>
        <p className="text-xs text-slate-500 mt-1">URL: {currentUrl || 'None specified'}</p>
        {currentUrl && (
          <a
            href={currentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-800 text-slate-200 hover:text-white border border-slate-700"
          >
            Open Source Directly
          </a>
        )}
      </div>
    );
  }

  const isVertical = video.orientation === 'vertical';

  return (
    <div className="w-full flex flex-col items-center">
      {/* Before/After Toggle Tabs (if present) */}
      {(video.beforeUrl || video.afterUrl) && (
        <div className="mb-4 inline-flex items-center p-1 rounded-lg bg-slate-900 border border-slate-800">
          <button
            onClick={() => setActiveTab('current')}
            className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-colors ${
              activeTab === 'current' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Final Edit
          </button>
          {video.beforeUrl && (
            <button
              onClick={() => setActiveTab('before')}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-colors ${
                activeTab === 'before' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Raw / Before
            </button>
          )}
          {video.afterUrl && (
            <button
              onClick={() => setActiveTab('after')}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-colors ${
                activeTab === 'after' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Color Graded / After
            </button>
          )}
        </div>
      )}

      {/* Video Viewport Container */}
      <div
        className={`relative w-full rounded-2xl overflow-hidden bg-black shadow-2xl border border-slate-800 flex items-center justify-center ${
          isVertical
            ? 'max-w-[420px] aspect-[9/16] h-[78vh] max-h-[720px]'
            : 'aspect-video max-h-[78vh]'
        }`}
      >
        {parsed.type === 'youtube' && (
          <iframe
            src={parsed.embedUrl}
            title={video.title}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        )}

        {parsed.type === 'vimeo' && (
          <iframe
            src={parsed.embedUrl}
            title={video.title}
            className="w-full h-full border-0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        )}

        {parsed.type === 'drive' && (
          <iframe
            src={parsed.embedUrl}
            title={video.title}
            className="w-full h-full border-0"
            allow="autoplay"
          />
        )}

        {parsed.type === 'instagram' && (
          <div className="w-full h-full overflow-y-auto flex flex-col items-center justify-center p-4 bg-slate-950 text-center">
            <blockquote
              className="instagram-media"
              data-instgrm-permalink={parsed.embedUrl}
              data-instgrm-version="14"
            >
              <a href={parsed.embedUrl} target="_blank" rel="noopener noreferrer">
                View on Instagram
              </a>
            </blockquote>
            <a
              href={parsed.embedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 px-4 py-2 text-xs font-semibold rounded-lg bg-gradient-to-r from-amber-500 to-pink-500 text-white"
            >
              Open on Instagram
            </a>
          </div>
        )}

        {parsed.type === 'local' && (
          <video
            src={parsed.embedUrl}
            controls
            autoPlay={autoPlay}
            playsInline
            className="w-full h-full object-contain"
          >
            Your browser does not support the video tag.
          </video>
        )}
      </div>

      {/* Video Details Info Below Player */}
      <div className="w-full mt-4 text-left max-w-3xl px-2">
        <h3 className="text-xl font-bold text-white mb-1">{video.title}</h3>
        {video.client && (
          <p className="text-xs font-mono text-amber-400 mb-2">Client: {video.client}</p>
        )}
        {video.description && (
          <p className="text-sm text-slate-300 leading-relaxed mb-3">{video.description}</p>
        )}
        {video.tools.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {video.tools.map((tool) => (
              <span
                key={tool}
                className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700"
              >
                {tool}
              </span>
            ))}
          </div>
        )}
        {video.testimonial && (
          <div className="mt-4 p-4 rounded-xl bg-amber-950/30 border border-amber-900/40">
            <p className="text-xs italic text-amber-200 mb-1">&quot;{video.testimonial.quote}&quot;</p>
            <p className="text-[11px] font-mono font-semibold text-amber-400">
              — {video.testimonial.author} ({video.testimonial.role})
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
