'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Youtube, Globe } from 'lucide-react';
import type { Profile } from '@/lib/types';

interface ContactSectionProps {
  profile: Profile;
}

export function ContactSection({ profile }: ContactSectionProps) {
  const contactInfo = [
    { icon: Mail, label: 'Email', value: profile.public_email, href: `mailto:${profile.public_email}` },
    { icon: Phone, label: 'Phone', value: profile.public_phone, href: `tel:${profile.public_phone}` },
    { icon: MapPin, label: 'Location', value: profile.location, href: null },
  ].filter((item) => item.value);

  const socialLinks = [
    { url: profile.linkedin_url, icon: Linkedin, label: 'LinkedIn' },
    { url: profile.twitter_url, icon: Twitter, label: 'Twitter' },
    { url: profile.instagram_url, icon: Instagram, label: 'Instagram' },
    { url: profile.youtube_url, icon: Youtube, label: 'YouTube' },
    { url: profile.website_url, icon: Globe, label: 'Website' },
  ].filter((link): link is { url: string; icon: typeof Linkedin; label: string } => !!link.url);

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Get in <span className="text-gradient-accent">Touch</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              {contactInfo.map((item, i) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{
                        background: 'color-mix(in srgb, var(--color-accent) 15%, transparent)',
                        color: 'var(--color-accent)',
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                        {item.label}
                      </p>
                      <p className="font-semibold" style={{ color: 'var(--color-text)' }}>
                        {item.value}
                      </p>
                    </div>
                  </div>
                );

                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                  >
                    {item.href ? (
                      <a href={item.href} className="block hover:opacity-80 transition-opacity">
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </motion.div>
                );
              })}

              {socialLinks.length > 0 && (
                <div>
                  <p className="text-sm font-medium mb-3" style={{ color: 'var(--color-text-secondary)' }}>
                    Follow Me
                  </p>
                  <div className="flex gap-3">
                    {socialLinks.map((link) => {
                      const Icon = link.icon;
                      return (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full border border-[var(--color-border)] flex items-center justify-center hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:scale-110 transition-all"
                          style={{ color: 'var(--color-text-secondary)' }}
                          aria-label={link.label}
                        >
                          <Icon size={18} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-2xl p-6"
            >
              <p className="text-center" style={{ color: 'var(--color-text-secondary)' }}>
                Contact form coming soon
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
