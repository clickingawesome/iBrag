'use client';

import { motion } from 'framer-motion';
import type { Service } from '@/lib/types';

interface ServicesSectionProps {
  services: Service[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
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
            <span className="text-gradient-accent">Services</span>
          </h2>
          <p className="text-center mb-12 text-lg" style={{ color: 'var(--color-text-secondary)' }}>
            How I can help you succeed
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="glass-card rounded-2xl p-8 hover:-translate-y-1 transition-transform duration-300"
              >
                {service.icon && (
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-2xl"
                    style={{
                      background: 'color-mix(in srgb, var(--color-accent) 15%, transparent)',
                    }}
                  >
                    {service.icon}
                  </div>
                )}

                <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--color-text)' }}>
                  {service.name}
                </h3>

                <p className="mb-4" style={{ color: 'var(--color-text-secondary)' }}>
                  {service.description}
                </p>

                {service.price_range && (
                  <p className="text-sm font-semibold" style={{ color: 'var(--color-accent)' }}>
                    {service.price_range}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
