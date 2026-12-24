'use client';

import { useState, type ReactElement } from 'react';

import { motion } from 'framer-motion';
import { MapPin, Phone, FileDown } from 'lucide-react';
import { SectionHeader, GlassCard, SocialIcon } from '@/components/ui';
import { socialLinks, contactInfo } from '@/data';



const contactErrorHints: Record<string, string> = {
  mail_not_configured:
    'The contact form is temporarily unavailable. Please email me directly and I will get back to you soon.',
  smtp_auth_failed:
    'Mail server rejected the login. For Gmail: SMTP_USER must be the same Google account you created the App Password for; use the 16-character App Password as SMTP_PASS (no spaces).',
  smtp_connection_failed:
    'Could not connect to the mail server (blocked network or wrong host). Try another Wi‑Fi, disable VPN, or confirm port 587 is allowed.',
  smtp_tls_failed: 'A TLS/SSL error occurred while connecting to the mail server.',
  smtp_message_rejected:
    'The server rejected this email. Set SMTP_FROM to the same address as SMTP_USER (or a verified Send‑as alias in Gmail).',
  send_failed: 'The message could not be sent. Please try again or email directly.',
  missing_fields: 'Please fill in every field.',
  invalid_email: 'Please enter a valid email address.',
  message_too_long: 'Message is too long. Please shorten it.',
  invalid_json: 'Something went wrong sending the form. Please try again.'
};

function hintForContactError(code: string | undefined): string {
  if (code && contactErrorHints[code]) return contactErrorHints[code];
  return contactErrorHints.send_failed;
}

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorHint, setErrorHint] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorHint(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(formData)
      });

      let result: { ok?: boolean; error?: string; devHint?: string } = {};
      try {
        const text = await response.text();
        if (text) result = JSON.parse(text) as { ok?: boolean; error?: string; devHint?: string };
      } catch {
        setStatus('error');
        setErrorHint(hintForContactError(undefined));
        setTimeout(() => {
          setStatus('idle');
          setErrorHint(null);
        }, 12000);
        return;
      }

      if (response.ok && result.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        const base = hintForContactError(result.error);
        const dev = result.devHint ? `\n\nDetails (dev only): ${result.devHint}` : '';
        setErrorHint(base + dev);
        setTimeout(() => {
          setStatus('idle');
          setErrorHint(null);
        }, 12000);
      }
    } catch {
      setStatus('error');
      setErrorHint(hintForContactError(undefined));
      setTimeout(() => {
        setStatus('idle');
        setErrorHint(null);
      }, 12000);
    }
  };
  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* bg glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-96 h-96 bg-blue-600/8 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Build Something Great"
          subtitle="Whether it's a collaboration, opportunity, or just a hello — my inbox is always open."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {/* Social Links */}
          <GlassCard className="p-8">
            <h3 className="font-heading font-bold text-white text-xl mb-2">Get in Touch</h3>
            <p className="text-slate-400 text-sm mb-5 leading-relaxed">
              Feel free to reach out on any of these platforms. I typically respond within 24 hours.
            </p>

            {/* Location & Phone */}
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-slate-300 bg-[#1a2730] neo-badge">
                <MapPin size={13} className="text-[#e95d2c]" />
                {contactInfo.location}
              </span>
              <a
                href={contactInfo.phoneHref}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-slate-300 hover:text-white bg-[#1a2730] neo-badge transition-colors"
              >
                <Phone size={13} className="text-[#e95d2c]" />
                {contactInfo.phone}
              </a>
            </div>

            <div className="space-y-3">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.platform}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 6, scale: 1.01 }}
                  className="flex items-center gap-4 p-4 rounded-xl
                    bg-[#1a2730]/60 neo-raised hover:border-[#e95d2c]/30
                    transition-all duration-200 group"
                >
                  <div className="text-slate-400 group-hover:text-[#e95d2c] transition-colors">
                    <SocialIcon platform={social.icon} className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{social.platform}</p>
                    <p className="text-slate-500 text-xs mt-0.5">
                      {social.handle}
                    </p>
                  </div>
                  <svg
                    className="w-4 h-4 ml-auto text-slate-600 group-hover:text-[#e95d2c] transition-colors"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.a>
              ))}
            </div>

            {/* Dual Resume Downloads */}
            <div className="mt-6 pt-5 border-t border-white/8">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.15em] mb-3">
                Resumes
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {contactInfo.resumes.map((resume) => (
                  <a
                    key={resume.filename}
                    href={resume.href}
                    download={resume.filename}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold
                      btn-ghost whitespace-nowrap"
                  >
                    <FileDown size={14} className="text-[#e95d2c] shrink-0" />
                    {resume.label}
                  </a>
                ))}
              </div>
            </div>
          </GlassCard>

          {/* Message Form */}
          <GlassCard className="p-8">
            <h3 className="font-heading font-bold text-white text-xl mb-6">Send a Message</h3>
            <form className="space-y-4" onSubmit={handleSubmit} suppressHydrationWarning>
              <div>
                <label className="block text-xs font-medium text-[#b0cee2] mb-2 uppercase tracking-wider">
                  Name
                </label>
                <input
                  suppressHydrationWarning
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl neo-input text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#b0cee2] mb-2 uppercase tracking-wider">
                  Email
                </label>
                <input
                  suppressHydrationWarning
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-xl neo-input text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#b0cee2] mb-2 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  suppressHydrationWarning
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="What's on your mind?"
                  className="w-full px-4 py-3 rounded-xl neo-input text-sm resize-none"
                />
              </div>
              
              {status === 'success' && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm text-center">
                  Message sent successfully! I&apos;ll get back to you soon.
                </div>
              )}
              {status === 'error' && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-left space-y-2">
                  <p className="font-medium text-center">Could not send your message.</p>
                  {errorHint && <p className="text-red-300/95 leading-relaxed">{errorHint}</p>}
                  {!errorHint && (
                    <p className="text-center text-red-300/95">
                      Please try again or email me directly.
                    </p>
                  )}
                </div>
              )}

              <motion.button
                type="submit"
                disabled={status === 'loading'}
                suppressHydrationWarning
                whileHover={{ scale: status === 'loading' ? 1 : 1.02 }}
                whileTap={{ scale: status === 'loading' ? 1 : 0.98 }}
                className={`w-full py-3.5 rounded-xl text-sm transition-all
                  ${status === 'loading'
                    ? 'btn-primary opacity-50 cursor-not-allowed'
                    : 'btn-primary'
                  }`}
              >
                {status === 'loading' ? 'Sending...' : 'Send Message →'}
              </motion.button>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
