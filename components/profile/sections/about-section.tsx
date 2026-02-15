'use client';

import { motion } from 'framer-motion';

interface AboutSectionProps {
  bio: string;
}

export function AboutSection({ bio }: AboutSectionProps) {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            About <span className="text-gradient-accent">Me</span>
          </h2>
          <div
            className="text-lg leading-relaxed max-w-3xl mx-auto whitespace-pre-wrap"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            {bio}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
