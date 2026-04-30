import './globals.css';
import { Poppins } from 'next/font/google';
import Header from './components/Header';
import Footer from './components/Footer';
import Noise from './components/Noise';
import { AnimatePresence } from 'framer-motion';
import { ReactNode } from 'react';
import { Metadata } from 'next';

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600'] });

export const metadata: Metadata = {
  title: 'Morphy – Encode & Decode Anything',
  description: 'Securely encode and decode messages with Base64, Caesar Cipher, Hexadecimal, and Reverse String methods.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" />
      </head>
      <body className={`${poppins.className} flex flex-col min-h-screen bg-[#171717]`}>
        <Noise
          patternSize={250}
          patternScaleX={1}
          patternScaleY={1}
          patternRefreshInterval={2}
          patternAlpha={15}
        />
        <Header />
        <main className="flex-1 relative z-10">
          <AnimatePresence mode="wait">
            {children}
          </AnimatePresence>
        </main>
        <Footer />
      </body>
    </html>
  );
}