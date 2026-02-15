import './globals.css';
import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/shared/theme-provider';
import { Toaster } from '@/components/ui/sonner';

export const metadata: Metadata = {
  title: 'iBrag - Your Wins Deserve a Stage',
  description: 'Create a stunning professional profile in minutes. Pick your profession. Add your achievements. Start bragging.',
  openGraph: {
    title: 'iBrag - Your Wins Deserve a Stage',
    description: 'Create a stunning professional profile in minutes. Pick your profession. Add your achievements. Start bragging.',
    images: [
      {
        url: 'https://ibrag.app/og-image.png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'iBrag - Your Wins Deserve a Stage',
    description: 'Create a stunning professional profile in minutes. Pick your profession. Add your achievements. Start bragging.',
    images: [
      {
        url: 'https://ibrag.app/og-image.png',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
