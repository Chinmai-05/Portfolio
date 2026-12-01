/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import videosData from '@/content/videos.json';
import { VideoItem } from '@/src/lib/schemas';
import { FALLBACK_THUMBNAIL_SVG, resolveVideoThumbnail } from '@/src/lib/thumbnails';
import VideoPlayer, { parseVideoUrl } from './VideoPlayer';
import Lightbox from './Lightbox';

function VideoThumbnail({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setHasError(false);
    setIsLoaded(false);
  }, [src]);

  const activeSrc = hasError ? FALLBACK_THUMBNAIL_SVG : src;
  const isFallback = activeSrc === FALLBACK_THUMBNAIL_SVG;

  return (
    <div className="absolute inset-0 bg-slate-950 overflow-hidden">
      {!isFallback && !isLoaded && (
        <div className="absolute inset-0 bg-slate-900 animate-pulse" aria-hidden="true" />
      )}
      <img
        src={activeSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        onError={() => {
          if (!hasError) {
            setHasError(true);
            setIsLoaded(true);
          }
        }}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-95"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
    </div>
  );
}

export default function VideoGallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);

  const videos = videosData as VideoItem[];

  // Find featured showreel
  const showreelVideo = useMemo(() => {
    return videos.find((v) => v.featured || v.category === 'Showreel') || videos[0];
  }, [videos]);

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    videos.forEach((v) => {
      if (v.category) set.add(v.category);
    });
    return ['All', ...Array.from(set)];
  }, [videos]);

  // Filtered gallery items
  const filteredVideos = useMemo(() => {
    if (selectedCategory === 'All') return videos;
    return videos.filter((v) => v.category === selectedCategory);
  }, [videos, selectedCategory]);

  const activeVideo = activeVideoIndex !== null ? filteredVideos[activeVideoIndex] : null;

  const handleNext = () => {
    if (activeVideoIndex === null) return;
    setActiveVideoIndex((activeVideoIndex + 1) % filteredVideos.length);
  };

  const handlePrev = () => {
    if (activeVideoIndex === null) return;
    setActiveVideoIndex(
      (activeVideoIndex - 1 + filteredVideos.length) % filteredVideos.length
    );
  };

  return (
    <section id="videos" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Featured Showreel Section */}
      {showreelVideo && (
        <div id="showreel" className="mb-24">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 mb-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              Featured Mastercut
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Director&apos;s Showreel
            </h2>
            <p className="mt-2 text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
              A high-velocity showcase of pacing, visual rhythm, sound design, and color grading.
            </p>
          </div>

          <div className="max-w-4xl mx-auto glass-card-editor p-4 sm:p-6 rounded-3xl shadow-[0_0_50px_rgba(245,158,11,0.1)]">
            <VideoPlayer video={showreelVideo} autoPlay={false} />
          </div>
        </div>
      )}

      {/* Gallery Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 mb-2">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            Portfolio Archive
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Selected Video Work
          </h2>
          <p className="mt-1 text-slate-400 text-sm">
            Commercial edits, viral short-form reels, color grades, and motion graphics.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-amber-500 to-pink-500 text-white font-bold shadow-[0_0_12px_rgba(245,158,11,0.4)]'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Responsive Masonry / Adaptive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[auto]">
        {filteredVideos.map((video, idx) => {
          const isVertical = video.orientation === 'vertical';
          const parsed = parseVideoUrl(video.url);
          const thumbUrl = resolveVideoThumbnail(video.thumbnail, parsed.thumbnailUrl);

          return (
            <div
              key={video.id}
              onClick={() => setActiveVideoIndex(idx)}
              className={`group relative cursor-pointer rounded-2xl overflow-hidden bg-slate-900 border border-slate-800/90 hover:border-amber-500/60 transition-all duration-300 hover:shadow-[0_0_25px_rgba(245,158,11,0.2)] flex flex-col justify-end ${
                isVertical ? 'row-span-2 min-h-[440px]' : 'min-h-[260px]'
              }`}
            >
              {/* Thumbnail image (plain <img> for external compatibility) */}
              <VideoThumbnail src={thumbUrl} alt={video.title} />

              {/* Play Badge Icon */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-14 h-14 rounded-full bg-amber-500/90 text-slate-950 flex items-center justify-center shadow-2xl transform transition-transform duration-300 group-hover:scale-110">
                  <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              {/* Top Orientation/Category Tag */}
              <div className="absolute top-3 left-3 z-10 flex gap-2">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-amber-400 border border-amber-500/30">
                  {video.category}
                </span>
                {isVertical && (
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-pink-400 border border-pink-500/30">
                    9:16 Reel
                  </span>
                )}
              </div>

              {/* Bottom Card Content */}
              <div className="relative z-10 p-5">
                <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2">
                  {video.title}
                </h3>
                {video.client && (
                  <p className="text-xs text-slate-300 font-mono mt-1">
                    Client: {video.client}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Player Modal */}
      <Lightbox
        isOpen={activeVideo !== null}
        onClose={() => setActiveVideoIndex(null)}
        onNext={handleNext}
        onPrev={handlePrev}
        hasNext={activeVideoIndex !== null && activeVideoIndex < filteredVideos.length - 1}
        hasPrev={activeVideoIndex !== null && activeVideoIndex > 0}
      >
        {activeVideo && <VideoPlayer video={activeVideo} autoPlay={true} />}
      </Lightbox>
    </section>
  );
}
