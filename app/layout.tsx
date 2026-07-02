import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LuminaDecor | Elevated Living',
  description: 'Redefine your interior with our exclusive artisan collection. Every piece is handcrafted for the modern sanctuary.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
