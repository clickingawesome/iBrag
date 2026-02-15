'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Sparkles } from 'lucide-react';
import type { Education } from '@/lib/types';

interface EducationSectionProps {
  education: Education[];
}

export function EducationSection({ education }: EducationSectionProps) {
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
            <span className="text-gradient-accent">Education</span>
          </h2>

          <div className="space-y-8">
            {education.map((edu, i) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className={`glass-card rounded-2xl p-6 md:p-8 ${
                  edu.is_braggadocious ? 'braggadocious-card relative shimmer-effect' : ''
                }`}
              >
                {edu.is_braggadocious && (
                  <div
                    className="absolute top-4 right-4 px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1"
                    style={{ background: 'var(--color-accent)', color: 'white' }}
                  >
                    <Sparkles size={12} />
                    Braggadocious
                  </div>
                )}

                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'color-mix(in srgb, var(--color-accent) 15%, transparent)',
                      color: 'var(--color-accent)',
                    }}
                  >
                    <GraduationCap size={24} />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-1" style={{ color: 'var(--color-text)' }}>
                      {edu.institution}
                    </h3>
                    <p className="font-semibold mb-1" style={{ color: 'var(--color-accent)' }}>
                      {edu.degree_type} in {edu.field_of_study}
                    </p>
                    <p className="text-sm mb-2" style={{ color: 'var(--color-text-secondary)' }}>
                      {edu.year_started && edu.year_completed
                        ? `${edu.year_started} - ${edu.year_completed}`
                        : edu.year_completed}
                    </p>
                    {edu.honors && (
                      <p className="text-sm italic" style={{ color: 'var(--color-text-secondary)' }}>
                        {edu.honors}
                      </p>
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
