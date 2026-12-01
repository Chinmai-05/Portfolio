'use client';

import React from 'react';
import { useMode } from '@/components/ModeContext';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import ProjectsGrid from '@/components/ProjectsGrid';
import Leadership from '@/components/Leadership';
import VideoGallery from '@/components/VideoGallery';
import Experience from '@/components/Experience';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export default function HomePage() {
  const { mode } = useMode();

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        mode === 'developer' ? 'bg-[#0a0d14]' : 'bg-[#0d0a0b]'
      }`}
    >
      <Header />
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Mode-Specific Primary Showcase */}
        {mode === 'developer' ? (
          <>
            <ProjectsGrid />
            <Skills />
            <Leadership />
            <Experience />
            <About />
          </>
        ) : (
          <>
            <VideoGallery />
            <Skills />
            <About />
            <Experience />
          </>
        )}

        {/* Contact Form */}
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
