'use client';

import Link from 'next/link';
import { Header } from '@/components/marketing/header';
import { Footer } from '@/components/marketing/footer';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { useState } from 'react';

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);

  const tiers = [
    {
      name: 'Brag Starter',
      price: '0',
      annualPrice: '0',
      description: 'Free forever',
      features: [
        'Your profession-optimized profile page',
        'Up to 4 sections (Hero + 3 of your choice)',
        '5 preset color palettes',
        'Up to 10 Brag Board entries',
        'Up to 30 Brag Journal entries',
        '1 active testimonial request at a time',
        'Basic page view count',
        'ibrag.app/username URL',
        '"Built with iBrag" footer branding',
      ],
      cta: 'Start Bragging Free',
      href: '/auth/signup',
      popular: false,
    },
    {
      name: 'Brag Pro',
      price: '12',
      annualPrice: '99',
      description: 'For serious professionals',
      features: [
        'Everything in Free, plus:',
        'Unlimited sections (toggle any on/off)',
        'Remove "Built with iBrag" branding',
        'Full color customization (any colors)',
        '5 premium font pairings',
        'Unlimited Brag Board & Journal entries',
        'Unlimited testimonial requests',
        'Braggadocious visual treatment',
        'Verified badges on certifications',
        'Full analytics dashboard',
        'Brag Card (digital business card + QR)',
        'Brag Writer AI (5 rewrites/month)',
        'PDF resume export',
        'Custom domain support',
      ],
      cta: 'Start Pro Trial',
      href: '/auth/signup?tier=pro',
      popular: true,
    },
    {
      name: 'Braggadocious',
      price: '29',
      annualPrice: '249',
      description: 'For power users',
      features: [
        'Everything in Pro, plus:',
        'Brag Shop (sell courses, products, services)',
        'Brag Kit (media kit for creators)',
        'Brag Writer AI (unlimited)',
        'Annual Brag (year-end review)',
        'White-label (remove ALL branding)',
        'Custom CSS injection',
        'API access',
        'Priority support',
      ],
      cta: 'Go Braggadocious',
      href: '/auth/signup?tier=premium',
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-24 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-black mb-6">
              Choose Your <span className="text-gradient-accent">Brag</span> Level
            </h1>
            <p className="text-xl mb-8" style={{ color: 'var(--color-text-secondary)' }}>
              Start free. Upgrade when you're ready to unlock the full power.
            </p>

            <div className="flex items-center justify-center gap-3 mb-12">
              <span
                className={`text-sm font-medium ${!annual ? 'text-[var(--color-text)]' : 'text-[var(--color-text-secondary)]'}`}
              >
                Monthly
              </span>
              <button
                onClick={() => setAnnual(!annual)}
                className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
                style={{
                  background: annual ? 'var(--color-accent)' : 'var(--color-border)',
                }}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    annual ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span
                className={`text-sm font-medium ${annual ? 'text-[var(--color-text)]' : 'text-[var(--color-text-secondary)]'}`}
              >
                Annually
                <span className="ml-1 text-[var(--color-accent)]">(Save 31%)</span>
              </span>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {tiers.map((tier, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className={`glass-card rounded-2xl p-8 relative ${tier.popular ? 'border-2 border-[var(--color-accent)]' : ''}`}
              >
                {tier.popular && (
                  <div
                    className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1"
                    style={{
                      background: 'var(--color-accent)',
                      color: 'white',
                    }}
                  >
                    <Sparkles size={14} />
                    MOST POPULAR
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
                    {tier.name}
                  </h3>
                  <p className="text-sm mb-4" style={{ color: 'var(--color-text-secondary)' }}>
                    {tier.description}
                  </p>

                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-black" style={{ color: 'var(--color-text)' }}>
                      ${annual ? tier.annualPrice : tier.price}
                    </span>
                    {tier.price !== '0' && (
                      <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                        /{annual ? 'year' : 'month'}
                      </span>
                    )}
                  </div>
                </div>

                <Link href={tier.href}>
                  <Button
                    className={`w-full rounded-full mb-6 ${
                      tier.popular
                        ? 'bg-[var(--color-accent)] text-white hover:opacity-90'
                        : 'border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10'
                    }`}
                    variant={tier.popular ? 'default' : 'outline'}
                    size="lg"
                  >
                    {tier.cta}
                  </Button>
                </Link>

                <ul className="space-y-3">
                  {tier.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Check
                        size={18}
                        className="mt-0.5 flex-shrink-0"
                        style={{ color: 'var(--color-accent)' }}
                      />
                      <span
                        className={`text-sm ${feature.endsWith(':') ? 'font-semibold' : ''}`}
                        style={{ color: 'var(--color-text-secondary)' }}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-20 text-center"
          >
            <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              All plans include SSL security, automatic backups, and 99.9% uptime.
            </p>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
