'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import type { CareerMilestone } from '@/lib/types';

interface StatsSectionProps {
  milestones: CareerMilestone[];
}

function CountUpNumber({ end }: { end: string }) {
  const [count, setCount] = useState('0');
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const numericValue = parseFloat(end.replace(/[^0-9.]/g, ''));
      const suffix = end.replace(/[0-9.,]/g, '');

      if (!isNaN(numericValue)) {
        let current = 0;
        const increment = numericValue / 50;
        const timer = setInterval(() => {
          current += increment;
          if (current >= numericValue) {
            setCount(end);
            clearInterval(timer);
          } else {
            setCount(Math.floor(current) + suffix);
          }
        }, 30);
        return () => clearInterval(timer);
      } else {
        setCount(end);
      }
    }
  }, [isInView, end]);

  return <div ref={ref} className="count-up">{count}</div>;
}

export function StatsSection({ milestones }: StatsSectionProps) {
  return (
    <section className="py-20" style={{ background: 'var(--color-surface)' }}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {milestones.map((milestone, i) => (
            <motion.div
              key={milestone.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="text-center"
            >
              <div
                className="text-4xl md:text-5xl font-black mb-2"
                style={{ color: 'var(--color-accent)' }}
              >
                <CountUpNumber end={milestone.value} />
              </div>
              <p
                className="text-sm uppercase tracking-wider font-medium"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                {milestone.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
