import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'WanderAI - Intelligent Travel',
  description: 'AI-Powered Travel Planning & Experience Engine',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
