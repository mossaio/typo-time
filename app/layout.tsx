import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = { title: 'TYPO — Time as Typography' };
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };
const FONTS = 'https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&family=Bebas+Neue&family=Courier+Prime:wght@400;700&family=Inter:wght@300;400;500;600&family=Space+Grotesk:wght@400;600;700&family=Space+Mono:wght@400;700&family=Playfair+Display:wght@700;900&family=Jost:wght@500;700&family=JetBrains+Mono:wght@500;800&family=Bodoni+Moda:opsz,wght@6..96,600&family=Silkscreen:wght@700&display=swap';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><link rel="stylesheet" href={FONTS} /></head>
      <body data-theme="paper" suppressHydrationWarning>{children}</body>
    </html>
  );
}
