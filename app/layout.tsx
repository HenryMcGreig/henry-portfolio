import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Henry McGreig — Video Editor & Edit Assistant',
  description:
    'London-based video editor and edit assistant. Credits include Sheffield DocFest, Molinare TV & Film, and five IMDB-credited short films.',
  keywords: ['video editor', 'edit assistant', 'London', 'short film', 'post production', 'Avid', 'Molinare', 'Sheffield DocFest'],
  openGraph: {
    title: 'Henry McGreig — Video Editor',
    description: 'London-based video editor. Short films, festival work, broadcast post-production.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#090909" />
      </head>
      <body className="font-body antialiased bg-carbon text-warm-white overflow-x-hidden">
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
