import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'HealthFlowIQ',
  description: 'Rio Grande Valley Health Information Exchange — Funding Analytics Dashboard',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0a1628] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
