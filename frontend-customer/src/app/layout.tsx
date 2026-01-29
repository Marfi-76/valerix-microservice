import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { CartDrawer } from '@/components/features/CartDrawer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Valerix - Modern E-Commerce Platform',
  description: 'Shop the latest products with Valerix - Your trusted online marketplace',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        {children}
        <CartDrawer />
      </body>
    </html>
  );
}
