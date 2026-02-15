'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Linkedin, Twitter, Instagram, Youtube, Mail, Globe } from 'lucide-react';
import type { Profile } from '@/lib/types';
import Image from 'next/image';

interface HeroSectionProps {
  profile: Profile;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const socialLinks = [
    { url: profile.linkedin_url, icon: Linkedin, label: 'LinkedIn' },
    { url: profile.twitter_url, icon: Twitter, label: 'Twitter' },
    { url: profile.instagram_url, icon: Instagram, label: 'Instagram' },
    { url: profile.youtube_url, icon: Youtube, label: 'YouTube' },
    { url: profile.public_email, icon: Mail, label: 'Email', isEmail: true },
    { url: profile.website_url, icon: Globe, label: 'Website' },
  ].filter((link): link is typeof link & { url: string } => !!link.url);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10 float-orb"
          style={{ background: 'var(--color-accent)' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-5 float-orb-slow"
          style={{ background: 'var(--color-accent)' }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="flex justify-center mb-8">
            {profile.headshot_url ? (
              <div className="relative w-40 h-40 rounded-full border-4 border-[var(--color-accent)] p-1">
                <Image
                  src={profile.headshot_url}
                  alt={profile.full_name}
                  fill
                  className="rounded-full object-cover"
                />
              </div>
            ) : (
              <div
                className="w-40 h-40 rounded-full border-4 border-[var(--color-accent)] p-1 flex items-center justify-center text-4xl font-black"
                style={{
                  background: `linear-gradient(135deg, var(--color-accent), color-mix(in srgb, var(--color-accent) 70%, white))`,
                  color: 'white',
                }}
              >
                {getInitials(profile.full_name)}
              </div>
            )}
          </div>

          <h1 className="text-4xl md:text-5xl font-black" style={{ color: 'var(--color-text)' }}>
            {profile.full_name}
          </h1>

          {profile.headline && (
            <p className="text-xl md:text-2xl max-w-3xl mx-auto" style={{ color: 'var(--color-text-secondary)' }}>
              {profile.headline}
            </p>
          )}

          {socialLinks.length > 0 && (
            <div className="flex justify-center gap-3 flex-wrap">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                const href = link.isEmail ? `mailto:${link.url}` : link.url;
                return (
                  <a
                    key={link.label}
                    href={href}
                    target={link.isEmail ? undefined : '_blank'}
                    rel={link.isEmail ? undefined : 'noopener noreferrer'}
                    className="w-12 h-12 rounded-full border border-[var(--color-border)] flex items-center justify-center hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:scale-110 transition-all duration-300"
                    style={{ color: 'var(--color-text-secondary)' }}
                    aria-label={link.label}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            {profile.cta_primary_url && (
              <Button
                asChild
                className="bg-[var(--color-accent)] text-white hover:opacity-90 rounded-full px-8 py-6"
                size="lg"
              >
                <a href={profile.cta_primary_url} target="_blank" rel="noopener noreferrer">
                  {profile.cta_primary_text || 'Get in Touch'}
                </a>
              </Button>
            )}
            {profile.cta_secondary_url && (
              <Button
                asChild
                variant="outline"
                className="border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 rounded-full px-8 py-6"
                size="lg"
              >
                <a href={profile.cta_secondary_url} target="_blank" rel="noopener noreferrer">
                  {profile.cta_secondary_text || 'View My Resume'}
                </a>
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
