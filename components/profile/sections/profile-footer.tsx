import Link from 'next/link';
import type { UserTier } from '@/lib/types';

interface ProfileFooterProps {
  tier: UserTier;
}

export function ProfileFooter({ tier }: ProfileFooterProps) {
  return (
    <footer className="border-t border-[var(--color-border)]/50 py-8">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2">
          {tier === 'free' && (
            <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              Built with{' '}
              <a
                href="https://ibrag.app"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--color-accent)] transition-colors font-medium"
                style={{ color: 'var(--color-accent)' }}
              >
                iBrag
              </a>
            </p>
          )}
          <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
            Powered by{' '}
            <a
              href="https://clickingawesome.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-accent)] transition-colors"
            >
              Clicking Awesome
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
