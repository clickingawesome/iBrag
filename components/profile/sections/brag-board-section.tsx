'use client';

import { motion } from 'framer-motion';
import { Pin, Sparkles } from 'lucide-react';
import type { BragBoardEntry } from '@/lib/types';

interface BragBoardSectionProps {
  entries: BragBoardEntry[];
}

export function BragBoardSection({ entries }: BragBoardSectionProps) {
  const pinnedEntries = entries.filter((e) => e.is_pinned);
  const regularEntries = entries.filter((e) => !e.is_pinned).slice(0, 5);
  const displayEntries = [...pinnedEntries, ...regularEntries];

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            <span className="text-gradient-accent">Brag</span> Board
          </h2>

          <div className="space-y-6">
            {displayEntries.map((entry, i) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className={`glass-card rounded-2xl p-6 relative ${
                  entry.is_braggadocious ? 'braggadocious-card' : ''
                }`}
              >
                {entry.is_pinned && (
                  <div className="absolute top-4 left-4">
                    <Pin size={16} style={{ color: 'var(--color-accent)' }} />
                  </div>
                )}

                {entry.is_braggadocious && (
                  <div
                    className="absolute top-4 right-4 px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1"
                    style={{ background: 'var(--color-accent)', color: 'white' }}
                  >
                    <Sparkles size={12} />
                    Braggadocious
                  </div>
                )}

                <div className={entry.is_pinned ? 'ml-6' : ''}>
                  <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--color-text)' }}>
                    {entry.title}
                  </h3>

                  <p className="mb-3" style={{ color: 'var(--color-text-secondary)' }}>
                    {entry.content}
                  </p>

                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                      {new Date(entry.created_at).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>

                    {entry.tags && entry.tags.length > 0 && (
                      <>
                        <span style={{ color: 'var(--color-border)' }}>•</span>
                        <div className="flex gap-2 flex-wrap">
                          {entry.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded-full text-xs"
                              style={{
                                background: 'color-mix(in srgb, var(--color-accent) 15%, transparent)',
                                color: 'var(--color-accent)',
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
