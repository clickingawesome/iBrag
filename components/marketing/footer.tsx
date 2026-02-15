import Link from 'next/link';
import { Linkedin, Twitter, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)]/50 py-12" style={{ background: 'var(--color-surface)' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-semibold mb-4" style={{ color: 'var(--color-text)' }}>Product</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/features" className="text-sm hover:text-[var(--color-accent)] transition-colors" style={{ color: 'var(--color-text-secondary)' }}>
                  Features
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-sm hover:text-[var(--color-accent)] transition-colors" style={{ color: 'var(--color-text-secondary)' }}>
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4" style={{ color: 'var(--color-text)' }}>Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm hover:text-[var(--color-accent)] transition-colors" style={{ color: 'var(--color-text-secondary)' }}>
                  About
                </Link>
              </li>
              <li>
                <a href="https://clickingawesome.com" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-[var(--color-accent)] transition-colors" style={{ color: 'var(--color-text-secondary)' }}>
                  Clicking Awesome
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4" style={{ color: 'var(--color-text)' }}>Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-sm hover:text-[var(--color-accent)] transition-colors" style={{ color: 'var(--color-text-secondary)' }}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm hover:text-[var(--color-accent)] transition-colors" style={{ color: 'var(--color-text-secondary)' }}>
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4" style={{ color: 'var(--color-text)' }}>Connect</h3>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full border border-[var(--color-border)] flex items-center justify-center hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all" style={{ color: 'var(--color-text-secondary)' }}>
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[var(--color-border)] flex items-center justify-center hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all" style={{ color: 'var(--color-text-secondary)' }}>
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[var(--color-border)] flex items-center justify-center hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all" style={{ color: 'var(--color-text-secondary)' }}>
                <Instagram size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--color-border)]/50 text-center space-y-2">
          <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            © 2026 Clicking Awesome LLC. iBrag is a registered trademark of Clicking Awesome. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
            Powered by <a href="https://clickingawesome.com" className="hover:text-[var(--color-accent)] transition-colors">Clicking Awesome</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
