'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative p-6 text-center bg-white/5 backdrop-blur-md border-t border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.1)]">
      <p className="text-[#F5F5F5]/70 text-sm">
        © 2025 Morphy. Built by{' '}
        <motion.a
          href="https://github.com/M0-kii"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white font-medium hover:text-white/80 transition-colors duration-300"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          M0-kii
        </motion.a>
        .
      </p>
    </footer>
  );
}
