'use client';

import Link from 'next/link';
import { Header } from '@/components/marketing/header';
import { Footer } from '@/components/marketing/footer';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Zap,
  Award,
  TrendingUp,
  Users,
  Briefcase,
  MessageSquare,
  BarChart3,
  ArrowRight,
} from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: Sparkles,
      title: 'Braggadocious Achievements',
      description: 'Highlight your biggest wins with premium gold styling that makes them impossible to miss',
    },
    {
      icon: Award,
      title: 'Brag Board',
      description: 'Your personal feed of career wins, milestones, and achievements that tell your story',
    },
    {
      icon: MessageSquare,
      title: 'Brag About Me',
      description: 'Request and display testimonials from colleagues, clients, and collaborators',
    },
    {
      icon: Zap,
      title: 'Skills with Proficiency',
      description: 'Show what you know with visual skill bars and proficiency levels that pop',
    },
    {
      icon: Briefcase,
      title: 'Portfolio Showcase',
      description: 'Beautiful project cards with images, descriptions, and links to your work',
    },
    {
      icon: TrendingUp,
      title: 'Career Stats',
      description: 'Let the numbers do the talking with animated stat counters that impress',
    },
    {
      icon: Users,
      title: 'Brag Writer AI',
      description: '9 curated writing styles that transform your wins into compelling stories',
    },
    {
      icon: BarChart3,
      title: 'Analytics',
      description: 'Track who views your page, where they come from, and what they click on',
    },
  ];

  const professions = [
    '💼 Sales',
    '📊 Marketing',
    '🎯 Freelancer',
    '🔧 Home Services',
    '🏢 Business Owner',
    '👔 Executive',
    '🎓 Student',
    '💻 Developer',
    '🎨 Creative',
    '🏠 Real Estate',
    '⚕️ Healthcare',
    '💪 Fitness',
  ];

  return (
    <div className="min-h-screen">
      <Header />

      <main>
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10 float-orb"
              style={{ background: 'var(--color-accent)' }}
            />
            <div
              className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-5 float-orb-slow"
              style={{ background: 'var(--color-accent)' }}
            />
          </div>

          <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-7xl font-black mb-6">
                Your <span className="text-gradient-accent">Wins</span> Deserve a Stage
              </h1>
              <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto" style={{ color: 'var(--color-text-secondary)' }}>
                Create a stunning professional profile in minutes. Pick your profession. Add your achievements. Start bragging.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Link href="/auth/signup">
                  <Button size="lg" className="bg-[var(--color-accent)] text-white hover:opacity-90 rounded-full px-8 py-6 text-lg font-semibold">
                    Start Bragging — It's Free <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 rounded-full px-8 py-6 text-lg">
                  See Examples
                </Button>
              </div>

              <div className="flex flex-wrap gap-2 justify-center max-w-2xl mx-auto">
                {professions.map((prof, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                    className="px-3 py-1 rounded-full text-sm border border-[var(--color-border)] glass-card"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    {prof}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-20 md:py-28" style={{ background: 'var(--color-surface)' }}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                How It <span className="text-gradient-accent">Works</span>
              </h2>
              <p className="text-xl" style={{ color: 'var(--color-text-secondary)' }}>
                Three simple steps to your perfect professional profile
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 md:gap-12">
              {[
                {
                  step: '1',
                  title: 'Pick Your Profession',
                  description: 'Choose from 12 profession templates. We configure your page structure automatically.',
                },
                {
                  step: '2',
                  title: 'Fill In Your Wins',
                  description: 'Add your skills, education, achievements, and testimonials. Use Brag Writer AI to polish your words.',
                },
                {
                  step: '3',
                  title: 'Share Your Page',
                  description: 'Get your custom ibrag.app/username link. Share it everywhere. Watch the views roll in.',
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.6 }}
                  className="relative"
                >
                  <div className="text-6xl font-black mb-4 opacity-10" style={{ color: 'var(--color-accent)' }}>
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--color-text)' }}>
                    {item.title}
                  </h3>
                  <p className="text-lg" style={{ color: 'var(--color-text-secondary)' }}>
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Features That Make You <span className="text-gradient-accent">Stand Out</span>
              </h2>
              <p className="text-xl max-w-3xl mx-auto" style={{ color: 'var(--color-text-secondary)' }}>
                Everything you need to showcase your professional story in the most compelling way possible
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="glass-card rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-300"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{
                      background: `color-mix(in srgb, var(--color-accent) 10%, transparent)`,
                      color: 'var(--color-accent)'
                    }}
                  >
                    <feature.icon size={24} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-text)' }}>
                    {feature.title}
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28" style={{ background: 'var(--color-surface)' }}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Trusted by Professionals in <span className="text-gradient-accent">12+ Industries</span>
              </h2>
              <p className="text-xl" style={{ color: 'var(--color-text-secondary)' }}>
                From sales pros to developers, from consultants to creatives
              </p>
            </motion.div>

            <div className="flex flex-wrap justify-center gap-4 text-4xl md:text-5xl max-w-4xl mx-auto">
              {professions.map((prof, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                >
                  {prof.split(' ')[0]}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-6xl font-black mb-6">
                Ready to <span className="text-gradient-accent">Brag</span>?
              </h2>
              <p className="text-xl mb-8" style={{ color: 'var(--color-text-secondary)' }}>
                Join thousands of professionals who've stopped hiding their wins
              </p>
              <Link href="/auth/signup">
                <Button size="lg" className="bg-[var(--color-accent)] text-white hover:opacity-90 rounded-full px-12 py-6 text-lg font-semibold">
                  Create Your Page Free <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <p className="mt-4 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                No credit card required • Takes less than 5 minutes
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
