'use client';

import type { Metadata } from 'next';
import './globals.css';
import { DealProvider } from '@/context/DealContext';
import { MarkupProvider } from '@/context/MarkupContext';

// Note: Metadata can only be used in server components
// But we need providers which must be client components
// So we'll handle metadata differently if needed

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>BeAgent - Travel Agent Platform</title>
        <meta name="description" content="Next-Gen Travel Agent Platform" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <DealProvider>
          <MarkupProvider>
            {children}
          </MarkupProvider>
        </DealProvider>
      </body>
    </html>
  );
}
