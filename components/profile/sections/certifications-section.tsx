'use client';

import { motion } from 'framer-motion';
import { Award, CheckCircle2, ExternalLink, Sparkles } from 'lucide-react';
import type { Certification } from '@/lib/types';

interface CertificationsSectionProps {
  certifications: Certification[];
}

export function CertificationsSection({ certifications }: CertificationsSectionProps) {
  return (
    <section className="py-20 md:py-28" style={{ background: 'var(--color-surface)' }}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Certifications & <span className="text-gradient-accent">Licenses</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className={`glass-card rounded-2xl p-6 ${
                  cert.is_braggadocious ? 'braggadocious-card relative' : ''
                }`}
              >
                {cert.is_braggadocious && (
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
                    <Award size={24} />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start gap-2 mb-1">
                      <h3 className="text-lg font-semibold flex-1" style={{ color: 'var(--color-text)' }}>
                        {cert.name}
                      </h3>
                      {cert.verification_url && (
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center"
                          style={{ background: '#3B82F6' }}
                          title="Verified"
                        >
                          <CheckCircle2 size={12} className="text-white" />
                        </div>
                      )}
                    </div>

                    <p className="text-sm mb-2" style={{ color: 'var(--color-text-secondary)' }}>
                      {cert.issuing_organization}
                    </p>

                    {cert.date_earned && (
                      <p className="text-xs mb-2" style={{ color: 'var(--color-text-secondary)' }}>
                        Earned: {new Date(cert.date_earned).toLocaleDateString('en-US', {
                          month: 'short',
                          year: 'numeric',
                        })}
                      </p>
                    )}

                    {cert.verification_url && (
                      <a
                        href={cert.verification_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium flex items-center gap-1 hover:underline"
                        style={{ color: 'var(--color-accent)' }}
                      >
                        Verify <ExternalLink size={14} />
                      </a>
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
