'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { PROFESSION_TEMPLATES } from '@/lib/constants';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';
import { Check } from 'lucide-react';

export default function ProfessionOnboardingPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleContinue = async () => {
    if (!selected) {
      toast.error('Please select a profession');
      return;
    }

    setLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const template = PROFESSION_TEMPLATES.find(t => t.id === selected);
      if (!template) throw new Error('Invalid profession');

      const sectionOrder = template.sections;
      const showFlags: any = {};

      sectionOrder.forEach(section => {
        showFlags[`show_${section}`] = true;
      });

      const username = user.email?.split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, '') ||
                        `user${Math.random().toString(36).substring(7)}`;

      const { error } = await supabase
        .from('profiles')
        .update({
          profession_type: selected,
          section_order: sectionOrder,
          username,
          ...showFlags,
        })
        .eq('user_id', user.id);

      if (error) throw error;

      toast.success('Profile set up! Let\'s get started.');
      router.push('/dashboard');
    } catch (error: any) {
      console.error('Error:', error);
      toast.error(error.message || 'Failed to set up profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-black mb-4">
            What Can You <span className="text-gradient-accent">Brag</span> About?
          </h1>
          <p className="text-xl" style={{ color: 'var(--color-text-secondary)' }}>
            Pick what fits you best. We'll build your page around it.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {PROFESSION_TEMPLATES.map((profession, i) => (
            <motion.button
              key={profession.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              onClick={() => setSelected(profession.id)}
              className={`glass-card rounded-2xl p-6 text-left transition-all duration-300 hover:-translate-y-1 relative ${
                selected === profession.id
                  ? 'border-2 border-[var(--color-accent)] accent-glow'
                  : 'border-transparent'
              }`}
            >
              {selected === profession.id && (
                <div
                  className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: 'var(--color-accent)' }}
                >
                  <Check size={16} className="text-white" />
                </div>
              )}

              <div className="text-4xl mb-4">{profession.icon}</div>
              <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
                {profession.name}
              </h3>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                {profession.description}
              </p>

              <div className="mt-4 pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
                <p className="text-xs font-semibold mb-2" style={{ color: 'var(--color-text-secondary)' }}>
                  Pre-configured sections:
                </p>
                <div className="flex flex-wrap gap-1">
                  {profession.sections.slice(0, 4).map((section) => (
                    <span
                      key={section}
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{
                        background: 'color-mix(in srgb, var(--color-accent) 15%, transparent)',
                        color: 'var(--color-accent)',
                      }}
                    >
                      {section.replace('_', ' ')}
                    </span>
                  ))}
                  {profession.sections.length > 4 && (
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{
                        background: 'color-mix(in srgb, var(--color-accent) 15%, transparent)',
                        color: 'var(--color-accent)',
                      }}
                    >
                      +{profession.sections.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex justify-center"
        >
          <Button
            onClick={handleContinue}
            disabled={!selected || loading}
            className="bg-[var(--color-accent)] text-white hover:opacity-90 rounded-full px-12 py-6 text-lg font-semibold"
            size="lg"
          >
            {loading ? 'Setting up your profile...' : 'Continue to Dashboard'}
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
