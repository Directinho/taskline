import type { Metadata } from 'next';
import { Luckiest_Guy } from 'next/font/google';
import './globals.css';

const luckiestGuy = Luckiest_Guy({
  weight: '400',           
  subsets: ['latin'],
  display: 'swap',        
  variable: '--font-luckiest-guy', 
});

export const metadata: Metadata = {
  title: 'TaskLine',
  description: 'Bem Vindo ao TaskLine!',
  icons: {
    icon: '/favicon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br" className={luckiestGuy.className}>
      <body>{children}</body>
    </html>
  );
}