import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SaaS Platform Starter | Next.js 16',
  description: 'Production-ready SaaS foundation with billing, authentication, and dashboard layouts',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-zinc-50 dark:bg-zinc-950">
        {children}
      </body>
    </html>
  );
}
