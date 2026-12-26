import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Printable A4 posters (G2): public, never indexed (robots.txt keeps /poster out too).
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function PosterLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-ink-100 py-4 print:bg-white print:py-0">
      {/* One poster per A4 page, edge to edge. */}
      <style>{'@page { size: A4; margin: 0; }'}</style>
      {children}
    </div>
  );
}
