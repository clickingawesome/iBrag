'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--color-border)]/50 backdrop-blur-xl" style={{ background: 'color-mix(in srgb, var(--color-bg) 80%, transparent)' }}>
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-12">
            <Link href="/" className="text-2xl font-bold" style={{ color: 'var(--color-accent)' }}>
              iBrag
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/features" className="text-sm font-medium hover:text-[var(--color-accent)] transition-colors" style={{ color: 'var(--color-text-secondary)' }}>
                Features
              </Link>
              <Link href="/pricing" className="text-sm font-medium hover:text-[var(--color-accent)] transition-colors" style={{ color: 'var(--color-text-secondary)' }}>
                Pricing
              </Link>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/auth/login">
              <Button variant="ghost" className="border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10">
                Sign In
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button className="bg-[var(--color-accent)] text-white hover:opacity-90 rounded-full px-6">
                Start Bragging Free
              </Button>
            </Link>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link href="/features" className="block text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
              Features
            </Link>
            <Link href="/pricing" className="block text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
              Pricing
            </Link>
            <div className="pt-4 border-t border-[var(--color-border)] space-y-2">
              <Link href="/auth/login" className="block">
                <Button variant="ghost" className="w-full border-[var(--color-accent)] text-[var(--color-accent)]">
                  Sign In
                </Button>
              </Link>
              <Link href="/auth/signup" className="block">
                <Button className="w-full bg-[var(--color-accent)] text-white rounded-full">
                  Start Bragging Free
                </Button>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
