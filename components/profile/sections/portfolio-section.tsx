'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import type { PortfolioItem } from '@/lib/types';
import Image from 'next/image';

interface PortfolioSectionProps {
  portfolio: PortfolioItem[];
}

export function PortfolioSection({ portfolio }: PortfolioSectionProps) {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            <span className="text-gradient-accent">Portfolio</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {portfolio.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
              >
                {item.cover_image_url && (
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={item.cover_image_url}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}

                <div className="p-6">
                  {item.category && (
                    <span
                      className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-3"
                      style={{
                        background: 'color-mix(in srgb, var(--color-accent) 20%, transparent)',
                        color: 'var(--color-accent)',
                      }}
                    >
                      {item.category}
                    </span>
                  )}

                  <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--color-text)' }}>
                    {item.title}
                  </h3>

                  <p className="text-sm mb-4 line-clamp-2" style={{ color: 'var(--color-text-secondary)' }}>
                    {item.description}
                  </p>

                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-full text-xs border"
                          style={{
                            borderColor: 'var(--color-border)',
                            color: 'var(--color-text-secondary)',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {item.project_url && (
                    <a
                      href={item.project_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
                      style={{ color: 'var(--color-accent)' }}
                    >
                      View Project <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
