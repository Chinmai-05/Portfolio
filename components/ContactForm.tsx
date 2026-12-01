'use client';

import React, { useState } from 'react';
import { useMode } from './ModeContext';
import site from '@/content/site.json';
import contact from '@/content/contact.json';

export default function ContactForm() {
  const { mode } = useMode();
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() || '';
    if (!accessKey) {
      setStatus('error');
      setErrorMessage(
        'Contact form is not configured yet (missing NEXT_PUBLIC_WEB3FORMS_KEY). Please reach out via the social links on this page.'
      );
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject:
            formData.subject.trim() ||
            `Portfolio Inquiry (${mode === 'developer' ? 'Developer' : 'Editor / Shny Fx'})`,
          message: formData.message.trim(),
          from_mode: mode,
        }),
      });

      const resData = await response.json().catch(() => null);
      if (response.ok && resData?.success === true) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setErrorMessage(
          resData?.message ||
            `Failed to send message (HTTP ${response.status}). Please try again or reach out via socials.`
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage(
        'Network error while submitting the form. Please check your connection or connect via direct links.'
      );
    }
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Contact Info (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
            <span
              className={`w-2 h-2 rounded-full ${
                mode === 'developer' ? 'bg-cyan-400' : 'bg-amber-400'
              }`}
            />
            Get In Touch
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Let&apos;s build or create{' '}
            <span
              className={
                mode === 'developer'
                  ? 'text-cyan-400'
                  : 'text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-pink-500'
              }
            >
              something remarkable.
            </span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Whether you&apos;re looking for an SDE intern with strong ML &amp; distributed systems background, or want high-velocity video editing and motion graphics under the Shny Fx brand, my inbox is open.
          </p>

          {/* Direct Details */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <span className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 flex-shrink-0">
                📍
              </span>
              <span>{site.location}</span>
            </div>

            {contact.showPhone && site.phone && (
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <span className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 flex-shrink-0">
                  📞
                </span>
                <a href={`tel:${site.phone}`} className="hover:text-cyan-400 transition-colors">
                  {site.phone}
                </a>
              </div>
            )}
          </div>

          {/* Social Links Matrix */}
          <div className="pt-6">
            <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider mb-4 font-semibold">
              Connect Across Platforms
            </h4>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-mono transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={site.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-mono transition-colors"
              >
                GitHub
              </a>
              <a
                href={site.social.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-mono transition-colors"
              >
                LeetCode
              </a>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-mono transition-colors"
              >
                Instagram (@shny.fx)
              </a>
              <a
                href={site.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-mono transition-colors"
              >
                YouTube (@ShnyFx)
              </a>
              <a
                href={site.social.fiverr}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-mono transition-colors"
              >
                Fiverr Gig
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form (7 cols) */}
        <div className="lg:col-span-7 glass-card p-6 sm:p-10 border-slate-800">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-xs font-mono text-slate-300 mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Alex Rivers"
                  className="w-full px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white placeholder-slate-600 text-sm outline-none transition-all"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-mono text-slate-300 mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white placeholder-slate-600 text-sm outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-xs font-mono text-slate-300 mb-1.5">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder={mode === 'developer' ? 'Software Engineering Inquiry / Internship' : 'Video Editing Project / Client Commission'}
                className="w-full px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white placeholder-slate-600 text-sm outline-none transition-all"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-mono text-slate-300 mb-1.5">
                Message *
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me about your project, timeline, or opportunity..."
                className="w-full px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white placeholder-slate-600 text-sm outline-none transition-all resize-y"
              />
            </div>

            {status === 'success' && (
              <div
                role="status"
                aria-live="polite"
                className="p-4 rounded-lg bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs leading-relaxed"
              >
                🎉 Message sent! Thank you for reaching out. I will get back to you promptly.
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                className="p-4 rounded-lg bg-rose-950/60 border border-rose-800 text-rose-300 text-xs leading-relaxed"
              >
                ⚠️ {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className={`w-full py-3.5 rounded-lg font-semibold text-sm transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed ${
                mode === 'developer'
                  ? 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-950/40'
                  : 'bg-gradient-to-r from-amber-500 to-pink-500 hover:from-amber-400 hover:to-pink-400 text-white shadow-lg shadow-amber-950/40'
              }`}
            >
              {status === 'submitting' ? 'Transmitting Message...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
