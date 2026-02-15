'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import type { Skill, DisplayMode } from '@/lib/types';

interface SkillsSectionProps {
  skills: Skill[];
  displayMode: DisplayMode;
}

function SkillBar({ skill, index }: { skill: Skill; index: number }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  const proficiencyMap = {
    learning: 25,
    proficient: 50,
    expert: 75,
    master: 100,
  };

  const percentage = proficiencyMap[skill.proficiency];

  useEffect(() => {
    if (isInView) {
      setTimeout(() => setWidth(percentage), index * 100);
    }
  }, [isInView, percentage, index]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.6 }}
      className="space-y-2"
    >
      <div className="flex justify-between items-center">
        <span className="font-medium" style={{ color: 'var(--color-text)' }}>
          {skill.name}
        </span>
        <span className="text-sm" style={{ color: 'var(--color-accent)' }}>
          {percentage}%
        </span>
      </div>
      <div className="h-2 rounded-full" style={{ background: 'var(--color-border)' }}>
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, var(--color-accent), color-mix(in srgb, var(--color-accent) 70%, white))`,
          }}
        />
      </div>
    </motion.div>
  );
}

export function SkillsSection({ skills, displayMode }: SkillsSectionProps) {
  const sortedSkills = [...skills].sort((a, b) => {
    const order = { master: 0, expert: 1, proficient: 2, learning: 3 };
    return order[a.proficiency] - order[b.proficiency];
  });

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
            Core <span className="text-gradient-accent">Expertise</span>
          </h2>

          {displayMode === 'bar' ? (
            <div className="space-y-6 max-w-3xl mx-auto">
              {sortedSkills.map((skill, i) => (
                <SkillBar key={skill.id} skill={skill} index={i} />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {sortedSkills.map((skill, i) => (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.6 }}
                  className="glass-card rounded-2xl p-6"
                >
                  <h3 className="font-semibold mb-2" style={{ color: 'var(--color-text)' }}>
                    {skill.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="px-2 py-0.5 rounded-full text-xs font-medium"
                      style={{
                        background: 'color-mix(in srgb, var(--color-accent) 20%, transparent)',
                        color: 'var(--color-accent)',
                      }}
                    >
                      {skill.proficiency.charAt(0).toUpperCase() + skill.proficiency.slice(1)}
                    </span>
                    {skill.years_experience && (
                      <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                        {skill.years_experience}+ years
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
