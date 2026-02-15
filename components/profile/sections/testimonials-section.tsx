'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import type { Testimonial } from '@/lib/types';
import Image from 'next/image';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section className="py-20 md:py-28" style={{ background: 'var(--color-surface)' }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            <span className="text-gradient-accent">Brag</span> About Me
          </h2>
          <p className="text-center mb-12 text-lg" style={{ color: 'var(--color-text-secondary)' }}>
            What people are saying
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="glass-card rounded-2xl p-6 relative"
              >
                <div
                  className="absolute top-4 left-4 text-6xl opacity-20 select-none"
                  style={{ color: 'var(--color-accent)' }}
                >
                  "
                </div>

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    {testimonial.author_photo_url ? (
                      <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                          src={testimonial.author_photo_url}
                          alt={testimonial.author_name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-bold"
                        style={{
                          background: 'var(--color-accent)',
                          color: 'white',
                        }}
                      >
                        {testimonial.author_name.charAt(0)}
                      </div>
                    )}

                    <div>
                      <p className="font-semibold" style={{ color: 'var(--color-text)' }}>
                        {testimonial.author_name}
                      </p>
                      {(testimonial.author_title || testimonial.author_company) && (
                        <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                          {[testimonial.author_title, testimonial.author_company]
                            .filter(Boolean)
                            .join(' at ')}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        fill={i < testimonial.rating ? 'var(--color-accent)' : 'none'}
                        style={{
                          color: i < testimonial.rating ? 'var(--color-accent)' : 'var(--color-border)',
                        }}
                      />
                    ))}
                  </div>

                  <p className="italic" style={{ color: 'var(--color-text-secondary)' }}>
                    {testimonial.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
