import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aadhaar Intelligence & Security Blueprint System',
  description: 'Military-grade digital identity intelligence platform with quantum-safe encryption',
  keywords: ['aadhaar', 'security', 'identity', 'blockchain', 'ai'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0066CC" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
